/**
 * Small client for the PHP + PHPMailer endpoint in /api.
 *
 * In development Vite proxies /api to the local PHP server. In production the
 * endpoint lives next to the built site, unless VITE_MAIL_ENDPOINT points at a
 * dedicated mail host.
 */

const ENDPOINT = (import.meta.env.VITE_MAIL_ENDPOINT || '/api/send-mail.php').trim();
const REQUEST_TIMEOUT_MS = 25000;

export class MailRequestError extends Error {
  constructor(message, options = {}) {
    super(message);
    this.name = 'MailRequestError';
    this.fields = options.fields || {};
    this.status = options.status || 0;
  }
}

/**
 * @param {'quote'|'contact'|'service'|'catalog'} type
 * @param {Record<string, unknown>} payload
 * @returns {Promise<{ reference: string, message?: string }>}
 */
export async function sendMailRequest(type, payload) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response;

  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ type, ...payload }),
      signal: controller.signal,
    });
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw new MailRequestError(
        'The mail service took too long to respond. Please check your connection and try again.'
      );
    }
    throw new MailRequestError(
      'We could not reach the mail service. Please check your connection or call us directly.'
    );
  } finally {
    clearTimeout(timeout);
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    throw new MailRequestError(
      `The mail service returned an unexpected response (HTTP ${response.status}).`
    );
  }

  if (!response.ok || !data?.ok) {
    throw new MailRequestError(
      data?.error || 'Your request could not be sent right now. Please try again.',
      { fields: data?.fields || {}, status: response.status }
    );
  }

  return data;
}
