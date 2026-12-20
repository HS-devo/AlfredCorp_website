interface SendEmailMessage {
  from: { email: string; name?: string } | string;
  to: { email: string; name?: string } | string | Array<{ email: string; name?: string } | string>;
  replyTo?: { email: string; name?: string } | string;
  subject: string;
  text: string;
  html: string;
}

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  SEND_EMAIL: { send(message: SendEmailMessage): Promise<{ messageId?: string }> };
  CONTACT_FROM_EMAIL: string;
  CONTACT_TO_EMAIL: string;
  TURNSTILE_HOSTNAMES: string;
  TURNSTILE_SECRET?: string;
}

interface TurnstileResult {
  success: boolean;
  action?: string;
  hostname?: string;
  'error-codes'?: string[];
}

const MAX_BODY_BYTES = 16 * 1024;
const MIN_SUBMIT_MS = 1500;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanHeader(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

async function verifyTurnstile(
  token: unknown,
  expectedAction: string,
  env: Env,
  clientIp: string | null,
): Promise<boolean> {
  if (!env.TURNSTILE_SECRET) return false;
  if (typeof token !== 'string' || token.length === 0 || token.length > 2048) return false;

  const allowedHostnames = new Set(
    (env.TURNSTILE_HOSTNAMES ?? '')
      .split(',')
      .map((h) => h.trim())
      .filter(Boolean),
  );
  if (allowedHostnames.size === 0) return false;

  const body = new URLSearchParams({
    secret: env.TURNSTILE_SECRET,
    response: token,
  });
  if (clientIp) body.set('remoteip', clientIp);

  let result: TurnstileResult;
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return false;
    result = (await res.json()) as TurnstileResult;
  } catch {
    return false;
  }

  return (
    result.success === true &&
    result.action === expectedAction &&
    typeof result.hostname === 'string' &&
    allowedHostnames.has(result.hostname)
  );
}

function buildEmail(
  title: string,
  rows: Array<[string, string]>,
): { text: string; html: string } {
  const nonEmpty = rows.filter(([, v]) => v.length > 0);
  const text = [title, '', ...nonEmpty.map(([k, v]) => `${k}: ${v}`)].join('\n');
  const htmlRows = nonEmpty
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;font-weight:600;vertical-align:top;white-space:nowrap;">${escapeHtml(k)}</td><td style="padding:6px 0;white-space:pre-wrap;">${escapeHtml(v)}</td></tr>`,
    )
    .join('');
  const html = `<!doctype html><html><body style="font-family:system-ui,-apple-system,sans-serif;color:#111;line-height:1.5;"><h2 style="margin:0 0 12px;">${escapeHtml(title)}</h2><table style="border-collapse:collapse;">${htmlRows}</table></body></html>`;
  return { text, html };
}

async function handleForm(
  request: Request,
  env: Env,
  kind: 'contact' | 'waitlist',
): Promise<Response> {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_BODY_BYTES) {
    return json({ error: 'Payload too large' }, 413);
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return json({ error: 'Invalid request body' }, 400);
  }
  if (rawText.length > MAX_BODY_BYTES) {
    return json({ error: 'Payload too large' }, 413);
  }

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  // Honeypot: silently accept bot submissions
  if (typeof data.companyWebsite === 'string' && data.companyWebsite.trim().length > 0) {
    return json({ ok: true });
  }

  // Timing trap: reject instant automated submissions
  const startedAt = Number(data.formStartedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_SUBMIT_MS) {
    return json({ error: 'Please wait a moment and try again.' }, 400);
  }

  const name = cleanHeader(data.name, 120);
  const email = cleanHeader(data.email, 200);
  if (!name || !EMAIL_RE.test(email)) {
    return json({ error: 'Please enter a valid name and email address.' }, 400);
  }

  const verified = await verifyTurnstile(
    data.turnstileToken,
    kind,
    env,
    request.headers.get('CF-Connecting-IP'),
  );
  if (!verified) {
    return json({ error: 'Verification failed. Please complete the check and try again.' }, 403);
  }

  const rows: Array<[string, string]> =
    kind === 'contact'
      ? [
          ['Name', name],
          ['Email', email],
          ['Role', cleanHeader(data.role, 120)],
          ['Reason', cleanHeader(data.contactReason, 80)],
          ['Phone', cleanHeader(data.phone, 50)],
          ['Company', cleanHeader(data.companyName, 160)],
          ['Website', cleanHeader(data.website, 200)],
          ['Expected users', cleanHeader(String(data.expectedUsers ?? ''), 40)],
          ['Project scope', cleanText(data.projectScope, 2000)],
          ['Success looks like', cleanText(data.projectSuccess, 2000)],
          ['Additional note', cleanText(data.additionalNote, 2000)],
          ['Service type', cleanHeader(data.professionalService, 120)],
          ['Other service', cleanHeader(data.otherService, 120)],
          ['LinkedIn', cleanHeader(data.linkedinUrl, 240)],
          ['Message', cleanText(data.message, 4000)],
        ]
      : [
          ['Name', name],
          ['Email', email],
          ['Phone', cleanHeader(data.phone, 50)],
          ['Role', cleanHeader(data.role, 120)],
          ['Company', cleanHeader(data.companyName, 160)],
          ['Company size', cleanHeader(data.companySize, 80)],
          ['Services', Array.isArray(data.selectedServices) ? cleanText(data.selectedServices.join(', '), 500) : cleanText(data.selectedServices, 500)],
          ['Other service', cleanHeader(data.otherService, 120)],
          ['Workflow context', cleanText(data.workflowContext, 2000)],
          ['Source', cleanHeader(data.source, 160)],
        ];

  const subject =
    kind === 'contact'
      ? `New contact inquiry from ${name} — Alfred Corp`
      : `New access request from ${name} — Alfred Corp`;
  const title = kind === 'contact' ? 'New Contact Inquiry' : 'New Access Request';
  const { text, html } = buildEmail(title, rows);

  try {
    await env.SEND_EMAIL.send({
      from: { email: env.CONTACT_FROM_EMAIL, name: 'Alfred Corp Website' },
      to: env.CONTACT_TO_EMAIL,
      replyTo: { email, name },
      subject,
      text,
      html,
    });
  } catch (err) {
    console.error('Failed to send email:', err instanceof Error ? err.message : String(err));
    return json({ error: 'Unable to send message right now. Please try again later.' }, 502);
  }

  return json({ ok: true });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      return handleForm(request, env, 'contact');
    }
    if (url.pathname === '/api/waitlist') {
      return handleForm(request, env, 'waitlist');
    }
    if (url.pathname.startsWith('/api/')) {
      return json({ error: 'Not found' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
