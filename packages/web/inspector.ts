// Split from workspace.ts; shares state through ws in state.ts.
// The objects drawer in Edit: the objects the running game registers (window.zirbel.register), to mark for chat, and
// the inspector of the marked ones.
import { $, action, el } from './editor-ui.ts';
import { markedObjects, ws } from './state.ts';
import { bind, displayedRevision } from './workspace.ts';
import { renderChips } from './chat.ts';

function countObjects(count: number) {
  const toggle = $('toggle-objects');
  toggle.querySelector('.count')?.remove();
  if (count) {
    const badge = el('span', String(count), 'count');
    badge.setAttribute('aria-hidden', 'true');
    toggle.append(badge);
  }
}

/** The object list in Edit: the game's registered objects to mark for chat. */
export function renderObjects() {
  const objects = $('objects');
  if (!objects || !ws.project) return;
  const search = $<HTMLInputElement>('search').value.toLowerCase().trim();
  countObjects(ws.registered.length);
  objects.replaceChildren();
  for (const item of ws.registered.filter(({ id, properties }) =>
    (id + ' ' + (typeof properties.name === 'string' ? properties.name : '')).toLowerCase().includes(search),
  )) {
    const button = action(
      typeof item.properties.name === 'string' ? item.properties.name : item.id,
      () => {
        if (markedObjects.has(item.id)) markedObjects.delete(item.id);
        else if (markedObjects.size < 32) markedObjects.add(item.id);
        renderObjects();
        renderChips();
      },
      'object',
    );
    button.setAttribute('aria-pressed', String(markedObjects.has(item.id)));
    objects.append(button);
  }
  if (!ws.registered.length)
    objects.append(
      el(
        'p',
        displayedRevision().game?.registerObjects === false
          ? 'Object registration is off for this revision.'
          : 'Objects registered by the running game appear here.',
      ),
    );
  renderRegisteredInspector();
}

export function renderRegisteredInspector() {
  $('inspector').replaceChildren(
    el('h3', 'Inspector'),
    ...ws.registered.filter(({ id }) => markedObjects.has(id)).map((item) => el('pre', JSON.stringify(item, null, 2))),
  );
}

export function setupObjects() {
  bind('search', 'input', renderObjects);
  if (ws.project) renderObjects();
}
