package main

import (
	"encoding/base64"
	"net/http"
)

// projectGame mirrors projectGame in packages/core/game-looks.ts: the files
// of the game's main branch head, and the bytes, as base64 by hash, of those
// a library reads (its zirbel.json and cover picture) where the store has them.
func (s *Projects) projectGame(id string) (map[string]string, map[string]string, error) {
	p, err := s.Read(id)
	if err != nil {
		return nil, nil, err
	}
	revision, err := head(p, "main")
	if err != nil {
		return nil, nil, err
	}
	var files map[string]string
	if revision.Game != nil {
		files = revision.Game.Files
	}
	assets := map[string]string{}
	for _, name := range []string{"zirbel.json", coverOf(files)} {
		hash, ok := files[name]
		if !ok {
			continue
		}
		if data, err := s.readAsset(hash); err == nil {
			assets[hash] = base64.StdEncoding.EncodeToString(data)
		}
	}
	return files, assets, nil
}

// serveLooks answers how a game looks in the editor's library, as
// project-routes.ts does: GET looks, from its main branch's zirbel.json, and
// GET cover, its cover picture.
func (s *EditorServer) serveLooks(w http.ResponseWriter, projectID, action string) error {
	files, assets, err := s.projects.projectGame(projectID)
	if err != nil {
		return err
	}
	if action == "looks" {
		return send(w, http.StatusOK, builtLooks(projectID, files, assets), nil)
	}
	data, kind := coverPicture(files, assets)
	if data == nil {
		return fail(http.StatusNotFound, "That game has no cover.")
	}
	bytesReply(w, data, kind, nil)
	return nil
}
