package main

import (
	"encoding/json"
	"net/http"
	"strconv"
	"time"
	"unicode/utf8"

	"zirbel/contracts"
)

// The project model mirrors packages/sdk/contracts.ts, with fields in schema
// order. Files written here are read by the Node editor and the other way round.
//
// A revision's id is its commit's hash (AGENTS.md: The git store). A project lists its
// history with only the branch heads in full: a revision without its content
// has nil Assets, and JSON leaves its game and assets out.
type Revision struct {
	ID           string
	Parent       *string
	RestoredFrom string
	Label        string
	Date         string
	Author       string
	Game         *Game
	Assets       []Asset
}

// revisionJSON is a revision in the key order the Node host writes it.
type revisionJSON struct {
	ID           string   `json:"id"`
	Parent       *string  `json:"parent"`
	RestoredFrom string   `json:"restoredFrom,omitempty"`
	Label        string   `json:"label"`
	Date         string   `json:"date"`
	Author       string   `json:"author,omitempty"`
	Game         *Game    `json:"game,omitempty"`
	Assets       *[]Asset `json:"assets,omitempty"`
}

func (r Revision) MarshalJSON() ([]byte, error) {
	out := revisionJSON{r.ID, r.Parent, r.RestoredFrom, r.Label, r.Date, r.Author, r.Game, nil}
	if r.Assets != nil {
		out.Assets = &r.Assets
	}
	return jsJSON(out)
}

func (r *Revision) UnmarshalJSON(data []byte) error {
	var in revisionJSON
	if err := json.Unmarshal(data, &in); err != nil {
		return err
	}
	*r = Revision{in.ID, in.Parent, in.RestoredFrom, in.Label, in.Date, in.Author, in.Game, nil}
	if in.Assets != nil {
		r.Assets = *in.Assets
		if r.Assets == nil {
			r.Assets = []Asset{}
		}
	}
	return nil
}

// content is what a revision holds.
func (r *Revision) content() Content { return Content{r.Game, r.Assets} }

type Attachment struct {
	ID         string `json:"id"`
	Name       string `json:"name"`
	Intent     string `json:"intent"`
	Media      string `json:"media"`
	Transcript string `json:"transcript"`
	Original   string `json:"original,omitempty"`
}
type Note struct {
	ID           string          `json:"id"`
	Text         string          `json:"text"`
	Date         string          `json:"date"`
	Branch       string          `json:"branch"`
	Attachments  []string        `json:"attachments"`
	Role         string          `json:"role,omitempty"`
	Usage        json.RawMessage `json:"usage,omitempty"`
	DesignPrompt string          `json:"designPrompt,omitempty"`
}
type Project struct {
	Version     int               `json:"version"`
	ID          string            `json:"id"`
	Title       string            `json:"title"`
	Branches    map[string]string `json:"branches"`
	Revisions   []Revision        `json:"revisions"`
	Notes       []Note            `json:"notes"`
	Attachments []Attachment      `json:"attachments"`
	Upstream    string            `json:"upstream,omitempty"`
	Imported    bool              `json:"imported,omitempty"`
	Source      *gitSource        `json:"source,omitempty"`
}

// gitSource is where a game imported from a git URL came from, which Update from source fetches again.
type gitSource struct {
	URL string `json:"url"`
	Ref string `json:"ref,omitempty"`
}
type Operation struct {
	Op    string `json:"op"`
	Game  *Game  `json:"game,omitempty"`
	ID    string `json:"id,omitempty"`
	Asset *Asset `json:"asset,omitempty"`
}
type Proposal struct {
	BaseRevision string      `json:"baseRevision"`
	Branch       string      `json:"branch"`
	Label        string      `json:"label"`
	Operations   []Operation `json:"operations"`
	ID           string      `json:"id"`
	ProjectID    string      `json:"projectId"`
	Date         string      `json:"date"`
}

// Results in the key order the Node editor writes them; MCP clients receive
// them as JSON text, so the order is part of the response.
type proposalResult struct {
	Proposal *Proposal `json:"proposal"`
	Preview  *Content  `json:"preview"`
}
type commitResult struct {
	Revision *Revision `json:"revision"`
	Branch   string    `json:"branch"`
}

func now() string { return time.Now().UTC().Format("2006-01-02T15:04:05.000Z") }

// trimmed applies Zod's .trim().min(1).max(n) to a field that Zod transforms.
// Zod trims like JavaScript and counts code points.
func trimmed(field, value string, max int) (string, error) {
	value = contracts.Trim(value)
	// A string has at most as many code points as bytes, so count only when the bytes exceed the limit.
	if value == "" || (len(value) > max && utf8.RuneCountInString(value) > max) {
		return "", fail(http.StatusBadRequest, field+" · Expected 1 to "+strconv.Itoa(max)+" characters")
	}
	return value, nil
}

// normalizeSource keeps the source URL as Zod's url check leaves it.
func normalizeSource(asset *Asset) {
	if source, ok := contracts.ParseURL(asset.Source); ok {
		asset.Source = source.Value
	}
}

func normalizeGame(game *Game) error {
	if game == nil {
		return nil
	}
	html, err := trimmed("game.html", game.HTML, 400_000)
	if err != nil {
		return err
	}
	game.HTML = html
	// gameDocument's refinement on a built game's files; the schema checks each path.
	if _, entry := game.Files["index.html"]; entry || len(game.Files) > maxGameFiles {
		return fail(http.StatusBadRequest, "game.files · Provide up to 1000 files besides index.html.")
	}
	if game.MaxPlayers == 0 {
		game.MaxPlayers = 1
	}
	if err := withinPlayers(game); err != nil {
		return err
	}
	return ownAdapter(game)
}

// normalizeProject applies what project.parse does beyond the JSON Schema.
func normalizeProject(p *Project) error {
	title, err := trimmed("title", p.Title, 80)
	if err != nil {
		return err
	}
	p.Title = title
	p.Notes = normalizeNotes(p.Notes)
	if p.Attachments == nil {
		p.Attachments = []Attachment{}
	}
	for i := range p.Revisions {
		revision := &p.Revisions[i]
		if revision.Assets == nil {
			revision.Assets = []Asset{}
		}
		for j := range revision.Assets {
			normalizeSource(&revision.Assets[j])
		}
		if err := normalizeGame(revision.Game); err != nil {
			return err
		}
	}
	return nil
}

// normalizeNotes applies what note.parse does beyond the JSON Schema.
func normalizeNotes(notes []Note) []Note {
	if notes == nil {
		return []Note{}
	}
	for i := range notes {
		note := &notes[i]
		if note.Attachments == nil {
			note.Attachments = []string{}
		}
	}
	return notes
}
