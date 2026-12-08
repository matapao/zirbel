// The editor's games as the library's cartridges (game-cards.ts), in its Library and among its recent games. A game's
// looks are its main branch's zirbel.json and cover picture, which both hosts give at /api/projects/<id>/looks and
// /cover, read again when that branch moves. Choosing a card plays the game in a new window, as Open game in a new
// window does; Edit opens it here.
import { hueOf, type Credit, type Maker, type Stage } from '../sdk/looks.ts';
import { api, inform } from './editor-ui.ts';
import { renderCards, type CardGame } from './game-cards.ts';
import type { ProjectCard } from './state.ts';

/** What GET /api/projects/<id>/looks gives (core/game-looks.ts). */
type Looks = {
  hue: number;
  cover?: string;
  focus?: [number, number];
  stage?: Stage;
  back?: string[];
  madeBy?: Maker;
  credits?: Credit[];
};
type Card = CardGame & { id: string };

/** Each game's looks by its id and its main branch's head. */
const known = new Map<string, Promise<Looks>>();

function looksOf(game: ProjectCard) {
  const key = game.id + '@' + (game.branches?.main ?? '');
  let looks = known.get(key);
  if (!looks) {
    // A game whose looks can't be read is a card in its own hue.
    looks = api<Looks>('projects/' + game.id + '/looks').catch(() => ({ hue: hueOf(game.id) }));
    known.set(key, looks);
  }
  return looks;
}

/** Opens the player in a new window at the link the editor answers path with: a release or a game's playtest. */
export function openGame(path: string, payload: object) {
  const popup = window.open('about:blank', '_blank');
  if (!popup) {
    inform('Allow popups to open the standalone player.', true);
    return;
  }
  popup.opener = null;
  void api<{ link: string }>(path, payload)
    .then(({ link }) => {
      popup.location.replace(link);
    })
    .catch((error: Error) => {
      popup.close();
      inform(error.message, true);
    });
}

/** Lists the games as cards in list, each with Edit under it and the page's buttons on its back. */
export async function renderProjectCards(
  list: HTMLElement,
  games: readonly ProjectCard[],
  edit: (game: ProjectCard) => void,
  remove?: (game: ProjectCard) => void,
) {
  const cards = await Promise.all(
    games.map(async (game): Promise<Card> => {
      const { cover, ...looks } = await looksOf(game);
      const picture = cover && new URL('api/projects/' + game.id + '/cover', document.baseURI).href;
      return { ...looks, key: 'project:' + game.id, id: game.id, title: game.title, picture };
    }),
  );
  const of = (card: Card) => games.find(({ id }) => id === card.id) ?? { id: card.id, title: card.title };
  renderCards(list, cards, {
    play: (card) => openGame('projects/' + card.id + '/playtest', { branch: 'main' }),
    actions: (card) => [{ label: 'Edit', name: 'Edit ' + card.title, run: () => edit(of(card)) }],
    ...(remove
      ? { backActions: (card: Card) => [{ label: 'Remove…', run: () => remove(of(card)), kind: 'danger' as const }] }
      : {}),
  });
}
