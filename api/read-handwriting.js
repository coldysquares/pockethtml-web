const { createHash, timingSafeEqual } = require('node:crypto');

const MAX_BASE64_CHARS = 4 * 1024 * 1024;
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.6-flash';
const PROMPT = 'Transcribe all handwritten and printed text in this image exactly as written. Keep line breaks, list dashes and punctuation. Do not correct spelling, do not add commentary, and do not describe the image. If a word is unreadable, write [?] in its place.';

const digest = value => createHash('sha256').update(value).digest();
const matches = (given, wanted) => timingSafeEqual(digest(given), digest(wanted));

module.exports = async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Use POST.' });
  }

  // Each read spends the Gemini key, so nothing past this point runs without the passcode.
  const passcode = process.env.HANDWRITING_PASSCODE;
  if (!passcode) return response.status(403).json({ error: 'Handwriting is locked until HANDWRITING_PASSCODE is set in Vercel.' });
  const given = request.headers['x-passcode'];
  if (typeof given !== 'string' || !matches(given, encodeURIComponent(passcode))) return response.status(401).json({ error: 'Wrong passcode.' });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return response.status(500).json({ error: 'GEMINI_API_KEY is not set in Vercel.' });

  const image = typeof request.body?.image === 'string' ? request.body.image : '';
  const mime = typeof request.body?.mime === 'string' ? request.body.mime : 'image/jpeg';
  if (!image) return response.status(400).json({ error: 'No image received.' });
  if (image.length > MAX_BASE64_CHARS) return response.status(413).json({ error: 'Image is too large.' });
  if (!/^image\/(jpeg|png|webp)$/.test(mime)) return response.status(400).json({ error: 'Use a JPEG, PNG or WebP image.' });

  try {
    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          contents: [{ parts: [{ text: PROMPT }, { inline_data: { mime_type: mime, data: image } }] }],
          generationConfig: { temperature: 0 }
        })
      }
    );

    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = payload?.error?.message || `Google returned ${upstream.status}.`;
      return response.status(502).json({ error: message });
    }

    const parts = payload?.candidates?.[0]?.content?.parts || [];
    const text = parts.map(part => part.text || '').join('').trim();
    if (!text) return response.status(502).json({ error: 'The model returned no text.' });

    return response.status(200).json({ text, model: MODEL });
  } catch (error) {
    return response.status(502).json({ error: error instanceof Error ? error.message : 'Could not reach the model.' });
  }
};
