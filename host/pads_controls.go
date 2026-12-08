package main

import (
	"encoding/json"
	"slices"
)

// What a screen's game asks of its phones, mirroring
// packages/core/pad-controls.ts: the latest layout for every place and for
// each, the theme and the pictures, in the host's controls' shapes and limits
// (contracts/pads-controls.schema.json). A phone hears each as it changes and
// all of them whenever it comes, and its new place's layout when it moves; a
// message past a limit is refused, and the screen hears so. Sizes are measured
// as the Node host sends them (jsJSON), in UTF-8 bytes.

const (
	padLayoutBytes = 8192    // a layout's compact JSON
	padThemeBytes  = 8192    // a theme's message
	padAssets      = 32      // pictures a screen keeps
	padAssetBytes  = 131_072 // their messages together
)

// padLayout is a layout as the host keeps it: one message's, so two places
// share it only when one layout for every place gave it to both.
type padLayout struct{ data json.RawMessage }

type padAsset struct {
	key     string
	message json.RawMessage
}

type padControls struct {
	layout  *padLayout
	layouts [padPlaces]*padLayout
	theme   json.RawMessage // the theme message, nil for none
	assets  []padAsset
}

// padsControl is a message of contracts/pads-controls.schema.json, its
// values as decoded; refused when it fails the contract.
type padsControl struct {
	what     string
	refused  bool
	layout   any
	place    *int
	theme    any
	texts    any
	key, url string
}

type padLayoutMessage struct {
	Type   string          `json:"type"`
	Layout json.RawMessage `json:"layout"`
}

// padTold is who hears what changed: every phone (place -1), or one place's.
type padTold struct {
	place   int
	message any
}

func (c *padControls) layoutAt(place int) *padLayout {
	if c.layouts[place] != nil {
		return c.layouts[place]
	}
	return c.layout
}

// keep mirrors keep in pad-controls.ts: what to tell which phones, or nil
// when the message is refused (past a limit).
func (c *padControls) keep(message padsControl) []padTold {
	switch message.what {
	case "layout":
		data, err := jsJSON(message.layout)
		if err != nil || len(data) > padLayoutBytes {
			return nil
		}
		layout := &padLayout{data: data}
		told := padLayoutMessage{"layout", data}
		if message.place != nil {
			c.layouts[*message.place] = layout
			return []padTold{{*message.place, told}}
		}
		c.layout, c.layouts = layout, [padPlaces]*padLayout{}
		return []padTold{{-1, told}}
	case "theme":
		theme := map[string]any{"type": "theme"}
		if message.theme != nil {
			theme["theme"] = message.theme
		}
		if message.texts != nil {
			theme["texts"] = message.texts
		}
		data, err := jsJSON(theme)
		if err != nil || len(data) > padThemeBytes {
			return nil
		}
		c.theme = data
		return []padTold{{-1, json.RawMessage(data)}}
	}
	data, err := jsJSON(struct {
		Type string `json:"type"`
		Key  string `json:"key"`
		URL  string `json:"url"`
	}{"asset", message.key, message.url})
	if err != nil {
		return nil
	}
	asset := padAsset{message.key, data}
	assets := slices.Clone(c.assets)
	if at := slices.IndexFunc(assets, func(other padAsset) bool { return other.key == asset.key }); at >= 0 {
		assets[at] = asset
	} else {
		assets = append(assets, asset)
	}
	size := 0
	for _, item := range assets {
		size += len(item.message)
	}
	if len(assets) > padAssets || size > padAssetBytes {
		return nil
	}
	c.assets = assets
	return []padTold{{-1, json.RawMessage(data)}}
}

// forget clears everything: whether there was anything, which the phones
// then hear.
func (c *padControls) forget() bool {
	had := c.layout != nil || c.theme != nil || len(c.assets) > 0 || slices.ContainsFunc(c.layouts[:], func(layout *padLayout) bool { return layout != nil })
	*c = padControls{}
	return had
}

// owed is what a phone that comes to a place hears: the theme, the
// pictures and the place's layout.
func (c *padControls) owed(place int) []any {
	owed := []any{}
	if c.theme != nil {
		owed = append(owed, c.theme)
	}
	for _, asset := range c.assets {
		owed = append(owed, asset.message)
	}
	if layout := c.layoutAt(place); layout != nil {
		owed = append(owed, padLayoutMessage{"layout", layout.data})
	}
	return owed
}

// moved is what a phone that moves hears: its new place's layout when it is
// another, an empty one when that place has none; nil for nothing.
func (c *padControls) moved(from, to int) any {
	layout := c.layoutAt(to)
	if layout == c.layoutAt(from) {
		return nil
	}
	if layout == nil {
		return padLayoutMessage{"layout", json.RawMessage("{}")}
	}
	return padLayoutMessage{"layout", layout.data}
}

// ScreenControls mirrors Pads.screenControls: a screen's layout, theme or
// picture goes to the phones it is for, and a refusal back to the screen.
func (p *Pads) ScreenControls(screen *padScreen, link padsLink, message padsControl) {
	p.mu.Lock()
	defer p.mu.Unlock()
	if screen.link != link || !p.counts(&screen.rate) {
		return
	}
	var told []padTold
	if !message.refused {
		told = screen.controls.keep(message)
	}
	if told == nil {
		link.text(map[string]string{"type": "refused", "what": message.what})
		return
	}
	p.tell(screen, told)
}

// tell sends what the screen's game asked to the phones it is for.
func (p *Pads) tell(screen *padScreen, told []padTold) {
	for _, item := range told {
		for _, held := range screen.slots {
			if held != nil && !held.box && (item.place < 0 || held.place == item.place) {
				held.link.text(item.message)
			}
		}
	}
}

// clearControls: the screen's game's layouts, theme and pictures go, and its
// phones draw the standard pad again.
func (p *Pads) clearControls(screen *padScreen) {
	if screen.controls.forget() {
		p.tell(screen, []padTold{{-1, map[string]string{"type": "clear"}}})
	}
}

// letGo: a phone that held something lets go of it at a place, and the
// screen hears its state there is empty.
func (p *Pads) letGo(phone *padController, place int) {
	if !phone.holding {
		return
	}
	phone.holding = false
	if screen := phone.on; screen.link != nil {
		screen.link.text(padInputMessage{"input", place, map[string]float64{}})
	}
}

type padInputMessage struct {
	Type  string             `json:"type"`
	Place int                `json:"place"`
	S     map[string]float64 `json:"s"`
}

// PadInput mirrors the input in Pads.padMessage: a phone's input state, while
// it draws a game's layout, goes to its screen with its place; its "a" going
// down may take a place the screen claims, as a frame's A does.
func (p *Pads) PadInput(phone *padController, state map[string]float64) {
	p.mu.Lock()
	defer p.mu.Unlock()
	if phone.gone || !p.counts(&phone.rate) {
		return
	}
	pressed := uint32(0)
	if state["a"] > 0 {
		pressed = padButtonA
	}
	down := pressed &^ phone.pressed
	phone.pressed = pressed
	if down != 0 {
		p.claimed(phone, phone.on)
	}
	phone.holding = len(state) > 0
	if screen := phone.on; screen.link != nil {
		screen.link.text(padInputMessage{"input", phone.place, state})
	}
}
