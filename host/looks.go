package main

import (
	"encoding/base64"
	"encoding/json"
	"math"
	"strings"
	"unicode/utf16"
	"unicode/utf8"

	"zirbel/contracts"
)

// gameLooks mirrors BuiltLooks in packages/core/game-looks.ts (and Looks in
// packages/sdk/looks.ts): what a library shows of a game besides its title,
// from its zirbel.json, each value kept only where it is right, and its cover
// picture's name. The lobby lists an offered release's (lobby.go), the editor
// a game's main branch (projects_looks.go).
type gameLooks struct {
	Hue     int          `json:"hue"`
	Cover   string       `json:"cover,omitempty"`
	Focus   *[2]float64  `json:"focus,omitempty"`
	Stage   string       `json:"stage,omitempty"`
	Back    []string     `json:"back,omitempty"`
	MadeBy  *maker       `json:"madeBy,omitempty"`
	Credits []creditWork `json:"credits,omitempty"`
}

// maker is who made a game: their name, and a link to them where given.
type maker struct {
	Name string `json:"name"`
	URL  string `json:"url,omitempty"`
}

// creditWork is one credited work: its work, and its artist, slot, licence and
// https url where given.
type creditWork struct {
	Work    string `json:"work"`
	Artist  string `json:"artist,omitempty"`
	Slot    string `json:"slot,omitempty"`
	License string `json:"license,omitempty"`
	URL     string `json:"url,omitempty"`
}

// covers mirrors COVERS: a game's cover picture, the first of these it has.
var covers = []string{"cover.webp", "cover.png", "cover.jpg"}

// The limits of looks.ts.
const (
	looksLines   = 6
	looksLine    = 300
	looksText    = 120
	looksCredits = 40
	looksURL     = 300
)

// builtLooks mirrors builtLooks: the looks of the game id from its files by
// path and their bytes, as base64, by hash.
func builtLooks(id string, files map[string]string, assets map[string]string) gameLooks {
	hash, present := files["zirbel.json"]
	described := manifestOf(assets[hash], present)
	looks := gameLooks{Hue: hueOf(id), Cover: coverOf(files)}
	if hue, ok := number(described, "cover", "hue"); ok && hue >= 0 && hue <= 360 {
		looks.Hue = int(math.Round(hue))
	}
	looks.Focus = coverFocus(described)
	if stage, _ := described["stage"].(string); stage == "alpha" || stage == "beta" || stage == "released" {
		looks.Stage = stage
	}
	looks.Back = backLines(described["back"])
	looks.MadeBy = makerOf(described["madeBy"])
	looks.Credits = credits(described["credits"])
	return looks
}

// coverOf is the name of the game's cover picture, or "" where it has none.
func coverOf(files map[string]string) string {
	for _, name := range covers {
		if _, ok := files[name]; ok {
			return name
		}
	}
	return ""
}

// coverPicture mirrors coverPicture: the bytes and type of the game's cover
// picture, or nil bytes where it has none.
func coverPicture(files map[string]string, assets map[string]string) ([]byte, string) {
	name := coverOf(files)
	if name == "" {
		return nil, ""
	}
	data, err := base64.StdEncoding.DecodeString(assets[files[name]])
	if err != nil || len(data) == 0 {
		return nil, ""
	}
	return data, gameFileType(name)
}

// hueOf mirrors hueOf: a hue from a game's id, the same on both hosts.
func hueOf(id string) int {
	hue := 0
	for _, char := range id {
		hue = (hue*31 + int(char)) % 360
	}
	return hue
}

// number is the finite number at the path in a zirbel.json, if it is one.
func number(described map[string]any, path ...string) (float64, bool) {
	var value any = described
	for _, key := range path {
		object, ok := value.(map[string]any)
		if !ok {
			return 0, false
		}
		value = object[key]
	}
	switch value := value.(type) {
	case json.Number:
		found, err := value.Float64()
		return found, err == nil && !math.IsInf(found, 0) && !math.IsNaN(found)
	case float64:
		return value, true
	}
	return 0, false
}

// coverFocus is cover.focus, [x, y] each from 0 to 1, or nil.
func coverFocus(described map[string]any) *[2]float64 {
	cover, _ := described["cover"].(map[string]any)
	list, ok := cover["focus"].([]any)
	if !ok || len(list) != 2 {
		return nil
	}
	var focus [2]float64
	for index, item := range list {
		value, ok := number(map[string]any{"v": item}, "v")
		if !ok || value < 0 || value > 1 {
			return nil
		}
		focus[index] = value
	}
	return &focus
}

// looksString mirrors text in looks.ts: a string of 1 to most UTF-16 units,
// trimmed as JavaScript trims.
func looksString(value any, most int) (string, bool) {
	text, ok := value.(string)
	if !ok {
		return "", false
	}
	text = contracts.Trim(text)
	length := len(utf16.Encode([]rune(text)))
	return text, length > 0 && length <= most
}

// backLines is back: 1 to 6 lines, each 1 to 300 characters, or nil.
func backLines(value any) []string {
	list, ok := value.([]any)
	if !ok || len(list) == 0 || len(list) > looksLines {
		return nil
	}
	lines := make([]string, 0, len(list))
	for _, item := range list {
		line, ok := looksString(item, looksLine)
		if !ok {
			return nil
		}
		lines = append(lines, line)
	}
	return lines
}

// credits is credits: 1 to 40 works, each right, or nil.
func credits(value any) []creditWork {
	list, ok := value.([]any)
	if !ok || len(list) == 0 || len(list) > looksCredits {
		return nil
	}
	works := make([]creditWork, 0, len(list))
	for _, item := range list {
		work, ok := creditOf(item)
		if !ok {
			return nil
		}
		works = append(works, work)
	}
	return works
}

// creditOf mirrors credit in looks.ts.
func creditOf(value any) (creditWork, bool) {
	object, ok := value.(map[string]any)
	if !ok {
		return creditWork{}, false
	}
	var found creditWork
	if found.Work, ok = looksString(object["work"], looksText); !ok {
		return creditWork{}, false
	}
	for key, field := range map[string]*string{"artist": &found.Artist, "slot": &found.Slot, "license": &found.License} {
		if given, present := object[key]; present {
			if *field, ok = looksString(given, looksText); !ok {
				return creditWork{}, false
			}
		}
	}
	if given, present := object["url"]; present {
		if found.URL, ok = looksLink(given); !ok {
			return creditWork{}, false
		}
	}
	return found, true
}

// makerOf mirrors maker in looks.ts: a name, or { name, url? }; nil where
// it isn't right.
func makerOf(value any) *maker {
	object, isObject := value.(map[string]any)
	if !isObject {
		if name, ok := looksString(value, looksText); ok {
			return &maker{Name: name}
		}
		return nil
	}
	var found maker
	var ok bool
	if found.Name, ok = looksString(object["name"], looksText); !ok {
		return nil
	}
	if given, present := object["url"]; present {
		if found.URL, ok = looksLink(given); !ok {
			return nil
		}
	}
	return &found
}

// looksLink mirrors link in looks.ts: an https url with a host.
func looksLink(value any) (string, bool) {
	url, ok := looksString(value, looksURL)
	rest := strings.TrimPrefix(url, "https://")
	first, _ := utf8.DecodeRuneInString(rest)
	if !ok || !strings.HasPrefix(url, "https://") || rest == "" || first == '/' ||
		contracts.Trim(string(first)) == "" {
		return "", false
	}
	return url, true
}
