import Dexie, { type Table } from 'dexie';

export type Gender = 'female' | 'male' | 'nonbinary';
export type PhotoStyle = 'ugc' | 'lifestyle' | 'editorial' | 'studio' | 'cinematic' | 'selfie' | 'mirror' | 'friend' | 'flash' | 'webcam' | 'digicam';

export type AvatarKind = 'human' | 'character';

export interface Avatar {
  id: string;
  name: string;
  kind?: AvatarKind;        // 'character' = fruta, objeto, bicho, criatura (3D estilizado)
  characterDesc?: string;   // descrição visual do personagem não-humano (EN)
  renderStyle?: string;     // estilo de render (ex.: Pixar-style 3D)
  gender: Gender;
  age: number;
  ethnicity: string;
  skinTone: string;
  faceShape: string;
  eyeColor: string;
  eyeShape: string;
  hairColor: string;
  hairLength: string;
  hairStyle: string;
  facialHair: string;
  bodyType: string;
  height: string;
  distinctive: string;     // sinais, sardas, tatuagens (texto livre em EN ou PT)
  makeup: string;
  wardrobe: string;        // estilo de roupa
  signatureOutfit: string; // roupa padrão (texto livre)
  niche: string;
  personality: string[];
  voiceTone: string;
  accent: string;
  language: string;        // idioma das falas (ex: pt-BR)
  homeSetting: string;     // cenário padrão
  photoStyle: PhotoStyle;
  refImage?: string;       // dataURL da imagem de referência
  coverMediaId?: string;
  notes: string;
  favorite: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface PromptEntry {
  id: string;
  kind: 'image' | 'video';
  avatarId?: string;
  title: string;
  prompt: string;
  favorite: boolean;
  createdAt: number;
}

export interface Media {
  id: string;
  avatarId?: string;
  kind: 'image' | 'video';
  mime: string;
  blob: Blob;
  prompt: string;
  label: string;
  createdAt: number;
}

/** Trend garimpada da internet pelo Radar (Gemini + Google Search). */
export interface ScoutedTrend {
  id: string;
  name: string;
  summary: string;
  whyViral: string;
  format: string;
  hook: string;
  imagePrompt: string;
  videoPrompt: string;
  hashtags: string[];
  sources: { title: string; url: string }[];
  query: string;
  favorite: boolean;
  createdAt: number;
}

export interface Setting {
  key: string;
  value: unknown;
}

class AppDB extends Dexie {
  avatars!: Table<Avatar, string>;
  prompts!: Table<PromptEntry, string>;
  media!: Table<Media, string>;
  settings!: Table<Setting, string>;
  trends!: Table<ScoutedTrend, string>;

  constructor() {
    super('avatar-studio');
    this.version(1).stores({
      avatars: 'id, name, gender, niche, favorite, updatedAt',
      prompts: 'id, kind, avatarId, favorite, createdAt',
      media: 'id, avatarId, kind, createdAt',
      settings: 'key',
    });
    this.version(2).stores({
      trends: 'id, favorite, createdAt',
    });
  }
}

export const db = new AppDB();

export const uid = () =>
  (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36));

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  const s = await db.settings.get(key);
  return (s?.value as T) ?? fallback;
}

export async function setSetting(key: string, value: unknown) {
  await db.settings.put({ key, value });
}

export async function savePrompt(entry: Omit<PromptEntry, 'id' | 'createdAt' | 'favorite'>) {
  const e: PromptEntry = { ...entry, id: uid(), createdAt: Date.now(), favorite: false };
  await db.prompts.add(e);
  return e;
}
