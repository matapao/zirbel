package main

import (
	"crypto/subtle"
	"encoding/json"
	"errors"
	"net"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strconv"
	"strings"
)

// The host as an app, mirroring packages/server/app-host.ts, which reads its
// environment through the SDK's skaletApp(): this host can't import the SDK,
// so it reads the same variables itself, by the same rules. A host that runs
// apps says it started Zirbel (SKALET_APP_ID), and then its environment is the
// word, every variable it always gives required and each checked against the
// app-host contract: its data and private folders, its listeners' loopback
// backends and the fronts people reach them by, its proxy token, and its
// spaces kernel where it gives both its socket and token. Without
// SKALET_APP_ID the host runs on its own, none of those variables read, with
// its own places (ZIRBEL_DATA or ~/.zirbel, ZIRBEL_ACCOUNT_DIR or Zirbel's
// own), listeners and spaces kernel. Behind a host's fronts, which check the
// host name, the origin and the network, answer /.skalet/* themselves and pass
// the rest on with the run's proxy token, the host the browser named and where
// it came from, asBrowserSent takes a request as the browser sent it.

// appHostVariables are the variables the app-host contract checks, read only
// under a host that runs apps.
var appHostVariables = []string{"SKALET_APP_ID", "SKALET_APP_VERSION", "SKALET_VERSION", "SKALET_APP_DIR",
	"SKALET_APP_DATA", "SKALET_APP_PRIVATE", "SKALET_LISTEN_EDITOR", "SKALET_URL_EDITOR", "SKALET_LISTEN_PLAYER",
	"SKALET_URL_PLAYER", "SKALET_PROXY_TOKEN", "SKALET_SPACES", "SKALET_SPACES_TOKEN", "SKALET_CLAUDE_PATH",
	"SKALET_CODEX_PATH"}

// hostedListener is a listener the host has Zirbel bind on loopback
// (SKALET_LISTEN_<LISTENER>), and where people reach it
// (SKALET_URL_<LISTENER>), with that URL's host name and port for links.
type hostedListener struct {
	host     string
	port     int
	url      string
	hostname string
	urlPort  int
}

// hostSpaces is a host's spaces kernel: its local socket and Zirbel's token on it.
type hostSpaces struct{ address, token string }

// appHost is what the host runs with: a host's word, or its own places.
type appHost struct {
	inHost         bool   // a host that runs apps started it (SKALET_APP_ID)
	data, account  string // SKALET_APP_DATA, SKALET_APP_PRIVATE; on its own ZIRBEL_DATA or ~/.zirbel, and its own
	editor, player *hostedListener
	token          string // SKALET_PROXY_TOKEN, on every request a front passes on
	exitWithStdin  bool   // SKALET_EXIT_WITH_STDIN=1
	spaces         *hostSpaces
}

// hostRefused says which of the host's variables Zirbel can't use, as the Node
// host says it (in Go's lower case).
func hostRefused(name string) error {
	return errors.New("zirbel can't use " + name + " as its host gave it")
}

// hosted reads a listener's backend, which the host gave, and its front, which
// comes with it.
func hosted(name, listen, address string) (*hostedListener, error) {
	if address == "" {
		return nil, hostRefused("SKALET_URL_" + name)
	}
	host, port, _ := net.SplitHostPort(listen)
	front, err := url.Parse(address)
	if err != nil {
		return nil, hostRefused("SKALET_URL_" + name)
	}
	backend, _ := strconv.Atoi(port)
	urlPort, _ := strconv.Atoi(firstOf(front.Port(), "80"))
	hostname := front.Hostname()
	if strings.Contains(hostname, ":") {
		hostname = "[" + hostname + "]" // as a URL's hostname has an IPv6 address, in the Node host too
	}
	return &hostedListener{host: host, port: backend, url: "http://" + strings.ToLower(front.Host), hostname: strings.ToLower(hostname),
		urlPort: urlPort}, nil
}

// readAppHost is what the host runs with: under a host that runs apps, what
// it gives in the environment, checked against the app-host contract; on its
// own, its own places.
func readAppHost() (*appHost, error) {
	if os.Getenv("SKALET_APP_ID") == "" { // an empty one is none, as ZIRBEL_* are
		h := &appHost{data: os.Getenv("ZIRBEL_DATA"), account: os.Getenv("ZIRBEL_ACCOUNT_DIR")}
		if home, err := os.UserHomeDir(); err == nil {
			h.data = firstOf(h.data, filepath.Join(home, ".zirbel"))
			h.account = firstOf(h.account, filepath.Join(configDirectory(home), "Zirbel"))
		}
		return h, nil
	}
	given := map[string]string{}
	for _, name := range appHostVariables {
		if value := os.Getenv(name); value != "" {
			given[name] = value
		}
	}
	data, err := json.Marshal(given)
	if err != nil {
		return nil, err
	}
	if err := checkContract("app-host", data); err != nil {
		name, _, _ := strings.Cut(err.Error(), " · ")
		return nil, hostRefused(name)
	}
	h := &appHost{inHost: true, data: given["SKALET_APP_DATA"], account: given["SKALET_APP_PRIVATE"],
		token: given["SKALET_PROXY_TOKEN"], exitWithStdin: os.Getenv("SKALET_EXIT_WITH_STDIN") == "1"}
	if h.editor, err = hosted("EDITOR", given["SKALET_LISTEN_EDITOR"], given["SKALET_URL_EDITOR"]); err != nil {
		return nil, err
	}
	if h.player, err = hosted("PLAYER", given["SKALET_LISTEN_PLAYER"], given["SKALET_URL_PLAYER"]); err != nil {
		return nil, err
	}
	// Its kernel only with both its socket and token, as skaletApp has it.
	if address, token := given["SKALET_SPACES"], given["SKALET_SPACES_TOKEN"]; address != "" && token != "" {
		h.spaces = &hostSpaces{address: address, token: token}
	}
	return h, nil
}

// asBrowserSent is a request that came through one of the host's fronts (token: the
// run's proxy token) as the browser sent it: the host it named and its origin,
// which the front checked and made this listener's own on the way, and the
// address it came from. Its Host is already checked. Any other request stays
// as it came.
func asBrowserSent(r *http.Request, token string) *http.Request {
	sent := r.Header.Get("x-skalet-proxy")
	if token == "" || len(sent) != len(token) || subtle.ConstantTimeCompare([]byte(sent), []byte(token)) != 1 {
		return r
	}
	headers, err := json.Marshal(map[string]string{"x-forwarded-host": r.Header.Get("x-forwarded-host"),
		"x-forwarded-for": r.Header.Get("x-forwarded-for")})
	if err != nil || checkContract("front-headers", headers) != nil {
		return r
	}
	origin := func(host string) string { return "http://" + strings.TrimSuffix(strings.ToLower(host), ":80") }
	out := r.Clone(r.Context())
	if r.Header.Get("origin") == origin(r.Host) {
		out.Header.Set("origin", origin(r.Header.Get("x-forwarded-host")))
	}
	out.Host = r.Header.Get("x-forwarded-host")
	out.RemoteAddr = net.JoinHostPort(r.Header.Get("x-forwarded-for"), "0")
	return out
}
