import { GoogleGenAI } from '@google/genai';
import type { IncomingMessage, ServerResponse } from 'http';

interface VercelRequest extends IncomingMessage {
  body?: {
    text?: unknown;
    style?: unknown;
  };
  method?: string;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

const ttsCache = new Map<string, string>();
const MAX_CACHE_ITEMS = 40;

async function readJsonBody(req: VercelRequest): Promise<{ text?: unknown; style?: unknown }> {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  return JSON.parse(raw) as { text?: unknown; style?: unknown };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = await readJsonBody(req);
    const rawText = typeof body.text === 'string' ? body.text.trim() : '';
    const style =
      typeof body.style === 'string' && body.style.trim()
        ? body.style.trim()
        : 'Penyiar dokumenter geografi dan berita televisi perempuan Indonesia yang hangat, jernih, artikulatif, berwibawa, dengan tempo sedang dan intonasi alami.';

    if (!rawText) {
      return res.status(400).json({ error: 'Teks narasi tidak boleh kosong.' });
    }
    if (rawText.length > 1500) {
      return res.status(400).json({ error: 'Teks narasi terlalu panjang (maksimal 1500 karakter).' });
    }

    const cacheKey = `${style}::${rawText}`;
    const cached = ttsCache.get(cacheKey);
    if (cached) {
      return res.status(200).json({ audioBase64: cached, mimeType: 'audio/wav', cached: true });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY belum ditambahkan di Environment Variables Vercel.',
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: rawText,
              speechMetadata: {
                style,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      return res.status(502).json({
        error: 'Layanan suara tidak mengembalikan data audio. Silakan coba lagi.',
      });
    }

    if (ttsCache.size >= MAX_CACHE_ITEMS) {
      const oldestKey = ttsCache.keys().next().value;
      if (oldestKey) ttsCache.delete(oldestKey);
    }
    ttsCache.set(cacheKey, base64Audio);

    return res.status(200).json({
      audioBase64: base64Audio,
      mimeType: 'audio/wav',
      cached: false,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Terjadi kesalahan saat membuat suara penyiar.';
    const status =
      message.includes('429') || message.includes('RESOURCE_EXHAUSTED') ? 429 : 500;
    return res.status(status).json({ error: message });
  }
}
