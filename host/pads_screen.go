package main

import (
	"time"
)

// A screen's control messages and its claims, mirroring packages/core/pads.ts.

// padsScreenMessage is one of contracts/pads-screen.schema.json.
type padsScreenMessage struct {
	Type     string  `json:"type"`
	Place    int     `json:"place"`
	Slot     int     `json:"slot"`
	Duration float64 `json:"duration"`
	Strong   float64 `json:"strong"`
	Weak     float64 `json:"weak"`
	Link     string  `json:"link"`
	From     int     `json:"from"`
	To       int     `json:"to"`
	Labels   []struct {
		Place int    `json:"place"`
		Name  string `json:"name"`
		Color string `json:"color"`
	} `json:"labels"`
	Places []int `json:"places"`
}

type padRumble struct {
	Type     string  `json:"type"`
	Slot     int     `json:"slot"`
	Duration float64 `json:"duration"`
	Strong   float64 `json:"strong"`
	Weak     float64 `json:"weak"`
}

// ScreenMessage mirrors Pads.screenMessage.
func (p *Pads) ScreenMessage(screen *padScreen, link padsLink, message padsScreenMessage) {
	p.mu.Lock()
	defer p.mu.Unlock()
	if screen.link != link || !p.counts(&screen.rate) {
		return
	}
	switch message.Type {
	case "claim":
		at := p.now()
		claims := []*padClaim{}
		for _, claim := range p.claims {
			if claim.screen != screen && at.Sub(claim.at) < padsClaimTime {
				claims = append(claims, claim)
			}
		}
		claims = append(claims, &padClaim{screen: screen, at: at, place: message.Place})
		p.claims = claims
		if len(p.claims) > padsClaims {
			p.claims = p.claims[len(p.claims)-padsClaims:]
		}
	case "release":
		held := screen.slots[message.Slot]
		if held == nil {
			return
		}
		screen.slots[message.Slot] = nil
		held.gone = true
		p.letGo(held, held.place)
		held.link.close(padsReleased)
		p.list(screen)
	case "rumble":
		if held := screen.slots[message.Slot]; held != nil {
			held.link.text(padRumble{Type: "rumble", Slot: message.Slot, Duration: message.Duration, Strong: message.Strong,
				Weak: message.Weak})
		}
	case "show":
		target := p.newestBox(func(item *padScreen) bool { return item != screen && item.access == screen.access })
		if target == nil {
			return
		}
		if target.link != nil {
			target.link.text(map[string]string{"type": "open", "link": message.Link})
		} else {
			target.open = &message.Link
		}
		link.text(map[string]string{"type": "shown", "code": target.code})
	case "move":
		from, to := screen.slots[message.From], screen.slots[message.To]
		if message.From == message.To || (from == nil && to == nil) {
			return
		}
		screen.slots[message.From], screen.slots[message.To] = nil, nil
		if from != nil {
			p.seat(from, screen, message.To, false)
		}
		if to != nil {
			p.seat(to, screen, message.From, false)
		}
		p.list(screen)
	case "labels":
		labels := [padPlaces]*padLabel{}
		for _, item := range message.Labels {
			labels[item.Place] = &padLabel{Name: item.Name, Color: item.Color}
		}
		p.label(screen, labels, true)
	case "local":
		screen.local = [padPlaces]bool{}
		for _, place := range message.Places {
			screen.local[place] = true
		}
		// A place the screen's own gamepad took is no longer to be claimed.
		claims := []*padClaim{}
		for _, claim := range p.claims {
			if claim.screen != screen || !screen.local[claim.place] {
				claims = append(claims, claim)
			}
		}
		p.claims = claims
	case "clear":
		p.clearControls(screen)
	}
}

// claimed: the phone whose A went down on its screen takes the place the
// screen claims, when it is free.
func (p *Pads) claimed(held *padController, screen *padScreen) {
	for i, claim := range p.claims {
		if claim.screen != screen {
			continue
		}
		if p.now().Sub(claim.at) >= padsClaimTime || !screen.isOpen(claim.place) {
			return
		}
		p.claims = append(p.claims[:i:i], p.claims[i+1:]...)
		screen.slots[held.place] = nil
		p.seat(held, screen, claim.place, true)
		return
	}
}

func (p *Pads) expireClaims(at time.Time) {
	claims := []*padClaim{}
	for _, claim := range p.claims {
		if at.Sub(claim.at) < padsClaimTime {
			claims = append(claims, claim)
		}
	}
	p.claims = claims
}
