export const TITLE_MAX = 20;
export const BODY_MAX = 200;

// Count user-perceived characters (grapheme clusters), including joined emoji.
const segmenter = typeof Intl !== 'undefined' && Intl.Segmenter
  ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
  : null;

export const len = (value = '') => {
  const text = String(value);
  return segmenter ? Array.from(segmenter.segment(text)).length : Array.from(text).length;
};

// Reject URL schemes, www links, and bare domains with any alphabetic TLD.
// This is a client-side usability check only; the backend must validate again.
const LINK = /(?:\b(?:https?:\/\/|ftp:\/\/|www\.)[^\s]+)|(?:\b(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}(?::\d{1,5})?(?:[/?#][^\s]*)?)/i;

export function validate({ title = '', body = '' }) {
  const errors = {};
  const cleanTitle = String(title).trim();
  const cleanBody = String(body).trim();

  if (len(cleanTitle) > TITLE_MAX) {
    errors.title = `Keep the title to ${TITLE_MAX} characters or fewer.`;
  }
  if (!cleanBody) {
    errors.body = 'Write something to send into the sky.';
  } else if (len(cleanBody) > BODY_MAX) {
    errors.body = `Keep the message to ${BODY_MAX} characters or fewer.`;
  }

  if (LINK.test(cleanTitle)) errors.title = 'Links are not allowed.';
  if (LINK.test(cleanBody)) errors.body = 'Links are not allowed.';

  return errors;
}
