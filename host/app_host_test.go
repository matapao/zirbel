package main

import (
	"io"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strconv"
	"strings"
	"testing"
)

const hostToken = "the-runs-proxy-token-0123456789"

// What a host that runs apps gives the host, mirroring test/app-host.test.ts:
// nothing on its own; its places and addresses as it gives them, checked.
func TestReadAppHost(t *testing.T) {
	for _, name := range appHostVariables {
		t.Setenv(name, "")
	}
	own, err := readAppHost()
	if err != nil || own.editor != nil || own.player != nil || own.data != "" || own.token != "" || own.exitWithStdin {
		t.Fatalf("on its own: %+v %v", own, err)
	}
	t.Setenv("SKALET_APP_DATA", "/srv/host/app-data/zirbel")
	t.Setenv("SKALET_LISTEN_EDITOR", "127.0.0.1:41001")
	t.Setenv("SKALET_URL_EDITOR", "http://127.0.0.1:4110")
	t.Setenv("SKALET_LISTEN_PLAYER", "127.0.0.1:41002")
	t.Setenv("SKALET_URL_PLAYER", "http://[FD00::5]:4111/")
	t.Setenv("SKALET_PROXY_TOKEN", hostToken)
	t.Setenv("SKALET_EXIT_WITH_STDIN", "1")
	given, err := readAppHost()
	if err != nil {
		t.Fatal(err)
	}
	if *given.editor != (hostedListener{host: "127.0.0.1", port: 41001, url: "http://127.0.0.1:4110", hostname: "127.0.0.1", urlPort: 4110}) ||
		*given.player != (hostedListener{host: "127.0.0.1", port: 41002, url: "http://[fd00::5]:4111", hostname: "[fd00::5]", urlPort: 4111}) ||
		given.data != "/srv/host/app-data/zirbel" || given.token != hostToken || !given.exitWithStdin {
		t.Fatalf("given: %+v %+v %+v", given, given.editor, given.player)
	}
	for name, value := range map[string]string{"SKALET_LISTEN_EDITOR": "0.0.0.0:4173", "SKALET_URL_PLAYER": "http://192.168.1.20:4111/x",
		"SKALET_APP_PRIVATE": "relative", "SKALET_PROXY_TOKEN": "short"} {
		t.Run(name, func(t *testing.T) {
			t.Setenv(name, value)
			if _, err := readAppHost(); err == nil || err.Error() != "zirbel can't use "+name+" as its host gave it" {
				t.Fatalf("%s=%s: %v", name, value, err)
			}
		})
	}
	t.Setenv("SKALET_URL_EDITOR", "")
	if _, err := readAppHost(); err == nil || !strings.Contains(err.Error(), "SKALET_URL_EDITOR") {
		t.Fatalf("a backend without its front: %v", err)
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

// The account folder is the host's private one when it gives one.
func TestHostedAccount(t *testing.T) {
	private := filepath.Join(t.TempDir(), "apps", "zirbel")
	t.Setenv("SKALET_APP_PRIVATE", private)
	t.Setenv("ZIRBEL_ACCOUNT_DIR", filepath.Join(t.TempDir(), "zirbel"))
	if got, err := accountDirectory(); err != nil || got != private {
		t.Fatalf("%s %v", got, err)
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
	t.Setenv("SKALET_SPACES", "")
	if _, _, _, ok := spaces.Target(); ok {
		t.Fatal("a route with no kernel at all")
	}
	t.Setenv("SKALET_SPACES", "unix:/nowhere")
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
