// The controller page a phone opens: by a display's QR code, with the room in its address, it joins and draws what the
// display sets (the controller page's own, mountController). Opened without one, it says to scan the screen's QR code.
import { mountController } from '../../deps/skalet/web/controls/controller/ui.ts';
import { fragmentOf } from '../../deps/skalet/web/spaces/link.ts';
import { spaces } from './spaces.ts';

/** Opened without a screen's link: how to get one. */
function scanFirst(root: HTMLElement): void {
  const said = document.createElement('p');
  said.setAttribute('role', 'status');
  said.textContent = 'Scan the QR code on the screen with this phone’s camera.';
  said.style.cssText = 'margin:18vh auto;max-width:20ch;text-align:center;font:600 20px system-ui';
  root.append(said);
}

if (fragmentOf(location.href)) mountController({ root: document.body, spaces, link: location.href });
else scanFirst(document.body);
