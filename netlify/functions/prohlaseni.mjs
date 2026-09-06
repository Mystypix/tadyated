import { declaration, declarationVersion } from '../../src/data/declaration.mjs';

const artists = {
  sarka: { name: 'Šárka Š. (Šárka.ink)', email: 'sarkasskv@gmail.com' },
  'jana-k': { name: 'Jana K. (Ink.Art.by.Jana)', email: 'janicka.kaminska@gmail.com' },
  'jana-s': { name: 'Jana S. (Jana_Slusarčíková_Ink)', email: 'jslusarcikova@gmail.com' },
  misa: { name: 'Míša D. (Dowey.ink)', email: 'dovjakovamichaela@gmail.com' },
  verca: { name: 'Verča B. (Vbaron.tattoo)', email: 'vercabaronova@seznam.cz' },
  monika: { name: 'Monika N. (Monane_tattoo)', email: 'monika.neuschl@gmail.com' },
  karin: { name: 'Karin V. (Varholy)', email: 'karinwarholyova@gmail.com' },
  karolina: { name: 'Karolína R. (kaya_karolina_tattoo)', email: 'karolina.randakova@gmail.com' },
};

const fields = ['jmeno', 'prijmeni', 'email', 'telefon', 'datum_narozeni', 'umisteni_tetovani', 'datum'];
const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);

export default async (request) => {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const form = await request.formData();
  if (form.get('bot-field')) return new Response(null, { status: 204 });
  const artist = artists[form.get('taterka')];
  if (!artist || fields.some((field) => !form.get(field)) || !form.get('prohlaseni')) return new Response('Invalid form', { status: 400 });
  if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL) return new Response('Email service is not configured', { status: 503 });
  const values = Object.fromEntries(fields.map((field) => [field, form.get(field)]));
  const language = form.get('jazyk') === 'en' ? 'en' : 'cs';
  if (form.get('verze_prohlaseni') !== declarationVersion) return new Response('Please reload the declaration', { status: 400 });
  const body = `<h1>Prohlášení klienta</h1><p><strong>Tatérka:</strong> ${escapeHtml(artist.name)}</p><table>${Object.entries(values).map(([key, value]) => `<tr><th align="left">${escapeHtml(key.replaceAll('_', ' '))}</th><td>${escapeHtml(value)}</td></tr>`).join('')}</table><p>Klient odesláním potvrdil pravdivost uvedených údajů a souhlas s následujícím prohlášením. Jazyk: ${language}, verze: ${declarationVersion}.</p>${declaration[language].map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}`;
  const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: process.env.RESEND_FROM_EMAIL, to: [artist.email, 'tetovanited@gmail.com'], reply_to: values.email, subject: `Prohlášení klienta – ${values.jmeno} ${values.prijmeni}`, html: body }) });
  if (!response.ok) return new Response('Email delivery failed', { status: 502 });
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
};
