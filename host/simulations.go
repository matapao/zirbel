package main

import (
	"bytes"
	"encoding/json"
	"math"
	"unicode/utf16"

	"zirbel/contracts"
)

// simulation mirrors the Simulation type in packages/core/room.ts.
// Rooms call it with the room lock held.
type simulation interface {
	add(seat string)
	remove(seat string)
	suspend(seat string)
	apply(seat string, action json.RawMessage) string // a rejection message, or ""
	tick(dt float64) bool
	snapshot() any
}

// newSimulation is what a room runs for its release: shared-state-v1, each
// player's compact JSON state relayed to every seat, or none.
func newSimulation(release *Release) simulation {
	if release.Manifest.Simulation == nil || *release.Manifest.Simulation != "shared-state-v1" {
		return nil
	}
	return &sharedState{states: map[string]json.RawMessage{}}
}

// utf16Length counts like a JavaScript string's length.
func utf16Length(text string) int {
	n := 0
	for _, r := range text {
		n += utf16.RuneLen(r)
	}
	return n
}

// boundedJSON mirrors boundedJson in packages/sdk/bounded.ts.
func boundedJSON(value any, depth int, remaining *int) bool {
	if depth > 8 {
		return false
	}
	*remaining--
	if *remaining < 0 {
		return false
	}
	switch v := value.(type) {
	case string:
		return utf16Length(v) <= 2048
	case nil, bool:
		return true
	case json.Number:
		f, err := v.Float64()
		return err == nil && !math.IsInf(f, 0) && !math.IsNaN(f)
	case []any:
		if len(v) > *remaining {
			return false
		}
		for _, item := range v {
			if !boundedJSON(item, depth+1, remaining) {
				return false
			}
		}
		return true
	case map[string]any:
		for key, item := range v {
			if utf16Length(key) > 128 || !boundedJSON(item, depth+1, remaining) {
				return false
			}
		}
		return true
	}
	return false
}

// compactState checks a shared-state value and returns its compact JSON, which
// keeps the sender's key order like the Node host does.
func compactState(raw json.RawMessage) (json.RawMessage, bool) {
	value, err := contracts.Decode(raw)
	remaining := 256
	if err != nil || !boundedJSON(value, 0, &remaining) {
		return nil, false
	}
	var out bytes.Buffer
	if json.Compact(&out, raw) != nil || utf16Length(out.String()) > 4096 {
		return nil, false
	}
	return out.Bytes(), true
}

type sharedState struct {
	order   []string
	states  map[string]json.RawMessage
	changed bool
}

func (s *sharedState) add(string)     {}
func (s *sharedState) suspend(string) {}
func (s *sharedState) remove(seat string) {
	if _, ok := s.states[seat]; !ok {
		return
	}
	delete(s.states, seat)
	for i, id := range s.order {
		if id == seat {
			s.order = append(s.order[:i], s.order[i+1:]...)
			break
		}
	}
}
func (s *sharedState) apply(seat string, action json.RawMessage) string {
	state, ok := compactState(action)
	if !ok {
		return "Send a compact JSON state."
	}
	if _, exists := s.states[seat]; !exists {
		s.order = append(s.order, seat)
	}
	s.states[seat] = state
	s.changed = true
	return ""
}
func (s *sharedState) tick(float64) bool {
	changed := s.changed
	s.changed = false
	return changed
}
func (s *sharedState) snapshot() any { return orderedObject{s.order, s.states} }

// orderedObject marshals a JSON object in insertion order.
type orderedObject struct {
	keys   []string
	values map[string]json.RawMessage
}

func (o orderedObject) MarshalJSON() ([]byte, error) { //nolint:unparam // json.Marshaler requires the error result
	var out bytes.Buffer
	out.WriteByte('{')
	for i, key := range o.keys {
		if i > 0 {
			out.WriteByte(',')
		}
		name, _ := json.Marshal(key)
		out.Write(name)
		out.WriteByte(':')
		out.Write(o.values[key])
	}
	out.WriteByte('}')
	return out.Bytes(), nil
}
