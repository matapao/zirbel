package main

import (
	"context"
	"net"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"time"

	"zirbel/host/webfiles"
)

// Players owns the player listeners, like Players in
// packages/server/hosting.ts: the loopback listener that always runs, and the
// LAN listener, which starts with --lan, on a box, under a host that runs apps
// (on the loopback address it gave, behind its front), or when the editor
// first shares a room. Both serve the lobby.
type Players struct {
	rooms   *Rooms
	runtime map[string]*webfiles.File
	local   *Listener
	lanHost string // the host name for LAN links; empty means the first LAN address
	lanPort int
	lobby   *Lobby
	pads    *Pads
	spaces  *Spaces // the spaces kernel both listeners pass /.skalet/* to
	// box, on a box: the LAN listener answers the box's network by its names,
	// IPv6 too, for the guests its door sends to the lobby.
	box *playerReach
	// hosted, under a host that runs apps: its player listener, and front the
	// proxy token its front passes requests on with (app_host.go).
	hosted *hostedListener
	front  string
	// public: the proxy that ends TLS for the LAN listener at a public https origin, where its links are (public_url.go).
	public publicFront

	mu  sync.Mutex // editor requests may start the LAN listener at the same time
	lan *Listener
}

// StartLAN returns the LAN listener, starting it on first use.
func (p *Players) StartLAN(ctx context.Context) (*Listener, error) {
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.lan == nil {
		extra := []string{}
		if p.lanHost != "" {
			extra = append(extra, p.lanHost)
		}
		config, bind, port := listenerConfig{lan: true, extraHosts: extra, lobby: p.lobby, pads: p.pads, spaces: p.spaces,
			front: p.front, public: p.public}, "0.0.0.0", p.lanPort
		if box := p.box; box != nil {
			config.box = &playerReach{hosts: func() []string { return append(box.hosts(), extra...) }, network: box.network,
				editorOrigins: func(string) []string { return nil }}
			bind = everyInterface
		}
		if p.hosted != nil {
			bind, port = p.hosted.host, p.hosted.port
		}
		listener, err := Listen(ctx, p.rooms, p.runtime, bind, port, config)
		if err != nil {
			return nil, err
		}
		p.lan = listener
	}
	return p.lan, nil
}

// Describe mirrors Players.describe in packages/server/hosting.ts: a room and
// its links on the listener that serves it, a local room's on host (the name
// a box was reached by; loopback otherwise), a shared room's under a host that
// runs apps on its front's port. The Go host does not render QR codes yet; the
// editor shows the link.
func (p *Players) Describe(ctx context.Context, room *Room, host string) (any, error) {
	active, address := p.local, ""
	port := ":" + strconv.Itoa(active.port)
	if room.Access == "lan" {
		var err error
		if active, err = p.StartLAN(ctx); err != nil {
			return nil, err
		}
		address, port = p.lanAddress(), ":"+strconv.Itoa(p.linkPort(active.port))
	}
	linked := address
	if linked == "" {
		linked = host
	}
	link := roomLink("http://"+linked+port, room)
	if room.Access == "lan" && p.public.origin != "" {
		address, link = strings.TrimPrefix(p.public.origin, "https://"), roomLink(p.public.origin, room)
	}
	return struct {
		summary
		LAN       bool    `json:"lan"`
		Link      string  `json:"link"`
		LocalLink string  `json:"localLink"`
		QR        *string `json:"qr"`
	}{room.Summary(), address != "", link, roomLink("http://"+host+port, room), nil}, nil
}

// LobbyLink mirrors Players.lobbyLink in packages/server/hosting.ts: the
// lobby's address for other devices on the network, on the LAN listener. It
// is on host, the name a box was reached by, where others can use it, and
// otherwise on the address a shared room's link has. Nil while no LAN
// listener runs, or while it has no address.
func (p *Players) LobbyLink(host string) *string {
	port := p.LANPort()
	if port == 0 {
		return nil
	}
	if p.public.origin != "" {
		link := p.public.origin + "/"
		return &link
	}
	address := p.reachableAddress(host)
	if address == "" {
		return nil
	}
	link := "http://" + address + ":" + strconv.Itoa(p.linkPort(port)) + "/"
	return &link
}

// linkPort is the port people reach the LAN listener by: its own, or under a
// host that runs apps its front's.
func (p *Players) linkPort(port int) int {
	if p.hosted != nil {
		return p.hosted.urlPort
	}
	return port
}

// reachableAddress is an address another device can open as it is: host, the
// name a box was reached by, when it is an IP address that isn't only this
// device's own, else the LAN address. A name, even one this device resolved (a
// box's .local name), is often one a phone or an office network can't.
func (p *Players) reachableAddress(host string) string {
	if host == "" || loopbackName(host) || net.ParseIP(strings.TrimSuffix(strings.TrimPrefix(host, "["), "]")) == nil {
		return p.lanAddress()
	}
	return host
}

// lanAddress is the host LAN links are on: under a host that runs apps its
// player front's (none when that is loopback), else the --player-host name, or
// the first LAN address; empty when there is none.
func (p *Players) lanAddress() string {
	if front := p.hosted; front != nil {
		if loopbackName(front.hostname) {
			return ""
		}
		return front.hostname
	}
	if p.lanHost != "" {
		return p.lanHost
	}
	if list := LANAddresses(); len(list) > 0 {
		return list[0]
	}
	return ""
}

// loopbackName is a host name only the device it is on reaches itself by.
func loopbackName(host string) bool {
	return host == "localhost" || host == "[::1]" || loopbackHost.MatchString(host)
}

var loopbackHost = regexp.MustCompile(`^127\.\d+\.\d+\.\d+$`)

// LANPort is the LAN listener's port, 0 until it has started.
func (p *Players) LANPort() int {
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.lan == nil {
		return 0
	}
	return p.lan.port
}

// Close lets seated sockets flush, then stops both listeners.
func (p *Players) Close() {
	p.mu.Lock()
	lan := p.lan
	p.mu.Unlock()
	for _, listener := range []*Listener{p.local, lan} {
		if listener != nil {
			listener.Wait(2 * time.Second)
			listener.Close()
		}
	}
}
