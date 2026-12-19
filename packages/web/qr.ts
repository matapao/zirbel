// QR codes drawn in the page itself, by the qrcode package's browser build: an SVG picture in a data: URL, which the
// lobby's and the editor's img-src 'self' data: allow. A phone's camera opens the link one holds, so nobody types an
// address. Nothing here needs a secure page: a box serves these pages over plain http.
import QRCode from 'qrcode';
import { shareLink } from '../webapps/rooms.ts';

/** A picture of a QR code that holds text (a link), described by alt. */
export async function qrPicture(text: string, alt: string) {
  const link = await shareLink(text);
  // The library's deep violet and warm label stock, including the full quiet zone.
  const svg = await QRCode.toString(link, {
    type: 'svg',
    margin: 4,
    errorCorrectionLevel: 'M',
    color: { dark: '#110e22', light: '#fff4dc' },
  });
  const picture = document.createElement('img');
  picture.className = 'qr';
  picture.alt = alt;
  picture.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
  return { picture, link };
}
