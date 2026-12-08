package main

import (
	"context"
	"errors"
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strings"
)

// public_url.go mirrors packages/server/public-url.ts: the LAN player listener
// behind a proxy that ends TLS at a public https origin (--public-url,
// ZIRBEL_PUBLIC_URL, with --host-only and --lan), as a cloud's front is. A
// request that names the public host is taken as sent to that origin: its
// Origin, when it is the public one, made this listener's own for the checks,
// as a host's front does (app_host.go); and its links and game page on the
// public origin. Its address is the one the proxy names in the header
// --client-address-header names (ZIRBEL_CLIENT_ADDRESS_HEADER: one the proxy
// always sets itself, such as Fly-Client-IP), else the proxy's own. Links made
// outside a request, the lobby's for other devices and a shared room's, are on
// the public origin too.

// publicFront is the proxy in front: the public origin ("" for none), and the
// header it names a request's address in.
type publicFront struct{ origin, address string }

type publicOrigin struct{}

var headerName = regexp.MustCompile(`^[A-Za-z0-9-]{1,64}$`)

// readPublicFront is the public front as given: the URL an https origin alone,
// and the header a header's name.
func readPublicFront(input, header string) (publicFront, error) {
	if header != "" && input == "" {
		return publicFront{}, errors.New("the client address header is the proxy’s at the public URL: give a public URL")
	}
	if input == "" {
		return publicFront{}, nil
	}
	parsed, err := url.Parse(input)
	if err != nil || parsed.Scheme != "https" || parsed.Host == "" || parsed.User != nil || parsed.Opaque != "" ||
		(parsed.Path != "" && parsed.Path != "/") || strings.ContainsAny(input, "?#") {
		return publicFront{}, errors.New("the public URL must be an https origin, such as https://games.example")
	}
	if header != "" && !headerName.MatchString(header) {
		return publicFront{}, errors.New("the client address header must be a header’s name, such as Fly-Client-IP")
	}
	return publicFront{origin: "https://" + strings.TrimSuffix(strings.ToLower(parsed.Host), ":443"), address: header}, nil
}

// names says whether a request names the public host; any other is the
// listener's own to check.
func (f publicFront) names(r *http.Request) bool {
	return f.origin != "" && strings.ToLower(r.Host) == strings.TrimPrefix(f.origin, "https://")
}

// asPublic is a request that names the public host (names), as it was sent to
// the public origin. Its target is the caller's to check, as checkHost checks it.
func asPublic(r *http.Request, front publicFront) *http.Request {
	host := strings.TrimPrefix(front.origin, "https://")
	out := r.Clone(context.WithValue(r.Context(), publicOrigin{}, front.origin))
	// The checks compare an Origin with the listener's own: plain http on the host the request named (http.go).
	if r.Header.Get("origin") == front.origin {
		out.Header.Set("origin", "http://"+host)
	}
	if named := r.Header.Values(front.address); front.address != "" && len(named) == 1 {
		if address := strings.TrimSpace(named[0]); net.ParseIP(address) != nil {
			out.RemoteAddr = net.JoinHostPort(address, "0")
		}
	}
	return out
}

// requestOrigin is the origin a request was sent to: the public one for a
// request taken as sent there, else its listener's own, plain http on the host
// it named.
func requestOrigin(r *http.Request) string {
	if origin, ok := r.Context().Value(publicOrigin{}).(string); ok {
		return origin
	}
	return "http://" + r.Host
}
