// The controller page a phone opens: by a display's QR code, with the room in its address, it joins and draws what the
// display sets (the controller page's own, mountController). Opened without one, it asks for the code the display shows
// and joins its room by it: as the member the code seats, kept for this tab, it opens itself again with that room.
import { mountController } from '../../deps/skalet/web/controls/controller/ui.ts';
import { fragmentOf, saveToken } from '../../deps/skalet/web/spaces/link.ts';
import { connectRooms } from './rooms.ts';
import { spaces } from './spaces.ts';

function askForCode(root: HTMLElement): void {
  const form = document.createElement('form');
  form.className = 'ctl-code';
  form.style.cssText =
    'display:flex;flex-direction:column;gap:12px;align-items:center;margin:18vh auto;font:600 20px system-ui';
  const label = document.createElement('label');
  label.textContent = 'The code on the screen';
  label.htmlFor = 'code';
  const input = document.createElement('input');
  input.id = 'code';
  input.autocomplete = 'off';
  input.autocapitalize = 'characters';
  input.maxLength = 12;
  input.style.cssText =
    'font:inherit;letter-spacing:.2em;text-transform:uppercase;width:9ch;text-align:center;padding:8px';
  const button = document.createElement('button');
  button.textContent = 'Join';
  button.style.cssText = 'font:inherit;padding:8px 20px';
  const said = document.createElement('p');
  said.setAttribute('role', 'status');
  form.append(label, input, button, said);
  root.append(form);
  input.focus();
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    button.disabled = true;
    said.textContent = '';
    void (async () => {
      try {
        const rooms = await connectRooms();
        const welcome = await rooms.join({ code: input.value, name: 'Guest' }).finally(() => rooms.end());
        saveToken(welcome.room, welcome.resume);
        location.replace(location.pathname + '#space=' + welcome.room);
        location.reload();
      } catch {
        said.textContent = 'No screen shows that code.';
        button.disabled = false;
      }
    })();
  });
}

if (fragmentOf(location.href)) mountController({ root: document.body, spaces, link: location.href });
else askForCode(document.body);
