// A layout drawn by a page of the app's own (its page): the controller page goes there when a layout names one,
// and the app's page comes back when its layout names none, or goes on to the page the next one names. The same
// member goes, by the tab's resume token for the space (spaces/link.ts), so its seat stays.
import { pageLink } from '../../spaces/link.ts';
import type { Layout } from '../protocol.ts';

/** A page of the app's own, as the rules take it: a path of plain segments, none starting with a dot. */
const PAGE = /^\/(?:[A-Za-z0-9_~-][A-Za-z0-9._~-]*\/)*(?:[A-Za-z0-9_~-][A-Za-z0-9._~-]*)?$/;

/** Where the controller page was, for the app's page to come back to: this tab's, kept for it. */
const HOME = 'zirbel.controller.home';

/** The page a layout names, or null. */
function pageOf(layout: Layout | null): string | null {
  const page = layout?.page;
  return typeof page === 'string' && page.length <= 200 && PAGE.test(page) ? page : null;
}

/** Where a page is, and how it leaves for another. */
export interface Here {
  href: string;
  pathname: string;
  hash: string;
  replace(url: string): void;
}

function storage(): Storage | null {
  try {
    return sessionStorage;
  } catch {
    return null;
  }
}

/**
 * From the controller page: off to the page the layout names, if it names one. Returns whether it went (the
 * page then draws nothing more).
 */
export function leaveFor(layout: Layout | null, here: Here, before?: () => void): boolean {
  const page = pageOf(layout);
  if (!page || page === here.pathname) return false;
  before?.();
  try {
    storage()?.setItem(HOME, here.pathname);
  } catch {
    // full or blocked: the app's page comes back to the controller page at the app's pad/
  }
  here.replace(pageLink(here.href, page));
  return true;
}

/**
 * From an app's page: on to the page the layout names, or back to the controller page where it names none.
 * Returns whether it went.
 */
export function followFrom(layout: Layout | null, here: Here, before?: () => void): boolean {
  const page = pageOf(layout);
  if (page === here.pathname) return false;
  before?.();
  if (page) {
    here.replace(pageLink(here.href, page));
    return true;
  }
  let home: string | null = null;
  try {
    home = storage()?.getItem(HOME) ?? null;
  } catch {
    home = null;
  }
  here.replace((home && PAGE.test(home) ? home : controllerPage()) + here.hash);
  return true;
}

/** The controller page: the app's pad/, beside the folder this module is served from (runtime/ or pad/). */
function controllerPage(): string {
  return new URL('../pad/', import.meta.url).pathname;
}
