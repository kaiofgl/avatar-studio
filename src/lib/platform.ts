// Camada de plataforma: Electron (via preload) ou navegador (para o futuro PWA).
interface DesktopBridge {
  isElectron: true;
  request(req: NetRequest): Promise<NetResponse>;
  saveFile(o: { defaultName: string; base64: string; filters?: { name: string; extensions: string[] }[] }): Promise<{ saved: boolean; filePath?: string }>;
  openFile(o: { filters?: { name: string; extensions: string[] }[] }): Promise<{ name: string; base64: string } | null>;
  openExternal(url: string): Promise<void>;
}

export interface NetRequest {
  url: string;
  method?: string;
  headers?: Record<string, string>;
  body?: string;
  responseType?: 'text' | 'binary';
}
export interface NetResponse {
  status: number;
  ok: boolean;
  contentType: string;
  text?: string;
  base64?: string;
}

declare global {
  interface Window { desktop?: DesktopBridge }
}

export const isElectron = () => !!window.desktop?.isElectron;

export async function netRequest(req: NetRequest): Promise<NetResponse> {
  if (window.desktop) return window.desktop.request(req);
  const res = await fetch(req.url, { method: req.method ?? 'GET', headers: req.headers, body: req.body });
  const contentType = res.headers.get('content-type') ?? '';
  if (req.responseType === 'binary') {
    const buf = await res.arrayBuffer();
    return { status: res.status, ok: res.ok, contentType, base64: arrayBufferToBase64(buf) };
  }
  return { status: res.status, ok: res.ok, contentType, text: await res.text() };
}

export function arrayBufferToBase64(buf: ArrayBuffer) {
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

export function base64ToBlob(b64: string, mime: string) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

export async function blobToBase64(blob: Blob) {
  return arrayBufferToBase64(await blob.arrayBuffer());
}

export function blobToDataURL(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
}

export async function saveBlob(blob: Blob, defaultName: string) {
  if (window.desktop) {
    const ext = defaultName.split('.').pop() ?? '';
    return window.desktop.saveFile({ defaultName, base64: await blobToBase64(blob), filters: [{ name: ext.toUpperCase(), extensions: [ext] }] });
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = defaultName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return { saved: true };
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
}
