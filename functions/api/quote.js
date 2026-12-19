// Cloudflare Pages Function: POST /api/quote
// Emails each quote request through Resend. Set these in Cloudflare Pages → Settings → Variables:
//   RESEND_API_KEY  (secret)   QUOTE_TO (e.g. tlandry@windowwashing.pro)   QUOTE_FROM (e.g. quotes@windowwashing.pro, a verified Resend sender)
export async function onRequestPost({ request, env }) {
  const f = await request.formData();
  if (f.get('website')) return Response.redirect(new URL('/thanks/', request.url), 303); // honeypot: silently drop bots
  const get = (k) => String(f.get(k) || '').trim().slice(0, 2000);
  if (!get('name') || !get('phone') || !get('email') || !get('address')) return new Response('Please fill in name, phone, email and address.', { status: 400 });

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fields = ['type', 'name', 'phone', 'email', 'address', 'company', 'package', 'frequency', 'size', 'message'];
  const rows = fields.filter((k) => get(k)).map((k) => `<tr><td><b>${k}</b></td><td>${esc(get(k))}</td></tr>`).join('');

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.QUOTE_FROM, to: env.QUOTE_TO, reply_to: get('email'),
      subject: `New ${get('type') || ''} quote request — ${get('name')}, ${get('address')}`,
      html: `<table cellpadding="6">${rows}</table>`,
    }),
  });
  if (!r.ok) return new Response('Sorry, that didn’t send. Please call 413-224-8455.', { status: 502 });
  return Response.redirect(new URL('/thanks/', request.url), 303);
}
