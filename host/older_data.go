package main

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
)

// What an earlier Zirbel kept that this one reads otherwise, mirroring
// packages/core/older-data.ts. Projects and releases made with scenes, which no
// host opens or plays any longer, go aside at the editor's start
// (scene-projects/, scene-releases/), and a bundle or a release made with them
// is refused; the notes of the other projects lose the key their scene
// references were kept in.

// jsonObject is a JSON object's members, or nil when the value is not an object.
func jsonObject(data json.RawMessage) map[string]json.RawMessage {
	var object map[string]json.RawMessage
	if json.Unmarshal(data, &object) != nil {
		return nil
	}
	return object
}

// jsonArray is a JSON array's items, or nil when the value is not an array.
func jsonArray(data json.RawMessage) []json.RawMessage {
	var items []json.RawMessage
	if json.Unmarshal(data, &items) != nil {
		return nil
	}
	return items
}

// madeWithScenes is whether a project (a file's or a bundle's) was made with
// scenes: a template's, or a version-1 one with a scene.
func madeWithScenes(project map[string]json.RawMessage) bool {
	if project == nil {
		return false
	}
	if _, ok := project["template"]; ok {
		return true
	}
	for _, revision := range jsonArray(project["revisions"]) {
		if _, ok := jsonObject(revision)["scene"]; ok {
			return true
		}
	}
	return false
}

// releaseWithScenes is whether a release was made with scenes: its scene, or
// its manifest's template.
func releaseWithScenes(data []byte) bool {
	release := jsonObject(data)
	if release == nil {
		return false
	}
	if _, ok := release["scene"]; ok {
		return true
	}
	_, ok := jsonObject(release["manifest"])["template"]
	return ok
}

// withoutReferences is the project without its notes' references, and whether
// it had any to drop.
func withoutReferences(project map[string]json.RawMessage) (map[string]json.RawMessage, bool, error) {
	notes := jsonArray(project["notes"])
	changed := false
	for i, note := range notes {
		object := jsonObject(note)
		if _, ok := object["references"]; !ok {
			continue
		}
		delete(object, "references")
		data, err := jsJSON(object)
		if err != nil {
			return nil, false, err
		}
		notes[i], changed = data, true
	}
	if !changed {
		return project, false, nil
	}
	data, err := jsJSON(notes)
	if err != nil {
		return nil, false, err
	}
	project["notes"] = data
	return project, true, nil
}

// currentBundle is a bundle as this Zirbel reads it: refused when made with
// scenes, its notes without their references.
func currentBundle(data []byte) ([]byte, error) {
	bundle := jsonObject(data)
	if bundle == nil {
		return data, nil
	}
	project := jsonObject(bundle["project"])
	if madeWithScenes(project) {
		return nil, fail(http.StatusUnprocessableEntity, "This project was made with scenes, which Zirbel no longer opens.")
	}
	if project == nil {
		return data, nil
	}
	project, changed, err := withoutReferences(project)
	if err != nil || !changed {
		return data, err
	}
	if bundle["project"], err = jsJSON(project); err != nil {
		return nil, err
	}
	return jsJSON(bundle)
}

// jsonFiles are the names of a folder's .json files, none when it is missing.
func jsonFiles(directory string) ([]string, error) {
	entries, err := os.ReadDir(directory)
	if os.IsNotExist(err) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	names := []string{}
	for _, entry := range entries {
		if strings.HasSuffix(entry.Name(), ".json") {
			names = append(names, entry.Name())
		}
	}
	return names, nil
}

// readObject is a JSON file's object, or nil when it can't be read as one.
func readObject(path string) map[string]json.RawMessage {
	data, err := os.ReadFile(path) // #nosec G304 -- a file the data directory lists
	if err != nil {
		return nil
	}
	return jsonObject(data)
}

// moveInto moves a file, and the repository beside it when there is one, into
// a folder, under a name not taken there.
func moveInto(directory, file, id, repository string) error {
	if err := os.MkdirAll(directory, 0o700); err != nil {
		return err
	}
	name := id
	if exists(filepath.Join(directory, id+".json")) {
		name = id + "." + newID()
	}
	if err := os.Rename(file, filepath.Join(directory, name+".json")); err != nil {
		return err
	}
	if repository != "" && exists(repository) {
		return os.Rename(repository, filepath.Join(directory, name+".git"))
	}
	return nil
}

// olderCounts is how many projects and releases the start set aside.
type olderCounts struct{ projects, releases int }

// SetAsideOlderData sets aside the projects and releases made with scenes, and
// drops the other projects' note references. A file that isn't a JSON object
// is left to the store, which says so.
func (s *Projects) SetAsideOlderData() (olderCounts, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	counts := olderCounts{}
	files, err := jsonFiles(filepath.Join(s.root, "projects"))
	if err != nil {
		return counts, err
	}
	for _, file := range files {
		path := filepath.Join(s.root, "projects", file)
		project := readObject(path)
		if project == nil {
			continue
		}
		id := strings.TrimSuffix(file, ".json")
		if madeWithScenes(project) {
			if err := moveInto(filepath.Join(s.root, "scene-projects"), path, id, filepath.Join(s.root, "git", id+".git")); err != nil {
				return counts, err
			}
			counts.projects++
			continue
		}
		current, changed, err := withoutReferences(project)
		if err != nil {
			return counts, err
		}
		if !changed {
			continue
		}
		data, err := jsJSON(current)
		if err != nil {
			return counts, err
		}
		if err := atomicWrite(path, data); err != nil {
			return counts, err
		}
	}
	if files, err = jsonFiles(filepath.Join(s.root, "releases")); err != nil {
		return counts, err
	}
	for _, file := range files {
		path := filepath.Join(s.root, "releases", file)
		data, err := os.ReadFile(path) // #nosec G304 -- a file the data directory lists
		if err != nil || !releaseWithScenes(data) {
			continue
		}
		if err := moveInto(filepath.Join(s.root, "scene-releases"), path, strings.TrimSuffix(file, ".json"), ""); err != nil {
			return counts, err
		}
		counts.releases++
	}
	return counts, nil
}

// setAsideLines are the lines the editor prints at start for what it set aside.
func setAsideLines(root string, counts olderCounts) []string {
	line := func(count int, kind, verb, folder string) string {
		if count != 1 {
			kind += "s"
		}
		return "Zirbel set aside " + strconv.Itoa(count) + " " + kind + " made with scenes, which it no longer " + verb +
			", in " + filepath.Join(root, folder) + "."
	}
	lines := []string{}
	if counts.projects > 0 {
		lines = append(lines, line(counts.projects, "project", "opens", "scene-projects"))
	}
	if counts.releases > 0 {
		lines = append(lines, line(counts.releases, "release", "plays", "scene-releases"))
	}
	return lines
}
