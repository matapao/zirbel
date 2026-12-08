package main

import (
	"encoding/json"
	"fmt"
	"reflect"
	"strings"
	"testing"
	"time"
)

// A screen's game's layouts, theme and pictures for its phones, the input
// state a phone that draws one sends, and how phones join, mirroring
// test/pad-controls.test.ts.

const (
	padJump = `{"right":[{"type":"button","id":"a","label":"Jump","size":"l"}]}`
	padFly  = `{"right":[{"type":"slider","id":"fly","axis":"y","knob":"plane"}],"title":"Fly!"}`
)

type padControlsCase struct {
	t      *testing.T
	pads   *Pads
	now    *time.Time
	tv     *fakePadLink
	screen *padScreen
	links  []*fakePadLink
	phones []*padController
}

func newPadControlsCase(t *testing.T, count int) *padControlsCase {
	now, clock := padClock()
	pads := NewPads(clock)
	tv := &fakePadLink{}
	screen := opened(t, pads.OpenScreen(tv, "lan", false, ""))
	c := &padControlsCase{t: t, pads: pads, now: now, tv: tv, screen: screen}
	for range count {
		link := &fakePadLink{}
		c.links = append(c.links, link)
		c.phones = append(c.phones, opened(t, pads.OpenPad(link, "lan", "192.168.1.20", screen.code, nil, "", "")))
	}
	return c
}

// ask sends a screen's message as its socket reads it.
func (c *padControlsCase) ask(message string) {
	c.t.Helper()
	control, ok := padControlOf([]byte(message))
	if !ok {
		c.t.Fatalf("not a control: %s", message)
	}
	c.pads.ScreenControls(c.screen, c.tv, control)
}

func padKinds(link *fakePadLink, from int) []string {
	kinds := []string{}
	for _, text := range link.texts[from:] {
		kinds = append(kinds, fmt.Sprint(text["type"]))
	}
	return kinds
}

func padJSON(t *testing.T, text string) map[string]any {
	t.Helper()
	var value map[string]any
	if err := json.Unmarshal([]byte(text), &value); err != nil {
		t.Fatal(err)
	}
	return value
}

func TestALayoutGoesToEveryPhoneOrOnePlacesAndAPhoneHearsItAsItComesAndMoves(t *testing.T) {
	c := newPadControlsCase(t, 2)
	first, second := c.links[0], c.links[1]
	c.ask(`{"type":"theme","theme":{"accent":"#ff7a1a","ink":"rgb(24, 48, 89)"},"texts":{"ended":"Ferdig"}}`)
	c.ask(`{"type":"asset","key":"plane","url":"data:image/svg+xml,%3Csvg%3E%3C/svg%3E"}`)
	c.ask(`{"type":"layout","layout":` + padJump + `}`)
	for _, phone := range c.links {
		if kinds := padKinds(phone, len(phone.texts)-3); !reflect.DeepEqual(kinds, []string{"theme", "asset", "layout"}) {
			t.Fatalf("heard %v", kinds)
		}
	}
	jump, fly := padJSON(t, padJump), padJSON(t, padFly)
	if !reflect.DeepEqual(first.last("layout")["layout"], jump) {
		t.Fatalf("layout %v", first.last("layout"))
	}
	c.ask(`{"type":"layout","layout":` + padFly + `,"place":1}`)
	if !reflect.DeepEqual(second.last("layout")["layout"], fly) || !reflect.DeepEqual(first.last("layout")["layout"], jump) {
		t.Fatal("P2's own layout")
	}

	// A phone that comes hears the theme, the pictures and its place's layout.
	third := &fakePadLink{}
	c.pads.OpenPad(third, "lan", "192.168.1.21", c.screen.code, nil, "", "")
	if kinds := padKinds(third, 0); !reflect.DeepEqual(kinds, []string{"pad", "theme", "asset", "layout"}) ||
		third.last("pad")["slot"] != 2.0 || !reflect.DeepEqual(third.last("layout")["layout"], jump) {
		t.Fatalf("a phone that comes heard %v", third.texts)
	}
	at := len(third.texts)
	c.pads.ScreenMessage(c.screen, c.tv, padsScreenMessage{Type: "move", From: 1, To: 2})
	if !reflect.DeepEqual(second.last("layout")["layout"], jump) || !reflect.DeepEqual(third.last("layout")["layout"], fly) ||
		!reflect.DeepEqual(padKinds(third, at), []string{"pad", "layout"}) {
		t.Fatal("phones that move hear their new places' layouts")
	}
	c.pads.ScreenMessage(c.screen, c.tv, padsScreenMessage{Type: "clear"})
	for _, phone := range []*fakePadLink{first, second, third} {
		if phone.texts[len(phone.texts)-1]["type"] != "clear" {
			t.Fatal("clear")
		}
	}
	cleared, said := len(third.texts), len(second.texts)
	c.pads.PadMessage(c.phones[1], 4)
	if len(third.texts) != cleared || !reflect.DeepEqual(padKinds(second, said), []string{"pad"}) {
		t.Fatal("no layout either side")
	}
	heard := len(first.texts)
	c.pads.ScreenMessage(c.screen, c.tv, padsScreenMessage{Type: "clear"})
	if len(first.texts) != heard {
		t.Fatal("nothing to clear says nothing")
	}

	// A screen another page resumes has none of the old page's.
	c.ask(`{"type":"layout","layout":` + padFly + `,"place":0}`)
	c.pads.ScreenGone(c.screen, c.tv, 1001)
	c.pads.OpenScreen(&fakePadLink{}, "lan", false, c.screen.resume)
	if first.texts[len(first.texts)-1]["type"] != "clear" {
		t.Fatal("a resumed screen")
	}
}

func TestALayoutThemeOrPicturePastItsLimitsIsRefusedWhole(t *testing.T) {
	c := newPadControlsCase(t, 1)
	phone := c.links[0]
	c.ask(`{"type":"layout","layout":` + padJump + `}`)
	before := len(phone.texts)
	refused := func(what string) {
		t.Helper()
		if last := c.tv.texts[len(c.tv.texts)-1]; last["type"] != "refused" || last["what"] != what {
			t.Fatalf("not refused: %v", last)
		}
	}
	// Measured in bytes, as sent: fewer characters than the limit, more bytes.
	zone := func(length int) string {
		controls := []string{}
		for i := range length {
			controls = append(controls, fmt.Sprintf(`{"type":"button","id":"b%d","label":%q,"size":"l"}`, i, strings.Repeat("é", 100)))
		}
		return "[" + strings.Join(controls, ",") + "]"
	}
	long := `{"left":` + zone(16) + `,"center":` + zone(16) + `,"right":` + zone(8) + `}`
	if len([]rune(long)) >= padLayoutBytes || len(long) <= padLayoutBytes {
		t.Fatal("the long layout")
	}
	c.ask(`{"type":"layout","layout":` + long + `}`)
	refused("layout")
	c.ask(`{"type":"theme","theme":{"background":"linear-gradient(red, blue)"}}`)
	refused("theme")
	picture := func(key string, size int) string {
		return `{"type":"asset","key":"` + key + `","url":"data:image/png;base64,` + strings.Repeat("A", size) + `"}`
	}
	c.ask(picture("one", 60_000))
	c.ask(picture("two", 60_000))
	c.ask(picture("three", 20_000))
	refused("asset")
	c.ask(picture("two", 30_000))
	c.ask(picture("three", 20_000))
	assets, refusals := 0, func() int {
		count := 0
		for _, kind := range padKinds(c.tv, 0) {
			if kind == "refused" {
				count++
			}
		}
		return count
	}
	for _, kind := range padKinds(phone, 0) {
		if kind == "asset" {
			assets++
		}
	}
	if assets != 4 {
		t.Fatalf("%d pictures", assets)
	}
	count := refusals()
	for i := range 29 {
		c.ask(picture(fmt.Sprint("small", i), 10))
	}
	if refusals() != count {
		t.Fatal("the 32nd")
	}
	c.ask(picture("small", 10))
	if refusals() != count+1 {
		t.Fatal("the 33rd")
	}
	for _, kind := range padKinds(phone, before) {
		if kind == "layout" {
			t.Fatal("a refused layout went")
		}
	}
	// The contract: colours are CSS colours, pictures data:image/ URLs, and a theme's names are words.
	for _, message := range []string{
		`{"type":"theme","theme":{"accent":"url(https://example.com/x)"}}`,
		`{"type":"theme","theme":{"font":"'Fredoka', sans-serif"}}`,
		`{"type":"theme","texts":{"not-a-name":"x"}}`,
		`{"type":"asset","key":"plane","url":"https://example.com/plane.png"}`,
		`{"type":"asset","key":"plane","url":"/game/room/key/plane.png"}`,
		`{"type":"asset","key":"a/b","url":"data:image/png;base64,AA"}`,
		`{"type":"layout","layout":{"top":[{"type":"lever","id":"x"}]}}`,
		`{"type":"layout","layout":{"image":"https://example.com/x.png"}}`,
		`{"type":"layout","layout":{"title":"x","style":"color: red"}}`,
		`{"type":"layout","layout":` + padJump + `,"place":8}`,
	} {
		if control, ok := padControlOf([]byte(message)); !ok || !control.refused {
			t.Errorf("not refused: %s", message)
		}
	}
	if _, ok := padControlOf([]byte(`{"type":"rumble","place":0}`)); ok {
		t.Fatal("not a control")
	}
}

func TestAPhonesInputGoesToItsScreenAndItsPlaceLetsGoAsItGoesOrMoves(t *testing.T) {
	c := newPadControlsCase(t, 2)
	first, second := c.phones[0], c.phones[1]
	last := func() map[string]any { return c.tv.texts[len(c.tv.texts)-1] }
	input := func(place float64, state map[string]any) map[string]any {
		return map[string]any{"type": "input", "place": place, "s": state}
	}
	c.pads.PadInput(first, map[string]float64{"fly": 0.25, "ls.x": -1})
	if !reflect.DeepEqual(last(), input(0, map[string]any{"fly": 0.25, "ls.x": -1.0})) {
		t.Fatalf("input %v", last())
	}
	c.pads.PadInput(second, map[string]float64{})
	if !reflect.DeepEqual(last(), input(1, map[string]any{})) {
		t.Fatalf("input %v", last())
	}
	// It moves: its old place holds nothing.
	c.pads.PadInput(first, map[string]float64{"fly": 0.5})
	c.pads.PadMessage(first, 5)
	if moved := c.tv.texts[len(c.tv.texts)-2]; !reflect.DeepEqual(moved, input(0, map[string]any{})) || last()["type"] != "pads" {
		t.Fatalf("moved %v", c.tv.texts[len(c.tv.texts)-2:])
	}
	// It goes: its place holds nothing, before the screen's list.
	c.pads.PadInput(first, map[string]float64{"fly": 0.75})
	c.pads.PadGone(first)
	if gone := c.tv.texts[len(c.tv.texts)-2]; !reflect.DeepEqual(gone, input(5, map[string]any{})) || last()["type"] != "pads" {
		t.Fatalf("gone %v", c.tv.texts[len(c.tv.texts)-2:])
	}
	// One that held nothing says nothing as it goes.
	said := len(c.tv.texts)
	c.pads.PadGone(second)
	if !reflect.DeepEqual(padKinds(c.tv, said), []string{"pads"}) {
		t.Fatal("one that held nothing")
	}
	// Its "a" going down takes a place the screen claims, as a frame's A does.
	link := &fakePadLink{}
	third := opened(t, c.pads.OpenPad(link, "lan", "192.168.1.22", c.screen.code, nil, "", ""))
	place := 6
	c.pads.ScreenMessage(c.screen, c.tv, padsScreenMessage{Type: "claim", Place: &place})
	c.pads.PadInput(third, map[string]float64{"a": 1})
	if link.last("pad")["slot"] != 6.0 {
		t.Fatalf("claimed %v", link.last("pad"))
	}
}

func TestAPhoneJoinsByItsLinksTokenAndTheCodeLastsTenMinutes(t *testing.T) {
	c := newPadControlsCase(t, 0)
	screen := c.screen
	byToken := &fakePadLink{}
	opened(t, c.pads.OpenPad(byToken, "lan", "192.168.1.40", "", nil, "", screen.token))
	if byToken.last("pad")["token"] != screen.token || len(screen.token) < 32 {
		t.Fatal("the token")
	}
	if c.pads.OpenPad(&fakePadLink{}, "local", "127.0.0.1", "", nil, "", screen.token) != nil {
		t.Fatal("its listener's")
	}
	code := screen.code
	*c.now = c.now.Add(padCodeTime - time.Second)
	c.pads.Sweep()
	if screen.code != code {
		t.Fatal("too soon")
	}
	*c.now = c.now.Add(time.Second)
	c.pads.Sweep()
	if screen.code == code {
		t.Fatal("the same code")
	}
	want := map[string]any{"type": "screen", "id": screen.id, "code": screen.code, "token": screen.token,
		"resume": screen.resume, "box": false, "tv": false}
	if last := c.tv.texts[len(c.tv.texts)-1]; !reflect.DeepEqual(last, want) {
		t.Fatalf("heard %v", last)
	}
	stale := &fakePadLink{}
	if c.pads.OpenPad(stale, "lan", "192.168.1.40", code, nil, "", "") != nil || stale.closed != padsUnknown {
		t.Fatal("the old code")
	}
	opened(t, c.pads.OpenPad(&fakePadLink{}, "lan", "192.168.1.40", screen.code, nil, "", ""))
	opened(t, c.pads.OpenPad(&fakePadLink{}, "lan", "192.168.1.40", code, nil, "", screen.token))
}

func TestWrongCodesCountPerClientAndTypedCodesStopAfterAHundredFromEveryone(t *testing.T) {
	c := newPadControlsCase(t, 0)
	screen := c.screen
	wrong := "ZZZZ"
	if screen.code == wrong {
		wrong = "YYYY"
	}
	tries := func(address, input, token string) int {
		link := &fakePadLink{}
		c.pads.OpenPad(link, "lan", address, input, nil, "", token)
		return link.closed
	}
	for i := range 10 {
		if tries(fmt.Sprintf("2001:db8:1:2::%x", i+1), wrong, "") != padsUnknown {
			t.Fatal("a wrong code")
		}
	}
	if tries("2001:db8:1:2:ffff::9", screen.code, "") != padsTries ||
		tries("2001:0db8:0001:0002:0:0:0:abc%eth0", screen.code, "") != padsTries {
		t.Fatal("the same /64")
	}
	if tries("2001:db8:1:3::1", screen.code, "") != 0 {
		t.Fatal("another /64")
	}
	// A wrong token counts against its client, and not against everyone's typed codes.
	for range 10 {
		if tries("10.0.0.1", "", strings.Repeat("x", 32)) != padsUnknown {
			t.Fatal("a wrong token")
		}
	}
	if tries("10.0.0.1", "", screen.token) != padsTries {
		t.Fatal("too many wrong tokens")
	}
	*c.now = c.now.Add(time.Minute)
	for i := range padsAllWrong - 10 {
		if tries(fmt.Sprintf("10.1.%d.%d", i/9, i%9), wrong, "") != padsUnknown {
			t.Fatal("a wrong code")
		}
	}
	if tries("10.2.0.1", screen.code, "") != padsTries {
		t.Fatal("a hundred wrong codes from everyone")
	}
	if tries("10.2.0.1", "", screen.token) != 0 || tries("127.0.0.1", screen.code, "") != 0 {
		t.Fatal("the token and the host itself still join")
	}
	*c.now = c.now.Add(time.Hour)
	if tries("10.2.0.2", screen.code, "") != 0 {
		t.Fatal("the next hour")
	}
}
