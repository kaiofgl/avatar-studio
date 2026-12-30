import { netRequest, base64ToBlob } from './platform';
import { getSetting } from '../db';

const BASE = 'https://generativelanguage.googleapis.com/v1beta';

export const IMAGE_MODELS = [
  { v: 'gemini-2.5-flash-image', l: 'Nano Banana (gemini-2.5-flash-image)' },
  { v: 'gemini-3-pro-image-preview', l: 'Nano Banana Pro (gemini-3-pro-image-preview)' },
];
export const VIDEO_MODELS = [
  { v: 'veo-3.1-generate-preview', l: 'Veo 3.1' },
  { v: 'veo-3.1-fast-generate-preview', l: 'Veo 3.1 Fast' },
  { v: 'veo-3.0-generate-001', l: 'Veo 3' },
  { v: 'veo-3.0-fast-generate-001', l: 'Veo 3 Fast' },
];

async function apiKey() {
  const key = await getSetting<string>('geminiKey', '');
  if (!key) throw new Error('Configure sua chave da API Gemini em Configurações.');
  return key;
}

function parseDataUrl(dataUrl: string) {
  const m = /^data:([^;]+);base64,(.*)$/.exec(dataUrl);
  if (!m) throw new Error('Imagem de referência inválida');
  return { mime: m[1], data: m[2] };
}

function apiError(status: number, text?: string) {
  try {
    const j = JSON.parse(text ?? '');
    return new Error(`API ${status}: ${j.error?.message ?? text}`);
  } catch {
    return new Error(`API ${status}: ${text?.slice(0, 300)}`);
  }
}

export const TEXT_MODEL = 'gemini-2.5-flash';

/** Texto com Gemini. `search: true` ativa o Google Search (grounding) para garimpar dados atuais da internet. */
export async function generateText(prompt: string, opts: { search?: boolean } = {}) {
  const key = await apiKey();
  const model = await getSetting('textModel', TEXT_MODEL);
  const body: Record<string, unknown> = { contents: [{ role: 'user', parts: [{ text: prompt }] }] };
  if (opts.search) body.tools = [{ google_search: {} }];
  const res = await netRequest({
    url: `${BASE}/models/${model}:generateContent`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw apiError(res.status, res.text);
  const json = JSON.parse(res.text ?? '{}');
  const cand = json.candidates?.[0];
  const text: string = (cand?.content?.parts ?? []).map((p: any) => p.text ?? '').join('');
  const sources: { title: string; url: string }[] = (cand?.groundingMetadata?.groundingChunks ?? [])
    .map((c: any) => c.web)
    .filter(Boolean)
    .map((w: any) => ({ title: w.title ?? w.uri, url: w.uri }));
  if (!text) throw new Error('Resposta vazia do Gemini');
  return { text, sources };
}

/** Extrai o primeiro bloco JSON de um texto (o grounding não permite responseMimeType JSON). */
export function extractJson<T>(text: string): T {
  const fenced = /```(?:json)?\s*([\s\S]*?)```/.exec(text);
  const raw = fenced ? fenced[1] : text;
  const start = raw.search(/[[{]/);
  const end = Math.max(raw.lastIndexOf('}'), raw.lastIndexOf(']'));
  if (start < 0 || end < 0) throw new Error('A IA não retornou JSON válido');
  return JSON.parse(raw.slice(start, end + 1));
}

/** Nano Banana: texto (+ imagens de referência opcionais) -> imagem */
export async function generateImage(prompt: string, opts: { refImages?: string[]; aspect?: string }) {
  const key = await apiKey();
  const model = await getSetting('imageModel', IMAGE_MODELS[0].v);
  const parts: unknown[] = [{ text: prompt }];
  for (const ref of opts.refImages ?? []) {
    const { mime, data } = parseDataUrl(ref);
    parts.push({ inline_data: { mime_type: mime, data } });
  }
  const body = {
    contents: [{ role: 'user', parts }],
    generationConfig: {
      responseModalities: ['IMAGE'],
      ...(opts.aspect ? { imageConfig: { aspectRatio: opts.aspect } } : {}),
    },
  };
  const res = await netRequest({
    url: `${BASE}/models/${model}:generateContent`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw apiError(res.status, res.text);
  const json = JSON.parse(res.text ?? '{}');
  const outParts: any[] = json.candidates?.[0]?.content?.parts ?? [];
  const img = outParts.find((p) => p.inlineData || p.inline_data);
  if (!img) {
    const reason = json.candidates?.[0]?.finishReason ?? json.promptFeedback?.blockReason ?? 'sem imagem na resposta';
    const txt = outParts.find((p) => p.text)?.text;
    throw new Error(`Nenhuma imagem gerada (${reason})${txt ? ': ' + txt : ''}`);
  }
  const d = img.inlineData ?? img.inline_data;
  return base64ToBlob(d.data, d.mimeType ?? d.mime_type ?? 'image/png');
}

/** VEO: inicia operação longa, faz polling e baixa o vídeo. */
export async function generateVideo(
  prompt: string,
  opts: { refImage?: string; aspect?: string; negative?: string; onStatus?: (s: string) => void; signal?: AbortSignal },
) {
  const key = await apiKey();
  const model = await getSetting('videoModel', VIDEO_MODELS[0].v);
  const instance: Record<string, unknown> = { prompt };
  if (opts.refImage) {
    const { mime, data } = parseDataUrl(opts.refImage);
    instance.image = { bytesBase64Encoded: data, mimeType: mime };
  }
  const parameters: Record<string, unknown> = { aspectRatio: opts.aspect ?? '9:16' };
  if (opts.negative) parameters.negativePrompt = opts.negative;

  opts.onStatus?.('Enviando para o VEO…');
  const start = await netRequest({
    url: `${BASE}/models/${model}:predictLongRunning`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({ instances: [instance], parameters }),
  });
  if (!start.ok) throw apiError(start.status, start.text);
  const op = JSON.parse(start.text ?? '{}');
  const name: string = op.name;
  if (!name) throw new Error('Operação não retornada pela API');

  const t0 = Date.now();
  for (;;) {
    if (opts.signal?.aborted) throw new Error('Cancelado');
    await new Promise((r) => setTimeout(r, 8000));
    const secs = Math.round((Date.now() - t0) / 1000);
    opts.onStatus?.(`Gerando vídeo… ${secs}s`);
    const poll = await netRequest({ url: `${BASE}/${name}`, headers: { 'x-goog-api-key': key } });
    if (!poll.ok) throw apiError(poll.status, poll.text);
    const j = JSON.parse(poll.text ?? '{}');
    if (j.error) throw new Error(j.error.message ?? 'Erro na geração');
    if (j.done) {
      const resp = j.response?.generateVideoResponse;
      const uri: string | undefined = resp?.generatedSamples?.[0]?.video?.uri;
      if (!uri) {
        const why = resp?.raiMediaFilteredReasons?.join('; ') ?? 'vídeo filtrado ou não gerado';
        throw new Error(why);
      }
      opts.onStatus?.('Baixando vídeo…');
      const dl = await netRequest({ url: uri, headers: { 'x-goog-api-key': key }, responseType: 'binary' });
      if (!dl.ok || !dl.base64) throw new Error(`Falha ao baixar vídeo (${dl.status})`);
      return base64ToBlob(dl.base64, 'video/mp4');
    }
    if (secs > 600) throw new Error('Tempo esgotado (10 min)');
  }
}
