package main

import (
	"net/http"
	"regexp"
	"strings"

	"zirbel/contracts"
)

// The lobby's routes, mirroring packages/server/lobby-routes.ts: its page,
// the TV page at /tv and the API on every player listener, public on that
// listener's network, and the owner's side in the editor API.

// lobbyPolicy is the lobby page's: it runs its own script, style and font
// alone, and talks only to its listener.
const lobbyPolicy = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; " +
	"connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"

// tvPolicy is the TV page's: the lobby's, and the pads socket on this host
// for the screen it is.
func tvPolicy(host string) string {
	// The LAN player is plain HTTP by design, so the screen's socket is ws: on this same host.
	// nosemgrep: javascript.lang.security.detect-insecure-websocket.detect-insecure-websocket
	return strings.Replace(lobbyPolicy, "connect-src 'self'", "connect-src 'self' ws://"+host, 1)
}

// seatLink is the player page in a room, holding a seat's one-time ticket (a
// net game's, its space's and a ticket into it): it goes straight in.
func seatLink(base string, room *Room, ticket string) string {
	if space := room.spaceOf(); space != nil {
		return base + "/join/" + room.ID + "#skalet.space=" + space.ID + "&skalet.ticket=" + ticket
	}
	return base + "/join/" + room.ID + "#seat=" + ticket
}

// spaceRoute is /lobby/spaces/<id>: the room of a space, for a link the kernel
// formed (/join#skalet.space=…), which the lobby page at /join goes on from.
var spaceRoute = regexp.MustCompile(`^/lobby/spaces/([0-9a-f]{12})$`)

// coverRoute is /lobby/covers/<release>: an offered game's cover picture,
// which its card shows. A release never changes under its id, so it is kept
// as long as a browser keeps anything.
var coverRoute = regexp.MustCompile(`^/lobby/covers/([a-z0-9][a-z0-9_-]{0,79})$`)

// padPolicy mirrors the pad page's in lobby-routes.ts: it also reaches the
// pads socket on its own host, over plain ws: as the player page does.
func padPolicy(host string) string {
	return "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; " +
		// nosemgrep: javascript.lang.security.detect-insecure-websocket.detect-insecure-websocket
		"connect-src 'self' ws://" + host + "; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"
}

// padPage mirrors PAD_PAGE: /pad, or /pad/<code>, a phone as a controller of
// the screen whose code it has.
var padPage = regexp.MustCompile(`^/pad(?:/[A-Za-z0-9-]{1,16})?$`)

// serveLobby answers the lobby's page, its files and its API, and the pad
// page and its files; handled says whether the path was one of theirs.
func (l *Listener) serveLobby(w http.ResponseWriter, r *http.Request, pathname string) (bool, error) {
	get, post := r.Method == http.MethodGet, r.Method == http.MethodPost
	name := strings.TrimPrefix(pathname, "/")
	// /join, without a room, is for a link the kernel formed: the lobby page goes on from it.
	page := pathname == "/" || pathname == "/join" || pathname == "/tv" || padPage.MatchString(pathname)
	switch {
	case pathname == "/" || pathname == "/join":
		name = "lobby.html"
	case pathname == "/tv":
		name = "tv.html"
	case padPage.MatchString(pathname):
		name = "pad.html"
	}
	if file := l.lobbyFiles[name]; get && file != nil && (page || !strings.HasSuffix(name, ".html")) {
		switch name {
		case "lobby.html":
			w.Header().Set("content-security-policy", lobbyPolicy)
		case "tv.html":
			w.Header().Set("content-security-policy", tvPolicy(r.Host))
		case "pad.html":
			w.Header().Set("content-security-policy", padPolicy(r.Host))
		}
		sendFile(w, r, typeFor(name), "no-cache", file)
		return true, nil
	}
	if !strings.HasPrefix(pathname, "/lobby/") {
		return false, nil
	}
	switch {
	case get && pathname == "/lobby/state":
		reply(w, http.StatusOK, l.config.lobby.State(l.access(), hostnameOf(r.Host)))
		return true, nil
	case post && pathname == "/lobby/sessions":
		return true, l.startSession(w, r)
	case post && pathname == "/lobby/join":
		return true, l.joinSession(w, r)
	case get && coverRoute.MatchString(pathname):
		cover, kind, err := l.config.lobby.Cover(coverRoute.FindStringSubmatch(pathname)[1])
		if err != nil {
			return true, err
		}
		sendFile(w, r, kind, "private, max-age=31536000, immutable", cover)
		return true, nil
	case get && spaceRoute.MatchString(pathname):
		room, err := l.rooms.SpaceRoom(spaceRoute.FindStringSubmatch(pathname)[1], l.access())
		return true, send(w, http.StatusOK, map[string]string{"room": room}, err)
	}
	return true, fail(http.StatusNotFound, "Lobby route does not exist.")
}

// lobbyInput reads a lobby request from this listener's own page against its
// contract: lobby-start or lobby-join.
func lobbyInput(r *http.Request, contract string, input any) error {
	if err := checkOrigin(r, true); err != nil {
		return err
	}
	data, err := readBody(r, 4096)
	if err != nil {
		return err
	}
	return decodeContract(contract, data, input)
}

// guest is the address a lobby request came from, as its limits count it.
func guest(r *http.Request) string { return plainAddress(remoteAddress(r)) }

func (l *Listener) startSession(w http.ResponseWriter, r *http.Request) error {
	var input struct{ Release, Name string }
	if err := lobbyInput(r, "lobby-start", &input); err != nil {
		return err
	}
	room, ticket, err := l.config.lobby.Start(input.Release, contracts.Trim(input.Name), l.access(), guest(r))
	if err != nil {
		return err
	}
	var code *string // null for a one-player game's room
	if room.Code != "" {
		code = &room.Code
	}
	reply(w, http.StatusCreated, struct {
		Code *string `json:"code"`
		Link string  `json:"link"`
	}{code, seatLink(requestOrigin(r), room, ticket)})
	return nil
}

func (l *Listener) joinSession(w http.ResponseWriter, r *http.Request) error {
	var input struct{ Code, Name string }
	if err := lobbyInput(r, "lobby-join", &input); err != nil {
		return err
	}
	room, ticket, err := l.config.lobby.Join(input.Code, contracts.Trim(input.Name), l.access(), guest(r))
	if err != nil {
		return err
	}
	reply(w, http.StatusOK, map[string]string{"link": seatLink(requestOrigin(r), room, ticket)})
	return nil
}

// serveLobby is the owner's side: which releases the lobby offers, and where
// the lobby is for other devices.
func (s *EditorServer) serveLobby(w http.ResponseWriter, r *http.Request, pathID, action string) error {
	switch {
	case s.lobby == nil: // a server built without one, as in tests
	case r.Method == http.MethodGet && pathID == "" && action == "":
		reply(w, http.StatusOK, struct {
			Offered []string `json:"offered"`
			Link    *string  `json:"link"` // the lobby's address for other devices on the network
		}{s.lobby.Offered(), s.players.LobbyLink(s.playerHost(r))})
		return nil
	case r.Method == http.MethodPost && pathID == "offer" && action == "":
		data, err := readBody(r, 4096)
		if err != nil {
			return err
		}
		var input struct {
			Release string
			Offered bool
		}
		if err := decodeContract("lobby-offer", data, &input); err != nil {
			return err
		}
		list, err := s.lobby.Offer(input.Release, input.Offered)
		return send(w, http.StatusOK, map[string][]string{"offered": list}, err)
	}
	return fail(http.StatusNotFound, "Editor route does not exist.")
}
