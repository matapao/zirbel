// Split from workspace.ts; shares state through ws in state.ts.
// The stage: the running game, and in Edit its tools, the object list and the source.
import { bind, current, displayedRevision, edit, render } from './workspace.ts';
import { ws } from './state.ts';
import { $, attempt } from './editor-ui.ts';
import { renderEditing } from './edit-mode.ts';
import { renderMessages } from './thread.ts';
import { setThreadOpen } from './desk.ts';

export function renderViewport() {
  if (!ws.project) return;
  const revision = displayedRevision();
  const sourceShown = ws.editing && ws.sourceVisible && Boolean(revision.game);
  $('edit-bar').hidden = !ws.editing;
  const objectsToggle = $('toggle-objects');
  objectsToggle.setAttribute('aria-pressed', String(ws.objectsOpen));
  $('objects-drawer').hidden = !ws.editing || !ws.objectsOpen;
  const sourceToggle = $('toggle-source');
  sourceToggle.hidden = !revision.game;
  sourceToggle.setAttribute('aria-pressed', String(sourceShown));
  $('source-drawer').hidden = !sourceShown;
  const source = $<HTMLTextAreaElement>('game-source');
  // The source is editable in Edit, on the saved revision; a proposal's source is shown as it is.
  source.readOnly = !ws.editing || Boolean(ws.candidate);
  $('save-source').hidden = source.readOnly || source.value === (current().game?.html ?? '');
  $('playframe').hidden = !ws.playtest;
  const tag = $('preview-tag');
  tag.hidden = !ws.candidate;
  tag.textContent = ws.candidate ? 'After · ' + ws.candidate.proposal.label : '';
  const message = $('preview-message');
  message.hidden = Boolean(ws.playtest);
  message.textContent = ws.previewError || 'Opening game…';
  $('show-thread').hidden = ws.threadOpen;
}

export function setupStage() {
  const source = $<HTMLTextAreaElement>('game-source');
  bind('toggle-objects', 'click', () => {
    ws.objectsOpen = !ws.objectsOpen;
    renderEditing();
  });
  bind('toggle-source', 'click', () => {
    ws.sourceVisible = !ws.sourceVisible;
    renderViewport();
    if (ws.sourceVisible) source.focus();
  });
  bind('game-source', 'input', () => {
    $('save-source').hidden = source.value === (current().game?.html ?? '');
  });
  bind('save-source', 'click', () =>
    attempt(
      () =>
        edit('Edit game source', [
          {
            op: 'writeGame',
            game: { ...current().game, html: source.value, maxPlayers: current().game?.maxPlayers ?? 1 },
          },
        ]),
      $<HTMLButtonElement>('save-source'),
    ),
  );
  bind('show-thread', 'click', () => {
    setThreadOpen(true);
    render();
    $('hide-thread').focus();
    renderMessages();
  });
}
