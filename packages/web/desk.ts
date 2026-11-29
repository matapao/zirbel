// The desk: the running game in the middle, as large as the window allows, and the thread beside it, which the person
// can hide (split.ts draws the two panes and the line between them). Before a game exists, the thread is alone.
import { $ } from './editor-ui.ts';
import { mountSplit, type SplitHandle } from './split.ts';
import { threadOpenKey, ws } from './state.ts';

type Arrangement = 'thread' | 'game' | 'both';
let split: SplitHandle | undefined;
let arranged: Arrangement | undefined;

try {
  ws.threadOpen = localStorage.getItem(threadOpenKey) !== 'off';
} catch {
  /* Browser storage is optional. */
}

function drawer(template: string, initialize: () => void) {
  return (body: HTMLElement) => {
    body.replaceChildren($<HTMLTemplateElement>(template).content.cloneNode(true));
    initialize();
  };
}

/** Draws both panes once, so each pane's controls exist from the start, whatever the desk shows first. */
export function mountDesk(game: () => void, thread: () => void) {
  split = mountSplit($('desk'), {
    panes: [
      { view: 'game', title: 'Game', draw: drawer('game-pane', game) },
      { view: 'thread', title: 'Thread', draw: drawer('thread-pane', thread) },
    ],
    weights: [0.7, 0.3],
    line: 8,
    min: 280,
    phone: 600,
    label: 'Resize the game and the thread',
  });
  split.show(['game', 'thread']);
  arranged = 'both';
}

/** The arrangement the desk wants: the thread alone before a game exists, else the game with or without the thread. */
function arrangementFor(empty: boolean): Arrangement {
  if (empty) return 'thread';
  return ws.threadOpen ? 'both' : 'game';
}

/** Shows the thread alone before a game exists, then the game with the thread beside it, or the game alone. */
export function arrangeDesk(empty: boolean) {
  const next = arrangementFor(empty);
  if (next === arranged) return;
  arranged = next;
  split?.show(next === 'both' ? ['game', 'thread'] : [next]);
}

export function setThreadOpen(open: boolean) {
  ws.threadOpen = open;
  try {
    localStorage.setItem(threadOpenKey, open ? 'on' : 'off');
  } catch {
    /* Use memory for this session. */
  }
}
