package main

import (
	"net/http"
	"net/http/httptest"
	"testing"
)

// public_url.go: the front it takes, and a request as it was sent to the public
// origin. Both hosts' listeners: test/public-url.contract.test.ts.
func TestReadPublicFront(t *testing.T) {
	for input, want := range map[[2]string]publicFront{{"", ""}: {},
		{"HTTPS://Games.Example:443/", "Fly-Client-IP"}: {origin: "https://games.example", address: "Fly-Client-IP"},
		{"https://games.example:8443", ""}:              {origin: "https://games.example:8443"}} {
		if got, err := readPublicFront(input[0], input[1]); err != nil || got != want {
			t.Fatalf("%q: %+v %v", input, got, err)
		}
	}
	for _, input := range [][2]string{{"http://games.example", ""}, {"https://games.example/play", ""},
		{"https://a@games.example", ""}, {"https://games.example/?x", ""}, {"games.example", ""},
		{"https://games.example", "Fly Client IP"}, {"", "Fly-Client-IP"}} {
		if _, err := readPublicFront(input[0], input[1]); err == nil {
			t.Fatalf("%q was taken", input)
		}
	}
}

func TestAsPublic(t *testing.T) {
	sent := func(host, origin, address string) *http.Request {
		r := httptest.NewRequestWithContext(t.Context(), http.MethodGet, "/lobby/state", http.NoBody)
		r.Host, r.RemoteAddr = host, "172.16.0.2:50000"
		r.Header.Set("origin", origin)
		r.Header.Set("fly-client-ip", address)
		return r
	}
	front := publicFront{origin: "https://games.example", address: "Fly-Client-IP"}
	named := sent("Games.Example", front.origin, " 203.0.113.9")
	r := asPublic(named, front)
	if !front.names(named) || requestOrigin(r) != front.origin || r.Header.Get("origin") != "http://games.example" ||
		remoteAddress(r) != "203.0.113.9" || requestOrigin(named) != "http://Games.Example" {
		t.Fatalf("taken: %s %s %s", requestOrigin(r), r.Header.Get("origin"), r.RemoteAddr)
	}
	r = asPublic(sent("games.example", "https://evil.example", "somewhere"), front)
	if r.Header.Get("origin") != "https://evil.example" || remoteAddress(r) != "172.16.0.2" {
		t.Fatalf("another origin: %s %s", r.Header.Get("origin"), r.RemoteAddr)
	}
	twice := sent("games.example", "", "203.0.113.9")
	twice.Header.Add("fly-client-ip", "203.0.113.10")
	if r = asPublic(twice, front); remoteAddress(r) != "172.16.0.2" {
		t.Fatalf("two addresses: %s", r.RemoteAddr)
	}
	if r = asPublic(sent("games.example", "", "203.0.113.9"), publicFront{origin: front.origin}); remoteAddress(r) != "172.16.0.2" {
		t.Fatalf("no header named: %s", r.RemoteAddr)
	}
	for _, r := range []*http.Request{sent("games.example:4174", front.origin, ""), sent("127.0.0.1:4174", "", "")} {
		if front.names(r) {
			t.Fatalf("%s was taken", r.Host)
		}
	}
	if (publicFront{}).names(sent("games.example", "", "")) {
		t.Fatal("taken without a public URL")
	}
}
