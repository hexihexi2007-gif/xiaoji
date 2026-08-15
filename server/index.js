import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const isProduction = process.argv.includes('--production') || process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 5173);
const app = express();

app.use(express.json({ limit: '20mb' }));

function hasApiKey() {
  const apiKey = process.env.XIAOJI_API_KEY;
  return Boolean(apiKey && !apiKey.includes('your-key-here'));
}

function makeDemoPoster({ prompt, size, model }) {
  const [width, height] = String(size || '1024x1792')
    .split('x')
    .map((value) => Number(value) || 1024);
  const ratioText = width === height ? '1:1' : width > height ? '16:9' : '9:16';
  const title = prompt?.trim()?.slice(0, 24) || '海报灵感稿';
  const subtitle = prompt?.trim()?.slice(24, 58) || '等待接入密钥后生成真实作品';
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#111827"/>
          <stop offset="48%" stop-color="#2563eb"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="18%" r="68%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity=".38"/>
          <stop offset="65%" stop-color="#ffffff" stop-opacity=".05"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
        <filter id="shadow">
          <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#020617" flood-opacity=".32"/>
        </filter>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg)"/>
      <rect width="100%" height="100%" fill="url(#glow)"/>
      <g opacity=".2">
        <circle cx="${width * 0.18}" cy="${height * 0.2}" r="${Math.min(width, height) * 0.22}" fill="#93c5fd"/>
        <circle cx="${width * 0.88}" cy="${height * 0.77}" r="${Math.min(width, height) * 0.28}" fill="#fbbf24"/>
      </g>
      <g filter="url(#shadow)">
        <rect x="${width * 0.11}" y="${height * 0.12}" width="${width * 0.78}" height="${height * 0.76}" rx="28" fill="#ffffff" fill-opacity=".12" stroke="#ffffff" stroke-opacity=".32"/>
      </g>
      <text x="${width * 0.15}" y="${height * 0.22}" fill="#dbeafe" font-family="Arial, 'Microsoft YaHei', sans-serif" font-size="${Math.max(18, width * 0.026)}" letter-spacing="4">POSTER WORKSHOP</text>
      <text x="${width * 0.15}" y="${height * 0.36}" fill="#ffffff" font-family="Arial, 'Microsoft YaHei', sans-serif" font-weight="800" font-size="${Math.max(34, width * 0.085)}">
        ${escapeXml(title)}
      </text>
      <foreignObject x="${width * 0.15}" y="${height * 0.41}" width="${width * 0.68}" height="${height * 0.18}">
        <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Arial,'Microsoft YaHei',sans-serif;color:#e0f2fe;font-size:${Math.max(18, width * 0.033)}px;line-height:1.45;font-weight:600;">
          ${escapeXml(subtitle)}
        </div>
      </foreignObject>
      <rect x="${width * 0.15}" y="${height * 0.68}" width="${width * 0.34}" height="4" fill="#fbbf24"/>
      <text x="${width * 0.15}" y="${height * 0.76}" fill="#f8fafc" font-family="Arial, 'Microsoft YaHei', sans-serif" font-size="${Math.max(16, width * 0.025)}">DEMO RESULT · ${ratioText}</text>
      <text x="${width * 0.15}" y="${height * 0.81}" fill="#bfdbfe" font-family="Arial, 'Microsoft YaHei', sans-serif" font-size="${Math.max(13, width * 0.018)}">model: ${escapeXml(model || 'gpt-image-2')}</text>
    </svg>`;

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function imageUrlFromPayload(payload) {
  const item = payload?.data?.[0] || payload;
  if (item?.url) return item.url;
  if (item?.image_url) return item.image_url;
  if (item?.b64_json) return `data:image/png;base64,${item.b64_json}`;
  if (payload?.url) return payload.url;
  if (payload?.b64_json) return `data:image/png;base64,${payload.b64_json}`;
  return null;
}

function taskIdFromPayload(payload) {
  const item = payload?.data?.[0] || payload;
  return item?.task_id || item?.id || payload?.task_id || payload?.id || null;
}

async function readUpstreamJson(response) {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return {
      error: {
        message: `Upstream returned non-JSON content: ${text.slice(0, 240)}`
      }
    };
  }
}

function upstreamErrorMessage(payload, fallback) {
  return payload?.error?.message || payload?.message || payload?.error || fallback || 'Upstream request failed';
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function pollImageTask({ baseUrl, taskId, apiKey, timeoutMs = 15 * 60 * 1000, intervalMs = 3000 }) {
  const startedAt = Date.now();
  for (;;) {
    const response = await fetch(`${baseUrl.replace(/\/$/, '')}/images/generations/${encodeURIComponent(taskId)}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${apiKey}`
      }
    });
    const payload = await readUpstreamJson(response);
    if (!response.ok) {
      throw new Error(upstreamErrorMessage(payload, `Query task failed: HTTP ${response.status}`));
    }

    const url = imageUrlFromPayload(payload);
    if (url) return { url, payload };

    if (payload?.status === 'failed') {
      throw new Error(upstreamErrorMessage(payload, 'Image generation task failed'));
    }

    if (Date.now() - startedAt > timeoutMs) {
      throw new Error('Image generation did not finish within 15 minutes. Please try again later.');
    }

    await sleep(intervalMs);
  }
}

app.post('/api/generate-image', async (req, res) => {
  const { prompt, size = '1024x1792', model } = req.body || {};
  if (!prompt || !String(prompt).trim()) {
    return res.status(400).json({ error: { message: '请先输入海报 prompt' } });
  }

  const apiKey = process.env.XIAOJI_API_KEY;
  const baseUrl = process.env.XIAOJI_BASE_URL || 'https://xiaoji.baziapi.site/v1';
  const imageModel = model || process.env.XIAOJI_IMAGE_MODEL || 'gpt-image-2';

  if (!hasApiKey()) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    return res.json({
      demo: true,
      url: makeDemoPoster({ prompt, size, model: imageModel }),
      request: {
        endpoint: `${baseUrl}/images/generations`,
        body: { model: imageModel, prompt, size, n: 1, response_format: 'url' }
      }
    });
  }

  try {
    const upstream = await fetch(`${baseUrl.replace(/\/$/, '')}/images/generations`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: imageModel,
        prompt,
        size,
        n: 1,
        response_format: 'url'
      })
    });
    const payload = await readUpstreamJson(upstream);

    if (!upstream.ok) {
      return res.status(upstream.status).json(payload);
    }

    let url = imageUrlFromPayload(payload);
    let raw = payload;
    const taskId = taskIdFromPayload(payload);

    if (!url && taskId) {
      const completed = await pollImageTask({ baseUrl, taskId, apiKey });
      url = completed.url;
      raw = completed.payload;
    }
    if (!url) {
      return res.status(502).json({ error: { message: '上游已响应，但没有返回图片 URL 或 b64_json' }, raw: payload });
    }

    return res.json({ demo: false, url, raw, taskId });
  } catch (error) {
    return res.status(500).json({ error: { message: error?.message || '生成请求失败' } });
  }
});

app.get('/api/config', (_req, res) => {
  res.json({
    hasApiKey: hasApiKey(),
    baseUrl: process.env.XIAOJI_BASE_URL || 'https://xiaoji.baziapi.site/v1',
    imageModel: process.env.XIAOJI_IMAGE_MODEL || 'gpt-image-2'
  });
});

if (isProduction) {
  app.use(express.static(path.join(root, 'dist')));
  app.get('*', (_req, res) => res.sendFile(path.join(root, 'dist', 'index.html')));
} else {
  const vite = await createViteServer({
    root,
    server: { middlewareMode: true },
    appType: 'spa'
  });
  app.use(vite.middlewares);
}

app.listen(port, () => {
  console.log(`Poster clone running at http://localhost:${port}`);
});
