// Only the public host serving this app names the parent that can carry a display's pad to a paired phone.
import { givenLink } from '../runtime/spaces/link.ts';

export function controllerMessage(home: string | null, root: string, link: string | undefined) {
  if (!home || link === undefined) return;
  try {
    const target = new URL(home);
    if (target.protocol !== 'https:' || target.origin !== home || target.origin === new URL(root).origin) return;
    if (link) {
      if (!link.startsWith(root + 'pad/#space=')) return;
      const { space, invite, key } = givenLink(link);
      if (!space || !invite || !key || link !== root + 'pad/#space=' + space + '&invite=' + invite + '&key=' + key)
        return;
    }
    return { target: home, message: { type: 'webapps.controller', url: link } };
  } catch {
    return;
  }
}
