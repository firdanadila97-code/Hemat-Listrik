import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const DEFAULT_N8N_WEBHOOK_URL =
  'https://automation-n8n.wvzy0c.easypanel.host/webhook/ecoadvisor-chat-webhook';

const ALLOWED_WEBHOOK_HOSTS = new Set([
  'automation-n8n.wvzy0c.easypanel.host',
]);

const FALLBACK_SYSTEM_INSTRUCTION = `Kamu adalah EcoBot, asisten virtual resmi dari EcoVolt Indonesia yang membantu pengguna seputar hemat energi, efisiensi listrik rumah tangga di Indonesia, energi terbarukan (Panel Surya Atap / PLTS & Turbin Angin Skala Mikro), dan produk teknologi hijau EcoVolt.

Informasi katalog EcoVolt Indonesia:
1. EcoVolt Smart LED Bulb 12W — Rp 89.000 (hemat daya hingga 85%, setara lampu pijar 80W, jadwal Wi-Fi, garansi 3 tahun).
2. EcoVolt Smart Wi-Fi Plug Pro — Rp 165.000 (stop kontak pintar Tipe F SNI, pantau watt & Rupiah real-time, cut-off otomatis daya standby, maks 3.680W, garansi 2 tahun).
3. Solar Panel Starter Kit 1.000 Wp — Rp 12.450.000 (2x panel monokristalin 500Wp efisiensi 22,4%, hybrid inverter 1.2kW Wi-Fi, produksi ~130–145 kWh/bulan, estimasi hemat ~Rp 245.000/bulan, garansi output 25 tahun).
4. EcoSense Smart AC Thermostat — Rp 549.000 (kontrol AC otomatis berbasis sensor suhu & kelembapan, mode Auto-Eco 25°C, kompatibel 98% AC split IR, estimasi hemat ~Rp 115.000/bulan).

Jawab selalu dalam Bahasa Indonesia yang ramah, ringkas (2–4 paragraf pendek atau poin seperlunya), praktis, dan relevan dengan kelistrikan rumah tangga Indonesia (tarif ~Rp 1.445/kWh, radiasi surya ~4,8 kWh/m²/hari).`;

function resolveN8nWebhookUrl(): string {
  const candidate = (process.env.N8N_WEBHOOK_URL || DEFAULT_N8N_WEBHOOK_URL).trim();
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error('INVALID_WEBHOOK_URL');
  }

  if (parsed.protocol !== 'https:') {
    throw new Error('INVALID_WEBHOOK_URL');
  }

  const hostname = parsed.hostname.toLowerCase();
  const isPrivateOrLoopback =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '::1' ||
    hostname === '169.254.169.254' ||
    hostname.startsWith('10.') ||
    hostname.startsWith('192.168.') ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(hostname);

  if (isPrivateOrLoopback) {
    throw new Error('INVALID_WEBHOOK_URL');
  }

  if (!process.env.N8N_WEBHOOK_URL && !ALLOWED_WEBHOOK_HOSTS.has(hostname)) {
    throw new Error('INVALID_WEBHOOK_URL');
  }

  return parsed.toString();
}

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

function extractReplyFromUnknown(value: unknown, depth = 0): string | null {
  if (depth > 4 || value == null) return null;

  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const extracted = extractReplyFromUnknown(item, depth + 1);
      if (extracted) return extracted;
    }
    return null;
  }

  if (typeof value === 'object') {
    const record = value as Record<string, unknown>;
    const priorityKeys = [
      'output',
      'reply',
      'response',
      'text',
      'message',
      'answer',
      'content',
      'result',
      'data',
    ];

    for (const key of priorityKeys) {
      if (key in record) {
        const extracted = extractReplyFromUnknown(record[key], depth + 1);
        if (extracted) return extracted;
      }
    }
  }

  return null;
}

function parseN8nResponse(rawBody: string, contentType: string): string | null {
  const trimmed = rawBody.trim();
  if (!trimmed) return null;

  if (
    contentType.includes('application/json') ||
    trimmed.startsWith('{') ||
    trimmed.startsWith('[')
  ) {
    try {
      const parsed: unknown = JSON.parse(trimmed);
      return extractReplyFromUnknown(parsed);
    } catch {
      return trimmed;
    }
  }

  return trimmed;
}

async function callN8nWebhook(
  webhookUrl: string,
  latestUserText: string,
  sessionId: string,
  history: ChatMessageInput[]
): Promise<
  | { ok: true; reply: string }
  | { ok: false; status: number; reason: string; hint?: string }
> {
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/plain;q=0.9',
      },
      body: JSON.stringify({
        action: 'sendMessage',
        chatInput: latestUserText,
        message: latestUserText,
        prompt: latestUserText,
        text: latestUserText,
        sessionId,
        session_id: sessionId,
        history,
        source: 'ecovolt-indonesia-web',
      }),
      signal: AbortSignal.timeout(45_000),
    });

    const contentType = response.headers.get('content-type') || '';
    const rawBody = await response.text();

    if (!response.ok) {
      // If n8n Webhook node was left on its default GET method, try GET once before failing
      if (
        response.status === 404 &&
        rawBody.includes('POST') &&
        rawBody.includes('not registered')
      ) {
        const getUrl = new URL(webhookUrl);
        getUrl.searchParams.set('chatInput', latestUserText);
        getUrl.searchParams.set('message', latestUserText);
        getUrl.searchParams.set('sessionId', sessionId);

        const getResponse = await fetch(getUrl.toString(), {
          method: 'GET',
          headers: { Accept: 'application/json, text/plain;q=0.9' },
          signal: AbortSignal.timeout(15_000),
        });

        if (getResponse.ok) {
          const getContentType = getResponse.headers.get('content-type') || '';
          const getRawBody = await getResponse.text();
          const getReply = parseN8nResponse(getRawBody, getContentType);
          if (getReply) {
            return { ok: true, reply: getReply };
          }
        }
      }

      if (response.status === 404 && rawBody.includes('not registered')) {
        return {
          ok: false,
          status: 404,
          reason: 'Webhook n8n belum aktif (404: ecoadvisor-chat-webhook belum terdaftar).',
          hint: 'Aktifkan toggle "Active" di pojok kanan atas editor workflow n8n Anda.',
        };
      }

      if (response.status >= 500) {
        let upstreamMsg = '';
        try {
          const parsedErr = JSON.parse(rawBody) as { message?: string };
          if (parsedErr?.message) upstreamMsg = parsedErr.message;
        } catch {
          // ignore non-JSON upstream body
        }

        return {
          ok: false,
          status: response.status,
          reason: `Workflow n8n mengalami error internal (HTTP ${response.status}${
            upstreamMsg ? `: ${upstreamMsg}` : ''
          }).`,
          hint: 'Buka tab Executions di dashboard n8n Anda untuk melihat node mana yang gagal (biasanya kredensial/kuota model AI, memori sesi, atau node Respond to Webhook).',
        };
      }

      return {
        ok: false,
        status: response.status,
        reason: `Webhook n8n merespons dengan status HTTP ${response.status}.`,
      };
    }

    const reply = parseN8nResponse(rawBody, contentType);
    if (!reply) {
      return {
        ok: false,
        status: 422,
        reason:
          'Webhook n8n berhasil dipanggil (HTTP 200), tetapi tidak mengembalikan teks balasan.',
        hint: 'Pastikan node "Respond to Webhook" di n8n mengirim JSON dengan field "output", "reply", atau "text".',
      };
    }

    return { ok: true, reply };
  } catch (err: unknown) {
    const errObj = err as { name?: string };
    if (errObj?.name === 'TimeoutError' || errObj?.name === 'AbortError') {
      return {
        ok: false,
        status: 408,
        reason: 'Waktu tunggu ke webhook n8n habis (timeout 45 detik).',
        hint: 'Periksa apakah workflow n8n berjalan terlalu lama atau belum mengembalikan respons.',
      };
    }
    return {
      ok: false,
      status: 422,
      reason: 'Server webhook n8n tidak dapat dijangkau saat ini.',
      hint: 'Periksa apakah instance n8n di Easypanel sedang berjalan.',
    };
  }
}

async function callGeminiFallback(history: ChatMessageInput[]): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const contents = history.map((m) => ({
    role: m.role,
    parts: [{ text: m.text }],
  }));

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents,
    config: {
      systemInstruction: FALLBACK_SYSTEM_INSTRUCTION,
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.LOW,
      },
    },
  });

  return response.text?.trim() || null;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    try {
      const { messages, sessionId } = req.body as {
        messages?: ChatMessageInput[];
        sessionId?: unknown;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({
          ok: false,
          error: 'Pesan tidak boleh kosong.',
        });
      }

      const sanitizedHistory = messages
        .slice(-14)
        .filter(
          (m) =>
            m &&
            (m.role === 'user' || m.role === 'model') &&
            typeof m.text === 'string' &&
            m.text.trim().length > 0
        )
        .map((m) => ({
          role: m.role,
          text: m.text.trim().slice(0, 2000),
        }));

      const latestUserMessage = [...sanitizedHistory]
        .reverse()
        .find((m) => m.role === 'user');

      if (!latestUserMessage) {
        return res.status(400).json({
          ok: false,
          error: 'Format pesan pengguna tidak valid.',
        });
      }

      const safeSessionId =
        typeof sessionId === 'string' && /^[a-zA-Z0-9_-]{4,80}$/.test(sessionId)
          ? sessionId
          : 'ecovolt-default-session';

      const webhookUrl = resolveN8nWebhookUrl();

      // 1. Always try the user's primary n8n webhook first
      const n8nResult = await callN8nWebhook(
        webhookUrl,
        latestUserMessage.text,
        safeSessionId,
        sanitizedHistory
      );

      if (n8nResult.ok) {
        return res.status(200).json({
          ok: true,
          reply: n8nResult.reply,
          provider: 'n8n',
        });
      }

      console.warn(
        `Primary n8n webhook failed (${n8nResult.status}): ${n8nResult.reason}`
      );

      // 2. Transparent real AI fallback (gemini-4-hydrogen) when GEMINI_API_KEY is available
      try {
        const fallbackReply = await callGeminiFallback(sanitizedHistory);
        if (fallbackReply) {
          return res.status(200).json({
            ok: true,
            reply: fallbackReply,
            provider: 'fallback-ai',
            notice: `${n8nResult.reason} Sementara dijawab oleh AI cadangan EcoBot dan akan otomatis kembali ke n8n saat workflow normal.`,
          });
        }
      } catch (fallbackErr) {
        console.error('Gemini fallback also failed:', fallbackErr);
      }

      // Use HTTP 422 instead of 502/504 so upstream reverse proxies do not replace our JSON with HTML error pages
      return res.status(422).json({
        ok: false,
        error: n8nResult.reason,
        hint: n8nResult.hint,
        upstreamStatus: n8nResult.status,
      });
    } catch (error: unknown) {
      const errObj = error as { message?: string };
      if (errObj?.message === 'INVALID_WEBHOOK_URL') {
        return res.status(400).json({
          ok: false,
          error: 'Konfigurasi URL webhook n8n tidak valid.',
        });
      }

      console.error('Unexpected error in /api/chat:', error);
      return res.status(422).json({
        ok: false,
        error:
          'Terjadi kendala saat memproses percakapan EcoBot. Silakan coba kembali.',
      });
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EcoVolt Indonesia server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
