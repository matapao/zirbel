package main

import (
	"encoding/base64"
	"encoding/json"
	"strings"
	"testing"
)

// A game's looks from its zirbel.json and its files, as builtLooks in
// packages/core/game-looks.ts gives them for the same files: each value kept
// only where it is right, lengths in UTF-16 units, the hue rounded as
// Math.round rounds it, and the hue of the game's id where it gives none.
func TestBuiltLooks(t *testing.T) {
	emoji := func(count int) string { return strings.Repeat("😀", count) }
	cases := []struct {
		id, manifest string
		paths        []string
		want         string
	}{
		{"fine", `{"cover":{"hue":204.5,"focus":[0.25,1]},"stage":"beta","back":[" Hop. ","Run."],"madeBy":"Ada",` +
			`"credits":[{"work":"Song","artist":"Bo","slot":"Music","license":"CC BY 4.0","url":"https://example.org/song"},{"work":"Font"}]}`,
			[]string{"zirbel.json", "cover.png", "cover.jpg"},
			`{"hue":205,"cover":"cover.png","focus":[0.25,1],"stage":"beta","back":["Hop.","Run."],"madeBy":{"name":"Ada"},` +
				`"credits":[{"work":"Song","artist":"Bo","slot":"Music","license":"CC BY 4.0","url":"https://example.org/song"},{"work":"Font"}]}`},
		{"wrong", `{"cover":{"hue":361,"focus":[0.5]},"stage":"gamma","back":[],"madeBy":"","credits":[{"work":"Song","url":"http://example.org"}]}`,
			[]string{"zirbel.json"}, `{"hue":317}`},
		{"long", `{"back":["1","2","3","4","5","6","7"],"madeBy":"` + emoji(60) + `","credits":[{"work":"` + strings.Repeat("x", 121) + `"}]}`,
			[]string{"zirbel.json", "cover.webp"}, `{"hue":132,"cover":"cover.webp","madeBy":{"name":"` + emoji(60) + `"}}`},
		{"units", `{"madeBy":"` + emoji(61) + `","back":["` + strings.Repeat("x", 300) + `"],"cover":{"hue":"200","focus":[0,"1"]}}`,
			[]string{"zirbel.json"}, `{"hue":263,"back":["` + strings.Repeat("x", 300) + `"]}`},
		{"urls", `{"credits":[{"work":"A","url":"https:///x"}],"stage":"released","cover":{"hue":359.5,"focus":[-0.1,0.5]}}`,
			[]string{"zirbel.json"}, `{"hue":360,"stage":"released"}`},
		{"urls2", `{"credits":[{"work":"A","url":"https:// x"}],"cover":{"hue":0}}`, []string{"zirbel.json"}, `{"hue":0}`},
		{"urls3", `{"credits":[{"work":" A ","artist":"","url":" https://a.b "}]}`, []string{"zirbel.json"}, `{"hue":175}`},
		{"broken", `{`, []string{"zirbel.json"}, `{"hue":221}`},
		{"none", ``, []string{"index.html"}, `{"hue":312}`},
		{"array", `[]`, []string{"zirbel.json"}, `{"hue":153}`},
		{"maker", `{"madeBy":{"name":" Ada ","url":"https://ada.example/me","extra":1}}`, []string{"zirbel.json"},
			`{"hue":108,"madeBy":{"name":"Ada","url":"https://ada.example/me"}}`},
		{"maker2", `{"madeBy":{"name":"Ada","url":"http://ada.example"}}`, []string{"zirbel.json"}, `{"hue":158}`},
		{"maker3", `{"madeBy":{"url":"https://ada.example"}}`, []string{"zirbel.json"}, `{"hue":159}`},
		{"maker4", `{"madeBy":{"name":"Ada","url":null}}`, []string{"zirbel.json"}, `{"hue":160}`},
		{"maker5", `{"madeBy":{"name":"Ada"}}`, []string{"zirbel.json"}, `{"hue":161,"madeBy":{"name":"Ada"}}`},
		{"maker6", `{"madeBy":["Ada"]}`, []string{"zirbel.json"}, `{"hue":162}`},
	}
	for _, game := range cases {
		files := map[string]string{}
		for _, path := range game.paths {
			files[path] = "x"
		}
		assets := map[string]string{"x": base64.StdEncoding.EncodeToString([]byte("x"))}
		if game.manifest != "" {
			files["zirbel.json"] = "m"
			assets["m"] = base64.StdEncoding.EncodeToString([]byte(game.manifest))
		}
		got, err := json.Marshal(builtLooks(game.id, files, assets))
		if err != nil || string(got) != game.want {
			t.Errorf("%s: %s, not %s (%v)", game.id, got, game.want, err)
		}
	}
}
