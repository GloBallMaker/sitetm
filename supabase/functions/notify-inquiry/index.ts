// Sends every new contact-form inquiry to Telegram and/or email.
//
// Deploy:   supabase functions deploy notify-inquiry --no-verify-jwt
// Secrets:  supabase secrets set WEBHOOK_SECRET=... TELEGRAM_BOT_TOKEN=... TELEGRAM_CHAT_ID=...
//           (optional email) RESEND_API_KEY=... NOTIFY_EMAIL=contact@tmlaw.com.ua NOTIFY_FROM="Сайт <site@tmlaw.com.ua>"
// Trigger:  Supabase Dashboard → Database → Webhooks → table contact_inquiries, event INSERT,
//           type "Supabase Edge Function" → notify-inquiry, HTTP header  x-webhook-secret: <WEBHOOK_SECRET>

interface Inquiry {
  name: string;
  company: string | null;
  email_or_phone: string;
  area_of_interest: string | null;
  description: string;
  lang: string;
  created_at: string;
}

const env = (key: string) => Deno.env.get(key) ?? '';

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function format(r: Inquiry) {
  const lines = [
    '<b>Нова заявка з сайту tmlaw.com.ua</b>',
    '',
    `<b>Ім’я:</b> ${escapeHtml(r.name)}`,
    r.company ? `<b>Компанія:</b> ${escapeHtml(r.company)}` : '',
    `<b>Контакт:</b> ${escapeHtml(r.email_or_phone)}`,
    r.area_of_interest ? `<b>Напрям:</b> ${escapeHtml(r.area_of_interest)}` : '',
    `<b>Мова:</b> ${r.lang}`,
    '',
    escapeHtml(r.description),
  ];
  return lines.filter((l, i, all) => l !== '' || all[i - 1] !== '').join('\n');
}

async function sendTelegram(text: string) {
  const token = env('TELEGRAM_BOT_TOKEN');
  const chatId = env('TELEGRAM_CHAT_ID');
  if (!token || !chatId) return;
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
  });
  if (!res.ok) throw new Error(`Telegram ${res.status}: ${await res.text()}`);
}

async function sendEmail(r: Inquiry, html: string) {
  const apiKey = env('RESEND_API_KEY');
  const to = env('NOTIFY_EMAIL');
  if (!apiKey || !to) return;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env('NOTIFY_FROM') || 'tmlaw.com.ua <onboarding@resend.dev>',
      to: [to],
      subject: `Заявка з сайту: ${r.name}`,
      html: html.replace(/\n/g, '<br>'),
      reply_to: r.email_or_phone.includes('@') ? r.email_or_phone : undefined,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

Deno.serve(async (req) => {
  if (req.headers.get('x-webhook-secret') !== env('WEBHOOK_SECRET') || !env('WEBHOOK_SECRET')) {
    return new Response('Unauthorized', { status: 401 });
  }

  const payload = await req.json();
  if (payload?.type !== 'INSERT' || payload?.table !== 'contact_inquiries') {
    return new Response('Ignored', { status: 200 });
  }

  const record = payload.record as Inquiry;
  const text = format(record);
  const results = await Promise.allSettled([sendTelegram(text), sendEmail(record, text)]);
  const failed = results.filter((r): r is PromiseRejectedResult => r.status === 'rejected');
  failed.forEach((f) => console.error(f.reason));

  return new Response(failed.length ? 'Partial failure' : 'OK', { status: failed.length ? 502 : 200 });
});
