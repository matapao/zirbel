package main

import (
	"crypto/subtle"
	"encoding/json"
	"errors"
	"net"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
)

// The host as an app of a host that runs apps, by its skalet.json, mirroring
// packages/server/app-host.ts: the places and addresses that host gives it in
// the environment, read where they are set. On its own none of them are, and
// the host keeps its own (ZIRBEL_*, its defaults). Its listeners then bind the
// backend addresses the host gave, on loopback, behind the host's fronts, which
// check the host name, the origin and the network, answer /.skalet/* themselves
// and pass the rest on with the run's proxy token, the host the browser named
// and where it came from. asBrowserSent takes such a request as the browser sent it.

// appHostVariables are the variables the app-host contract checks.
var appHostVariables = []string{"SKALET_APP_DATA", "SKALET_APP_PRIVATE", "SKALET_LISTEN_EDITOR", "SKALET_URL_EDITOR",
	"SKALET_LISTEN_PLAYER", "SKALET_URL_PLAYER", "SKALET_PROXY_TOKEN", "SKALET_CLAUDE_PATH", "SKALET_CODEX_PATH"}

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

// appHost is what the host gives Zirbel; empty when Zirbel runs on its own.
type appHost struct {
	data, account  string // SKALET_APP_DATA, SKALET_APP_PRIVATE
	editor, player *hostedListener
	token          string // SKALET_PROXY_TOKEN, on every request a front passes on
	exitWithStdin  bool   // SKALET_EXIT_WITH_STDIN=1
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

// readAppHost is what the host gives Zirbel in the environment, checked
// against the app-host contract.
func readAppHost() (*appHost, error) {
	given := map[string]string{}
	for _, name := range appHostVariables {
		if value := os.Getenv(name); value != "" { // an empty one is none, as ZIRBEL_* are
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
	h := &appHost{data: given["SKALET_APP_DATA"], account: given["SKALET_APP_PRIVATE"], token: given["SKALET_PROXY_TOKEN"],
		exitWithStdin: os.Getenv("SKALET_EXIT_WITH_STDIN") == "1"}
	if listen := given["SKALET_LISTEN_EDITOR"]; listen != "" {
		if h.editor, err = hosted("EDITOR", listen, given["SKALET_URL_EDITOR"]); err != nil {
			return nil, err
		}
	}
	if listen := given["SKALET_LISTEN_PLAYER"]; listen != "" {
		if h.player, err = hosted("PLAYER", listen, given["SKALET_URL_PLAYER"]); err != nil {
			return nil, err
		}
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
