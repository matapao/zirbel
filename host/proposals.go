package main

import (
	"net/http"
	"slices"
	"unicode/utf16"
)

// applyOperations mirrors applyOperations in packages/core/operations.ts.
func applyOperations(base *Revision, operations []Operation) (*Content, error) {
	game := base.Game
	assets := append([]Asset{}, base.Assets...)
	findAsset := func(id string) int {
		return slices.IndexFunc(assets, func(asset Asset) bool { return asset.ID == id })
	}
	for _, operation := range operations {
		switch operation.Op {
		case "writeGame":
			// Only a game with its files replaces a folder game: one document alone would drop them.
			if game != nil && game.Files != nil && operation.Game.Files == nil {
				return nil, fail(http.StatusUnprocessableEntity, "This game is a folder of files, which this change would drop. Change it in a harness turn, or import a new build.")
			}
			game = operation.Game
		case "addAsset":
			if findAsset(operation.Asset.ID) >= 0 {
				return nil, fail(http.StatusConflict, "An asset already uses that ID.")
			}
			assets = append(assets, *operation.Asset)
		case "removeAsset":
			index := findAsset(operation.ID)
			if index < 0 {
				return nil, fail(http.StatusConflict, "The target asset is missing.")
			}
			assets = slices.Delete(assets, index, index+1)
		}
	}
	if len(assets) > 80 {
		return nil, fail(http.StatusBadRequest, "A project can reference up to 80 assets.")
	}
	return &Content{Game: game, Assets: assets}, nil
}

func parseProposal(data []byte) (*Proposal, error) {
	var request Proposal
	if err := decodeContract("proposal", data, &request); err != nil {
		return nil, err
	}
	label, err := trimmed("label", request.Label, 120)
	if err != nil {
		return nil, err
	}
	request.Label = label
	for _, operation := range request.Operations {
		if operation.Asset != nil {
			normalizeSource(operation.Asset)
		}
		if err := normalizeGame(operation.Game); err != nil {
			return nil, err
		}
	}
	return &request, nil
}

// truncateUTF16 is JavaScript's slice(0, n), cutting before a character that
// would cross the limit.
func truncateUTF16(text string, n int) string {
	length := 0
	for i, r := range text {
		if length += utf16.RuneLen(r); length > n {
			return text[:i]
		}
	}
	return text
}
