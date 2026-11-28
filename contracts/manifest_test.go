package contracts

import (
	"bytes"
	"errors"
	"io/fs"
	"os"
	"path/filepath"
	"testing"
)

// Zirbel's skalet.json, its manifest for the spaces kernel it runs and for a
// host that runs it as one of its apps, against that host's own schema in the
// submodule: valid as it is, with its two listeners, its harnesses and its
// spaces, and the schema refusing what it should, so the check is one.
func TestAppManifest(t *testing.T) {
	data, err := os.ReadFile(filepath.Join("..", "deps", "skalet", "schemas", "app.v0.schema.json"))
	if errors.Is(err, fs.ErrNotExist) {
		t.Skip("check out the submodules first: git submodule update --init")
	}
	if err != nil {
		t.Fatal(err)
	}
	// Its prepare keyword is trim, as this validator's own is.
	raw, err := Decode(bytes.ReplaceAll(data, []byte(`"x-skalet-prepare"`), []byte(`"x-zirbel-prepare"`)))
	if err != nil {
		t.Fatal(err)
	}
	schema, err := compile(raw, nil)
	if err != nil {
		t.Fatal(err)
	}
	text, err := os.ReadFile(filepath.Join("..", "skalet.json"))
	if err != nil {
		t.Fatal(err)
	}
	read := func() map[string]any {
		value, err := Decode(text)
		manifest, ok := value.(map[string]any)
		if err != nil || !ok {
			t.Fatalf("skalet.json is no JSON object: %v", err)
		}
		return manifest
	}
	if err := schema.validate(read(), nil); err != nil {
		t.Fatalf("skalet.json: %v", err)
	}
	manifest := read()
	listeners, _ := manifest["listeners"].(map[string]any)
	editor, _ := listeners["editor"].(map[string]any)
	player, _ := listeners["player"].(map[string]any)
	if editor["audience"] != "owner" || editor["health"] != "/api/health" || player["audience"] != "lan" || player["health"] != "/health" {
		t.Errorf("listeners: %v", listeners)
	}
	if spaces, _ := manifest["spaces"].(map[string]any); spaces == nil || manifest["harnesses"] == nil {
		t.Errorf("spaces %v, harnesses %v", manifest["spaces"], manifest["harnesses"])
	}
	for name, change := range map[string]func(map[string]any){
		"another key": func(m map[string]any) { m["wrapper"] = true },
		"a listener's audience": func(m map[string]any) {
			m["listeners"] = map[string]any{"player": map[string]any{"audience": "everyone"}}
		},
		"a harness":   func(m map[string]any) { m["harnesses"] = []any{"another"} },
		"no service":  func(m map[string]any) { m["run"] = map[string]any{"service": []any{}} },
		"no listener": func(m map[string]any) { m["listeners"] = map[string]any{} },
	} {
		broken := read()
		change(broken)
		if schema.validate(broken, nil) == nil {
			t.Errorf("the schema takes skalet.json with %s", name)
		}
	}
}
