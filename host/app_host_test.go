package main

import (
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"testing"
)

const hostToken = "the-runs-proxy-token-0123456789"

// hostEnvironment is what a host that runs apps gives the host, as the Node
// tests give it (test/app-host.test.ts).
func hostEnvironment(t *testing.T) {
	t.Helper()
	for name, value := range map[string]string{"SKALET_APP_ID": "zirbel", "SKALET_APP_VERSION": "0.1.0",
		"SKALET_VERSION": "0.1.1", "SKALET_APP_DIR": "/srv/host/apps/zirbel/0.1.0", "SKALET_APP_DATA": "/srv/host/app-data/zirbel",
		"SKALET_APP_PRIVATE": "/home/ada/.config/host/apps/zirbel", "SKALET_LISTEN_EDITOR": "127.0.0.1:41001",
		"SKALET_URL_EDITOR": "http://127.0.0.1:4110", "SKALET_LISTEN_PLAYER": "127.0.0.1:41002",
		"SKALET_URL_PLAYER": "http://[FD00::5]:4111/", "SKALET_PROXY_TOKEN": hostToken, "SKALET_SPACES": "",
		"SKALET_SPACES_TOKEN": "", "SKALET_CLAUDE_PATH": "", "SKALET_CODEX_PATH": ""} {
		t.Setenv(name, value)
	}
}

// What the host runs with, mirroring test/app-host.test.ts: its own places on
// its own, whatever of a host's is set; a host's places and addresses when it
// says it started Zirbel, each checked, and every one it always gives needed.
func TestReadAppHost(t *testing.T) {
	hostEnvironment(t)
	t.Setenv("SKALET_APP_ID", "")
	t.Setenv("ZIRBEL_DATA", "/srv/zirbel-data")
	t.Setenv("ZIRBEL_ACCOUNT_DIR", "/srv/zirbel-account")
	own, err := readAppHost()
	if err != nil || own.inHost || own.editor != nil || own.player != nil || own.data != "/srv/zirbel-data" ||
		own.account != "/srv/zirbel-account" || own.token != "" || own.exitWithStdin || own.spaces != nil {
		t.Fatalf("on its own: %+v %v", own, err)
	}
	t.Setenv("ZIRBEL_DATA", "")
	t.Setenv("ZIRBEL_ACCOUNT_DIR", "")
	home, _ := os.UserHomeDir()
	if own, err := readAppHost(); err != nil || own.data != filepath.Join(home, ".zirbel") || !strings.HasSuffix(own.account, "Zirbel") {
		t.Fatalf("its own places: %+v %v", own, err)
	}
	hostEnvironment(t)
	t.Setenv("SKALET_EXIT_WITH_STDIN", "1")
	t.Setenv("SKALET_SPACES", "unix:/run/host/spaces.sock")
	given, err := readAppHost()
	if err != nil {
		t.Fatal(err)
	}
	if *given.editor != (hostedListener{host: "127.0.0.1", port: 41001, url: "http://127.0.0.1:4110", hostname: "127.0.0.1", urlPort: 4110}) ||
		*given.player != (hostedListener{host: "127.0.0.1", port: 41002, url: "http://[fd00::5]:4111", hostname: "[fd00::5]", urlPort: 4111}) ||
		!given.inHost || given.data != "/srv/host/app-data/zirbel" || given.account != "/home/ada/.config/host/apps/zirbel" ||
		given.token != hostToken || !given.exitWithStdin || given.spaces != nil {
		t.Fatalf("given: %+v %+v %+v", given, given.editor, given.player)
	}
	// Its kernel comes with both its socket and its token.
	t.Setenv("SKALET_SPACES_TOKEN", "the-kernels-token-0123456789")
	if given, err := readAppHost(); err != nil || given.spaces == nil ||
		*given.spaces != (hostSpaces{address: "unix:/run/host/spaces.sock", token: "the-kernels-token-0123456789"}) {
		t.Fatalf("its kernel: %+v %v", given, err)
	}
	for name, value := range map[string]string{"SKALET_LISTEN_EDITOR": "0.0.0.0:4173", "SKALET_URL_PLAYER": "http://192.168.1.20:4111/x",
		"SKALET_APP_PRIVATE": "relative", "SKALET_PROXY_TOKEN": "short", "SKALET_SPACES": "tcp:10.0.0.1:4000",
		"SKALET_URL_EDITOR": "", "SKALET_APP_VERSION": ""} {
		t.Run(name, func(t *testing.T) {
			t.Setenv(name, value)
			if _, err := readAppHost(); err == nil || err.Error() != "zirbel can't use "+name+" as its host gave it" {
				t.Fatalf("%s=%s: %v", name, value, err)
			}
		})
	}
}

// A request through the host's front, as the browser sent it; any other as it came.
func TestAsBrowserSent(t *testing.T) {
	front := func(edit func(http.Header)) *http.Request {
		r := httptest.NewRequestWithContext(t.Context(), http.MethodGet, "/lobby/state", http.NoBody)
		r.Host, r.RemoteAddr = "127.0.0.1:41002", "127.0.0.1:50000"
		r.Header.Set("origin", "http://127.0.0.1:41002")
		r.Header.Set("x-skalet-proxy", hostToken)
		r.Header.Set("x-forwarded-host", "Guest.LAN:4111")
		r.Header.Set("x-forwarded-for", "192.168.1.30")
		edit(r.Header)
		return r
	}
	sent := asBrowserSent(front(func(http.Header) {}), hostToken)
	if sent.Host != "Guest.LAN:4111" || sent.Header.Get("origin") != "http://guest.lan:4111" || remoteAddress(sent) != "192.168.1.30" {
		t.Fatalf("sent: %s %s %s", sent.Host, sent.Header.Get("origin"), sent.RemoteAddr)
	}
	foreign := asBrowserSent(front(func(h http.Header) { h.Set("origin", "http://evil.example") }), hostToken)
	if foreign.Header.Get("origin") != "http://evil.example" {
		t.Fatalf("another page's origin: %s", foreign.Header.Get("origin"))
	}
	for name, edit := range map[string]func(http.Header){
		"another token": func(h http.Header) { h.Set("x-skalet-proxy", "another-token-of-the-same-size") },
		"a short one":   func(h http.Header) { h.Set("x-skalet-proxy", "short") },
		"a bad host":    func(h http.Header) { h.Set("x-forwarded-host", "evil.example/path") },
		"a bad address": func(h http.Header) { h.Set("x-forwarded-for", "somewhere") },
	} {
		r := front(edit)
		if asBrowserSent(r, hostToken) != r {
			t.Errorf("%s: taken as sent", name)
		}
	}
	if r := front(func(http.Header) {}); asBrowserSent(r, "") != r {
		t.Error("taken as sent with no token")
	}
}

// Under a host, a shared room's and the lobby's links are on the host's player
// front; a host without an address on its network gives this device's alone.
func TestHostedLinks(t *testing.T) {
	front := &hostedListener{host: "127.0.0.1", port: 41002, url: "http://192.168.1.20:4111", hostname: "192.168.1.20", urlPort: 4111}
	p := &Players{lanHost: "games.lan", hosted: front, lan: &Listener{port: 41002}}
	for reached, want := range map[string]string{"192.168.1.30": "http://192.168.1.30:4111/", "zirbel.local": "http://192.168.1.20:4111/",
		"": "http://192.168.1.20:4111/", "127.0.0.1": "http://192.168.1.20:4111/"} {
		if got := p.LobbyLink(reached); got == nil || *got != want {
			t.Errorf("%q: %v", reached, got)
		}
	}
	alone := &Players{hosted: &hostedListener{hostname: "127.0.0.1", urlPort: 4111}}
	if alone.lanAddress() != "" || alone.linkPort(41002) != 4111 {
		t.Errorf("a host on loopback alone: %q %d", alone.lanAddress(), alone.linkPort(41002))
	}
}

// The account folder is the host's private one under a host that runs apps,
// whatever ZIRBEL_ACCOUNT_DIR says; on its own, that one, which must be absolute.
func TestHostedAccount(t *testing.T) {
	hostEnvironment(t)
	private := filepath.Join(t.TempDir(), "apps", "zirbel")
	t.Setenv("SKALET_APP_PRIVATE", private)
	t.Setenv("ZIRBEL_ACCOUNT_DIR", filepath.Join(t.TempDir(), "zirbel"))
	hosted, err := readAppHost()
	if err != nil {
		t.Fatal(err)
	}
	if got, err := accountDirectory(hosted); err != nil || got != private {
		t.Fatalf("%s %v", got, err)
	}
	if _, err := accountDirectory(&appHost{account: "relative"}); err == nil {
		t.Fatal("a relative account folder")
	}
	if _, err := accountDirectory(&appHost{}); err == nil {
		t.Fatal("no account folder")
	}
}

// As root the host starts no kernel, which never runs as root, and plays net
// games alone, as spaces.ts does.
func TestSpacesAsRoot(t *testing.T) {
	was := runsAsRoot
	t.Cleanup(func() { runsAsRoot = was })
	runsAsRoot = func() bool { return true }
	self, err := os.Executable()
	if err != nil {
		t.Fatal(err)
	}
	spaces := &Spaces{binary: self}
	spaces.Start()
	if spaces.child != nil || spaces.Available() {
		t.Fatal("a kernel started as root")
	}
}

// Under a host that runs the kernel, a listener no front serves gets the
// kernel's two modules from the owner's front, and nothing else.
func TestHostedModules(t *testing.T) {
	owner := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("x-skalet-proxy") != "" || r.Header.Get("x-forwarded-host") != "" {
			http.Error(w, "the kernel's headers", http.StatusBadRequest)
			return
		}
		w.Header().Set("content-type", "text/javascript; charset=utf-8")
		_, _ = io.WriteString(w, "export const front = "+strconv.Quote("owner"+r.URL.Path)+";\n") // #nosec G705 -- the test's own module, quoted
	}))
	t.Cleanup(owner.Close)
	spaces := &Spaces{modules: owner.URL}
	if _, _, _, ok := spaces.Target(); ok {
		t.Fatal("a route with no kernel at all")
	}
	spaces.host = &hostSpaces{address: "unix:/nowhere", token: "the-kernels-token-0123456789"}
	ask := func(method, path string) *httptest.ResponseRecorder {
		r := httptest.NewRequestWithContext(t.Context(), method, path, http.NoBody)
		r.Header.Set("x-skalet-proxy", "a client's own")
		w := httptest.NewRecorder()
		proxySpaces(spaces, "player", w, r)
		return w
	}
	if w := ask(http.MethodGet, "/.skalet/net.js?v=1"); w.Code != http.StatusOK || w.Body.String() != "export const front = \"owner/.skalet/net.js\";\n" {
		t.Fatalf("the module: %d %s", w.Code, w.Body)
	}
	for _, request := range [][2]string{{http.MethodGet, "/.skalet/spaces/abcdefabcdef"}, {http.MethodPost, "/.skalet/net.js"}, {http.MethodGet, "/.skalet/app.json"}} {
		if w := ask(request[0], request[1]); w.Code != http.StatusServiceUnavailable {
			t.Errorf("%s %s: %d", request[0], request[1], w.Code)
		}
	}
}
