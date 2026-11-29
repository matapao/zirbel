package main

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"
)

// What an earlier Zirbel kept with scenes goes aside at start, as
// packages/core/older-data.ts sets it aside; a bundle or a release made with
// scenes is refused, and a game folder's hidden paths are left out.

func writeData(t *testing.T, path, text string) {
	t.Helper()
	if err := os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(path, []byte(text), 0o600); err != nil { // #nosec G703 -- the test's own data folder
		t.Fatal(err)
	}
}

func TestOlderDataMadeWithScenesGoesAside(t *testing.T) {
	root := t.TempDir()
	store, err := NewProjects(root)
	if err != nil {
		t.Fatal(err)
	}
	game, err := store.CreateGame("Kept", &Game{HTML: "<p>kept</p>", MaxPlayers: 1}, ownerIdent)
	if err != nil {
		t.Fatal(err)
	}
	// The game's file as an earlier Zirbel wrote it: its notes with their references.
	stored, _ := os.ReadFile(filepath.Join(root, "projects", game.ID+".json")) // #nosec G304 -- the test's own data folder
	note := `{"id":"00000000-0000-4000-8000-0000000000d1","text":"Hi","date":"2026-01-01T10:00:00.000Z","branch":"main","references":[],"attachments":[]}`
	writeData(t, filepath.Join(root, "projects", game.ID+".json"), strings.Replace(string(stored), `"notes":[]`, `"notes":[`+note+`]`, 1))
	template := "00000000-0000-4000-8000-0000000000a1"
	writeData(t, filepath.Join(root, "projects", template+".json"), `{"version":2,"id":"`+template+`","title":"Old","template":"blank","notes":[],"attachments":[]}`)
	writeData(t, filepath.Join(root, "git", template+".git", "HEAD"), "ref: refs/heads/main\n")
	// A version-1 project with a scene, and another with its id already aside.
	scene := "00000000-0000-4000-8000-0000000000a2"
	v1 := `{"version":1,"id":"` + scene + `","title":"Scene","branches":{"main":"r1"},"revisions":[{"id":"r1","parent":null,` +
		`"label":"Initial scene","date":"2026-01-01T10:00:00.000Z","scene":{"id":"main","background":"#000000","objects":[]},"assets":[]}],` +
		`"notes":[],"attachments":[]}`
	writeData(t, filepath.Join(root, "projects", scene+".json"), v1)
	writeData(t, filepath.Join(root, "scene-projects", scene+".json"), "{}")
	writeData(t, filepath.Join(root, "projects", "broken.json"), "not json")
	release, _ := fakeReleaseJSON()
	writeData(t, filepath.Join(root, "releases", "r1.json"), string(release))
	withScene := bytes.Replace(release, []byte(`"title":"Test"`), []byte(`"title":"Test","template":"mosslight"`), 1)
	writeData(t, filepath.Join(root, "releases", "r2.json"), string(withScene))

	counts, err := store.SetAsideOlderData()
	if err != nil || counts != (olderCounts{2, 1}) {
		t.Fatalf("set aside %+v: %v", counts, err)
	}
	if exists(filepath.Join(root, "projects", template+".json")) || !exists(filepath.Join(root, "scene-projects", template+".json")) ||
		!exists(filepath.Join(root, "scene-projects", template+".git", "HEAD")) || exists(filepath.Join(root, "git", template+".git")) {
		t.Error("the template's project and repository did not go aside")
	}
	aside, _ := os.ReadDir(filepath.Join(root, "scene-projects"))
	renamed := slices.ContainsFunc(aside, func(entry os.DirEntry) bool {
		return strings.HasPrefix(entry.Name(), scene+".") && strings.HasSuffix(entry.Name(), ".json") && entry.Name() != scene+".json"
	})
	if exists(filepath.Join(root, "projects", scene+".json")) || !renamed {
		t.Errorf("the version-1 scene project did not go aside under a name of its own: %v", aside)
	}
	if !exists(filepath.Join(root, "projects", "broken.json")) {
		t.Error("a file that isn't JSON was moved")
	}
	if !exists(filepath.Join(root, "releases", "r1.json")) || exists(filepath.Join(root, "releases", "r2.json")) ||
		!exists(filepath.Join(root, "scene-releases", "r2.json")) {
		t.Error("the release made with scenes did not go aside alone")
	}
	project, err := store.Read(game.ID)
	if err != nil || len(project.Notes) != 1 || project.Notes[0].Text != "Hi" {
		t.Fatalf("the game with its note: %+v %v", project, err)
	}
	if again, _ := os.ReadFile(filepath.Join(root, "projects", game.ID+".json")); /* #nosec G304 -- the test's own data folder */ strings.Contains(string(again), "references") {
		t.Errorf("the references stayed: %s", again)
	}
	if counts, err := store.SetAsideOlderData(); err != nil || counts != (olderCounts{}) {
		t.Errorf("a second start set aside %+v: %v", counts, err)
	}

	lines := setAsideLines(root, olderCounts{2, 1})
	if strings.Join(lines, "\n") != "Zirbel set aside 2 projects made with scenes, which it no longer opens, in "+filepath.Join(root, "scene-projects")+".\n"+
		"Zirbel set aside 1 release made with scenes, which it no longer plays, in "+filepath.Join(root, "scene-releases")+"." {
		t.Errorf("the lines: %q", lines)
	}
	if lines := setAsideLines(root, olderCounts{1, 0}); len(lines) != 1 || !strings.HasPrefix(lines[0], "Zirbel set aside 1 project made") {
		t.Errorf("one project: %q", lines)
	}
	if lines := setAsideLines(root, olderCounts{}); len(lines) != 0 {
		t.Errorf("nothing set aside: %q", lines)
	}
}

func TestBundlesAndReleasesMadeWithScenesAreRefused(t *testing.T) {
	store, err := NewProjects(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	revision := `{"id":"r1","parent":null,"label":"Made","date":"2026-01-01T10:00:00.000Z","assets":[]`
	for _, project := range []string{
		`{"version":1,"id":"p1","title":"T","template":"tessellate","branches":{"main":"r1"},"revisions":[` + revision + `}],"notes":[],"attachments":[]}`,
		`{"version":1,"id":"p1","title":"T","branches":{"main":"r1"},"revisions":[` + revision + `,"scene":{}}],"notes":[],"attachments":[]}`,
	} {
		_, err := store.Import([]byte(`{"project":`+project+`,"assets":{}}`), ownerIdent)
		if status(err) != http.StatusUnprocessableEntity || err.Error() != "This project was made with scenes, which Zirbel no longer opens." {
			t.Errorf("a bundle with scenes: %v", err)
		}
	}
	for _, document := range []string{`[]`, `{"project":[]}`, `{"project":{"notes":"none"}}`} {
		if _, err := store.Import([]byte(document), ownerIdent); status(err) != http.StatusBadRequest {
			t.Errorf("%s: %v", document, err)
		}
	}
	release, _ := fakeReleaseJSON()
	for _, data := range [][]byte{
		bytes.Replace(release, []byte(`"sceneHash"`), []byte(`"scene":{},"sceneHash"`), 1),
		bytes.Replace(release, []byte(`"title":"Test"`), []byte(`"title":"Test","template":"mosslight"`), 1),
	} {
		_, err := ParseRelease(data)
		if status(err) != http.StatusUnprocessableEntity || err.Error() != "This release was made with scenes, which Zirbel no longer plays." {
			t.Errorf("a release with scenes: %v", err)
		}
	}
	if _, err := ParseRelease(bytes.Replace(release, []byte(`"game":`), []byte(`"other":`), 1)); status(err) != http.StatusBadRequest {
		t.Errorf("a release without its game: %v", err)
	}
}

func TestAGameFolderLeavesOutItsHiddenPaths(t *testing.T) {
	store, err := NewProjects(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	encode := func(text string) string { return base64.StdEncoding.EncodeToString([]byte(text)) }
	files := map[string]string{"index.html": encode("<canvas></canvas>"), "main.js": encode("1"), ".DS_Store": encode("x"),
		".git/config": encode("x"), "assets/.cache/a.js": encode("x"), "assets/.env": encode("x")}
	data, _ := json.Marshal(map[string]any{"title": "Hidden", "files": files})
	imported, err := store.ImportGameFolder(data, ownerIdent)
	if err != nil {
		t.Fatal(err)
	}
	if strings.Join(imported.Skipped, " ") != ".DS_Store .git/config assets/.cache/a.js assets/.env" {
		t.Errorf("skipped %v", imported.Skipped)
	}
	revision := mustHead(t, imported.Project)
	if revision.Game == nil || len(revision.Game.Files) != 1 || revision.Game.Files["main.js"] == "" {
		t.Errorf("the game: %+v", revision.Game)
	}
	answer, _ := jsJSON(imported)
	if !bytes.HasSuffix(answer, []byte(`,"skipped":[".DS_Store",".git/config","assets/.cache/a.js","assets/.env"]}`)) {
		t.Errorf("the answer: %s", answer)
	}
	// Without hidden paths the answer is the project alone; a path that isn't hidden must be a game path.
	data, _ = json.Marshal(map[string]any{"files": map[string]string{"index.html": encode("<p>")}})
	if plain, err := store.ImportGameFolder(data, ownerIdent); err != nil || len(plain.Skipped) != 0 {
		t.Errorf("a folder without hidden paths: %+v %v", plain, err)
	} else if answer, _ := jsJSON(plain); bytes.Contains(answer, []byte("skipped")) {
		t.Errorf("the answer named skipped paths: %s", answer)
	}
	for _, path := range []string{"bad file.exe", "a/b.unknown"} {
		data, _ = json.Marshal(map[string]any{"files": map[string]string{"index.html": encode("<p>"), path: encode("x")}})
		if _, err := store.ImportGameFolder(data, ownerIdent); status(err) != http.StatusBadRequest {
			t.Errorf("%s: %v", path, err)
		}
	}
	data, _ = json.Marshal(map[string]any{"files": map[string]string{".hidden/index.html": encode("<p>")}})
	if _, err := store.ImportGameFolder(data, ownerIdent); status(err) != http.StatusUnprocessableEntity {
		t.Errorf("a folder whose index.html is hidden: %v", err)
	}
}
