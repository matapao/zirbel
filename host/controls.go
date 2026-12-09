package main

import (
	"regexp"
	"unicode/utf16"

	"zirbel/contracts"
)

// Controls mirrors gameControls in packages/sdk/game.ts (and
// packages/sdk/controls.ts): the keyboard codes a game's zirbel.json gives the
// inputs of the standard gamepad layout, which the game frame presses as a
// keyboard would. Keys are P1's; Players gives each place (P1 to P8) its own
// keys, and the name and colour of what it drives. Layout is what the phones
// show while the game runs and hasn't sent a layout of its own; Theme their
// colours by name.
type Controls struct {
	Keys    map[string]string `json:"keys,omitempty"`
	Players []ControlPlayer   `json:"players,omitempty"`
	Layout  *PadLayout        `json:"layout,omitempty"`
	Theme   map[string]string `json:"theme,omitempty"`
}

// PadLayout mirrors padLayout in packages/sdk/pad-controls.ts, its fields in
// the schema's order, as Zod writes them: what a phone draws.
type PadLayout struct {
	Top        *[]PadControl `json:"top,omitempty"`
	Left       *[]PadControl `json:"left,omitempty"`
	Center     *[]PadControl `json:"center,omitempty"`
	Right      *[]PadControl `json:"right,omitempty"`
	Title      *string       `json:"title,omitempty"`
	TitleColor *string       `json:"titleColor,omitempty"`
	Text       *string       `json:"text,omitempty"`
	Image      *string       `json:"image,omitempty"`
}

// PadControl is one of a layout's controls, in the schema's order.
type PadControl struct {
	Type  string  `json:"type"`
	ID    string  `json:"id"`
	Label *string `json:"label,omitempty"`
	Icon  *string `json:"icon,omitempty"`
	Size  *string `json:"size,omitempty"`
	Color *string `json:"color,omitempty"`
	Axes  *string `json:"axes,omitempty"`
	Axis  *string `json:"axis,omitempty"`
	Start *string `json:"start,omitempty"`
	End   *string `json:"end,omitempty"`
	Knob  *string `json:"knob,omitempty"`
}

// ControlPlayer is one place's keys, name and colour, each where given.
type ControlPlayer struct {
	Keys  map[string]string `json:"keys,omitempty"`
	Name  string            `json:"name,omitempty"`
	Color string            `json:"color,omitempty"`
}

// controlInputs mirrors CONTROL_INPUTS, keyCode KEY_CODE, placeColor
// PLACE_COLOR, and the rest the limits beside them.
var (
	controlInputs = map[string]bool{"a": true, "b": true, "x": true, "y": true, "lb": true, "rb": true, "lt": true, "rt": true,
		"select": true, "start": true, "ls": true, "rs": true, "up": true, "down": true, "left": true, "right": true, "home": true}
	keyCode    = regexp.MustCompile(`^[A-Za-z0-9]{1,24}$`)
	placeColor = regexp.MustCompile(`^#[0-9a-fA-F]{6}$`)
)

const (
	maxPlaces = 8
	placeName = 24
)

// describedControls mirrors describedGame's controls in game-files.ts
// (checkedControls in controls.ts): any game's controls.keys, an object of
// known inputs and their codes, at least one; and its controls.players, 1 to
// 8 objects whose keys, name and color are right where given (other fields
// aside); and its controls.layout, one a game could send its phones
// (contracts/pads-controls.schema.json, up to 8 KB). Each part is kept only
// where it is right; none leaves the game without controls.
func describedControls(encoded string, present bool) *Controls {
	controls, ok := manifestOf(encoded, present)["controls"].(map[string]any)
	if !ok {
		return nil
	}
	keys, _ := checkedKeys(controls["keys"])
	players, _ := checkedPlayers(controls["players"])
	layout := checkedLayout(controls["layout"])
	theme := checkedTheme(controls["theme"])
	if keys == nil && players == nil && layout == nil && theme == nil {
		return nil
	}
	return &Controls{Keys: keys, Players: players, Layout: layout, Theme: theme}
}

var (
	themeName  = regexp.MustCompile(`^[a-z][A-Za-z0-9]{0,31}$`)
	themeColor = regexp.MustCompile(`^(?:#[0-9A-Fa-f]{3,8}|[A-Za-z]{1,30}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\([0-9A-Za-z.,%/ +-]{1,32}\))$`)
)

// checkedTheme mirrors checkedTheme in controls.ts: up to 16 colours by name,
// each one Skalet's controls take.
func checkedTheme(value any) map[string]string {
	fields, ok := value.(map[string]any)
	if !ok || len(fields) == 0 || len(fields) > 16 {
		return nil
	}
	theme := map[string]string{}
	for name, value := range fields {
		color, ok := value.(string)
		if !ok || !themeName.MatchString(name) || !themeColor.MatchString(color) {
			return nil
		}
		theme[name] = color
	}
	return theme
}

// checkedLayout mirrors checkedLayout in controls.ts and documentControls in
// game-files.ts: a layout the pads socket would take from a screen's game.
func checkedLayout(value any) *PadLayout {
	fields, ok := value.(map[string]any)
	remaining := 256
	if !ok || !boundedJSON(fields, 0, &remaining) ||
		contracts.Validate("pads-controls", map[string]any{"type": "layout", "layout": fields}) != nil {
		return nil
	}
	var layout PadLayout
	if contracts.Unmarshal(fields, &layout) != nil {
		return nil
	}
	if data, err := jsJSON(layout); err != nil || len(data) > padLayoutBytes {
		return nil
	}
	return &layout
}

// checkedKeys mirrors checkedKeys in controls.ts.
func checkedKeys(value any) (map[string]string, bool) {
	keys, ok := value.(map[string]any)
	if !ok || len(keys) == 0 {
		return nil, false
	}
	checked := map[string]string{}
	for input, value := range keys {
		code, ok := value.(string)
		if !controlInputs[input] || !ok || !keyCode.MatchString(code) {
			return nil, false
		}
		checked[input] = code
	}
	return checked, true
}

// checkedPlayers mirrors checkedControls' players in controls.ts.
func checkedPlayers(value any) ([]ControlPlayer, bool) {
	list, ok := value.([]any)
	if !ok || len(list) == 0 || len(list) > maxPlaces {
		return nil, false
	}
	players := make([]ControlPlayer, 0, len(list))
	for _, item := range list {
		fields, ok := item.(map[string]any)
		if !ok {
			return nil, false
		}
		player := ControlPlayer{}
		if raw, given := fields["keys"]; given {
			if player.Keys, ok = checkedKeys(raw); !ok {
				return nil, false
			}
		}
		if raw, given := fields["name"]; given {
			// As JavaScript counts a string: in UTF-16 code units.
			name, ok := raw.(string)
			if length := len(utf16.Encode([]rune(name))); !ok || length == 0 || length > placeName {
				return nil, false
			}
			player.Name = name
		}
		if raw, given := fields["color"]; given {
			color, ok := raw.(string)
			if !ok || !placeColor.MatchString(color) {
				return nil, false
			}
			player.Color = color
		}
		players = append(players, player)
	}
	return players, true
}
