package main

import (
	"errors"
	"flag"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
)

// The command line and the environment, as main.ts and host.ts read them:
// flags first, then what a host that runs apps gives (app_host.go), then
// ZIRBEL_* and the defaults.

type list []string

func (l *list) String() string     { return strings.Join(*l, ",") }
func (l *list) Set(v string) error { *l = append(*l, v); return nil }

var hostPattern = regexp.MustCompile(`^[a-zA-Z0-9](?:[a-zA-Z0-9.-]{0,251}[a-zA-Z0-9])?$`)

func readPort(input string) (int, error) {
	port, err := strconv.Atoi(input)
	if err != nil || len(input) > 5 || port < 0 || port > 65535 || strings.HasPrefix(input, "+") {
		return 0, errors.New("expected a port from 0 to 65535")
	}
	return port, nil
}

func env(name, fallback string) string {
	if value := os.Getenv(name); value != "" {
		return value
	}
	return fallback
}

func firstOf(values ...string) string {
	for _, value := range values {
		if value != "" {
			return value
		}
	}
	return ""
}

type options struct {
	root, lanHost       string
	padsSocket, spaces  string // the spaces kernel's binary (spaces.go)
	hostOnly, lan, open bool
	enableMCP, box      bool
	port, playerPort    int
	imports, releaseIDs list
	hosted              *appHost    // what a host that runs apps gives; empty on Zirbel's own
	public              publicFront // the proxy that ends TLS for the LAN listener at a public https origin (public_url.go)
}

func parseOptions() (*options, error) {
	flags := flag.NewFlagSet("zirbel-host", flag.ContinueOnError)
	o := &options{}
	flags.BoolVar(&o.hostOnly, "host-only", false, "serve players only: no editor, API or MCP")
	data := flags.String("data", "", "data directory (default ~/.zirbel or ZIRBEL_DATA)")
	flags.BoolVar(&o.lan, "lan", false, "also serve invited players on the local network")
	flags.BoolVar(&o.open, "open", false, "open the editor in a browser")
	flags.BoolVar(&o.enableMCP, "enable-mcp", os.Getenv("ZIRBEL_ENABLE_MCP") == "1", "serve the project MCP endpoint at /mcp")
	flags.BoolVar(&o.box, "box", os.Getenv("ZIRBEL_BOX") == "1", "serve the editor on this box's network, to paired devices only")
	port := flags.String("port", "", "editor port (default 4173 or ZIRBEL_PORT)")
	playerPort := flags.String("player-port", "", "player port (default 4174 or ZIRBEL_PLAYER_PORT)")
	playerHost := flags.String("player-host", "", "host name for LAN links (or ZIRBEL_LAN_HOST)")
	padsSocket := flags.String("pads-socket", "", "local socket for the box's controller service (or ZIRBEL_PADS_SOCKET)")
	flags.StringVar(&o.spaces, "spaces-binary", os.Getenv("ZIRBEL_SPACES_BINARY"), "the spaces kernel's binary (or ZIRBEL_SPACES_BINARY)")
	publicURL := flags.String("public-url", "", "with --host-only --lan: the https origin a proxy that ends TLS serves the players at (or ZIRBEL_PUBLIC_URL)")
	addressHeader := flags.String("client-address-header", "", "with --public-url: the header the proxy names a request's address in (or ZIRBEL_CLIENT_ADDRESS_HEADER)")
	flags.Var(&o.imports, "import", "import a release file (repeatable)")
	flags.Var(&o.releaseIDs, "release", "open a room for a release ID (repeatable)")
	if err := flags.Parse(os.Args[1:]); err != nil {
		return nil, err
	}
	if flags.NArg() > 0 {
		// A stray word would end flag parsing and silently drop later flags.
		return nil, fmt.Errorf("unknown argument %q; see --help", flags.Arg(0))
	}
	var err error
	if o.hosted, err = readAppHost(); err != nil {
		return nil, err
	}
	if o.root = firstOf(*data, o.hosted.data); o.root == "" {
		return nil, errors.New("no home directory; pass --data or set ZIRBEL_DATA")
	}
	if o.root, err = filepath.Abs(o.root); err != nil {
		return nil, err
	}
	if o.playerPort, err = readPort(firstOf(*playerPort, env("ZIRBEL_PLAYER_PORT", "4174"))); err != nil {
		return nil, err
	}
	editorPort := env("ZIRBEL_PORT", "4173")
	if o.hosted.editor != nil {
		editorPort = strconv.Itoa(o.hosted.editor.port)
	}
	if o.port, err = readPort(firstOf(*port, editorPort)); err != nil {
		return nil, err
	}
	o.lanHost = strings.ToLower(firstOf(*playerHost, os.Getenv("ZIRBEL_LAN_HOST")))
	o.padsSocket = firstOf(*padsSocket, os.Getenv("ZIRBEL_PADS_SOCKET"))
	if o.lanHost != "" && !hostPattern.MatchString(o.lanHost) {
		return nil, errors.New("the player host must be an IPv4 address or hostname")
	}
	// Behind a proxy that ends TLS for the LAN listener at a public https origin (public_url.go); the editor has none.
	if (*publicURL != "" || *addressHeader != "") && !o.hostOnly {
		return nil, errors.New("--public-url is for --host-only")
	}
	if o.hostOnly {
		if o.public, err = readPublicFront(firstOf(*publicURL, os.Getenv("ZIRBEL_PUBLIC_URL")),
			firstOf(*addressHeader, os.Getenv("ZIRBEL_CLIENT_ADDRESS_HEADER"))); err != nil {
			return nil, err
		}
		if o.public.origin != "" && !o.lan {
			return nil, errors.New("the public URL is the LAN player listener's: start the host with --lan")
		}
	}
	o.enableMCP = o.enableMCP && !o.hostOnly
	o.box = o.box && !o.hostOnly
	return o, nil
}
