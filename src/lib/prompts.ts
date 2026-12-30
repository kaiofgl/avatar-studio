import type { Avatar } from '../db';
import { PHOTO_STYLE_TEXT } from './options';

/* ------------------------------------------------------------------ */
/*  Identidade                                                          */
/* ------------------------------------------------------------------ */

const genderNoun = (a: Avatar) =>
  a.gender === 'female' ? 'woman' : a.gender === 'male' ? 'man' : 'androgynous person';
const pron = (a: Avatar) => (a.gender === 'female' ? 'she' : a.gender === 'male' ? 'he' : 'they');
const poss = (a: Avatar) => (a.gender === 'female' ? 'her' : a.gender === 'male' ? 'his' : 'their');
export const pronouns = (a: Avatar) => ({ subj: pron(a), poss: poss(a) });

const join = (parts: (string | undefined | false)[]) => parts.filter(Boolean).join(', ');

/** Descrição física completa e estável — o "DNA" do avatar, repetido em todo prompt para consistência. */
export function identityBlock(a: Avatar): string {
  if (a.kind === 'character') {
    return join([
      a.characterDesc?.trim() || 'a cute anthropomorphic character',
      'expressive big eyes, articulated mouth for lip-sync, small arms and legs',
      a.distinctive,
      a.renderStyle || 'high-quality Pixar-style 3D animation render',
    ]);
  }
  const hair = [a.hairLength, a.hairStyle, a.hairColor].filter(Boolean).join(' ');
  const eyes = `${a.eyeColor.replace(/ eyes$/, '')} ${a.eyeShape}`.trim();
  return join([
    `${/^(8|11|18)/.test(String(a.age)) ? 'an' : 'a'} ${a.age}-year-old ${a.ethnicity} ${genderNoun(a)}`,
    a.skinTone,
    a.faceShape,
    eyes,
    a.hairLength === 'shaved' ? 'shaved head' : hair,
    a.facialHair,
    join([a.height, a.bodyType]),
    a.gender !== 'male' ? a.makeup : '',
    a.distinctive,
  ]);
}

export function outfitText(a: Avatar, override?: string) {
  if (a.kind === 'character') return override?.trim() || a.signatureOutfit?.trim() || 'its signature accessories';
  return override?.trim() || a.signatureOutfit?.trim() || `${a.wardrobe} outfit`;
}

export function shortName(a: Avatar) {
  return a.name?.trim() || 'the character';
}

const CONSISTENCY =
  'Keep the exact same face, facial proportions, skin tone, eye color, hairstyle and distinguishing marks across every image — this is the same recurring character.';
const REF_CONSISTENCY =
  'Use the attached reference image as the identity source: preserve the exact same face, bone structure, skin tone, eyes, hair and distinguishing marks. Do not alter the person\'s identity.';

const AVOID_IMAGE =
  'Avoid: plastic or airbrushed skin, AI-generated look, overly perfect symmetry, glossy CGI render, oversaturated colors, HDR glow, perfect studio hair, model-like posing, extra fingers, distorted hands, asymmetrical eyes, cartoon look, text, watermarks, logos, duplicated people.';

/** Bloco extra de realismo para humanos — faz a foto parecer de uma pessoa comum, não de IA. */
export const REALISM =
  'Realism: an ordinary real person, not a model. Natural skin texture with visible pores, fine lines, slight redness and small blemishes; natural asymmetry in the face; a few stray hairs; real fabric wrinkles and lint; believable everyday environment with normal clutter; true-to-life colors and imperfect, natural lighting. It must be indistinguishable from a real photo posted on social media.';

const realismFor = (a: Avatar) => (a.kind === 'character' ? '' : REALISM);

/* ------------------------------------------------------------------ */
/*  Visualizações (Nano Banana)                                         */
/* ------------------------------------------------------------------ */

export interface ViewDef {
  id: string;
  label: string;
  group: 'Base' | 'Ângulos' | 'Corpo' | 'Folhas' | 'Social';
  aspect: string;
  shot: (a: Avatar) => string;
}

export const VIEWS: ViewDef[] = [
  {
    id: 'front', label: 'Rosto frontal (master)', group: 'Base', aspect: '3:4',
    shot: (a) => `Head-and-shoulders portrait, facing the camera straight on, neutral relaxed expression, eyes looking into the lens, wearing ${outfitText(a)}. Standing in front of a plain, slightly textured light wall at home, soft daylight from a nearby window, face fully visible and evenly lit, like a casual phone photo for a document or profile. This is the master identity reference.`,
  },
  {
    id: 'smile', label: 'Sorriso natural', group: 'Base', aspect: '3:4',
    shot: () => `Close-up portrait, genuine warm smile showing teeth, slight head tilt, looking at camera, soft natural light, blurred neutral background.`,
  },
  {
    id: 'three-quarter', label: '3/4 esquerda', group: 'Ângulos', aspect: '3:4',
    shot: (a) => `Three-quarter view portrait, head turned 45 degrees to the left, ${poss(a)} eyes toward the camera, chest-up framing, neutral background.`,
  },
  {
    id: 'three-quarter-r', label: '3/4 direita', group: 'Ângulos', aspect: '3:4',
    shot: () => `Three-quarter view portrait, head turned 45 degrees to the right, chest-up framing, neutral background.`,
  },
  {
    id: 'profile-l', label: 'Perfil esquerdo', group: 'Ângulos', aspect: '3:4',
    shot: () => `Strict side profile facing left (90 degrees), showing the full silhouette of the nose, lips, chin and ear, chest-up framing, plain background.`,
  },
  {
    id: 'profile-r', label: 'Perfil direito', group: 'Ângulos', aspect: '3:4',
    shot: () => `Strict side profile facing right (90 degrees), chest-up framing, plain background.`,
  },
  {
    id: 'back', label: 'Costas', group: 'Ângulos', aspect: '3:4',
    shot: () => `View from behind, back of the head and shoulders, showing the full hairstyle from the back, plain background.`,
  },
  {
    id: 'low-angle', label: 'Ângulo baixo', group: 'Ângulos', aspect: '9:16',
    shot: () => `Low-angle shot from below looking up, confident pose, sky or ceiling in the background.`,
  },
  {
    id: 'full-front', label: 'Corpo inteiro frontal', group: 'Corpo', aspect: '9:16',
    shot: (a) => `Full-body shot from head to toe, standing naturally facing the camera, arms relaxed, wearing ${outfitText(a)} and matching shoes. Plain studio background, the whole body visible including feet.`,
  },
  {
    id: 'full-walk', label: 'Corpo inteiro andando', group: 'Corpo', aspect: '9:16',
    shot: (a) => `Full-body shot walking toward the camera on a city sidewalk, natural mid-stride, wearing ${outfitText(a)}, candid street-style photo.`,
  },
  {
    id: 'sitting', label: 'Sentado(a)', group: 'Corpo', aspect: '4:5',
    shot: () => `Seated on a simple chair, relaxed posture, hands resting naturally, medium shot, neutral background.`,
  },
  {
    id: 'turnaround', label: 'Turnaround (frente/lado/costas)', group: 'Folhas', aspect: '16:9',
    shot: (a) => `Character reference turnaround sheet: the same person shown four times side by side in a row — front view, left profile, right profile and back view — full body, identical outfit (${outfitText(a)}), identical neutral pose, evenly lit on a clean white background. Consistent scale for every view.`,
  },
  {
    id: 'expressions', label: 'Folha de expressões', group: 'Folhas', aspect: '1:1',
    shot: () => `Expression sheet: a 3x3 grid of head-and-shoulders portraits of the same person with different expressions — neutral, big smile, laughing, surprised, thinking, skeptical, sad, excited, winking. Same lighting and plain background in every cell.`,
  },
  {
    id: 'outfits', label: 'Variações de roupa', group: 'Folhas', aspect: '16:9',
    shot: (a) => `Outfit lookbook: the same person shown three times side by side, full body, wearing three different outfits in a ${a.wardrobe} style — one casual, one going-out, one cozy at home. Same face and hair in every look, white background.`,
  },
  {
    id: 'selfie', label: 'Selfie com celular', group: 'Social', aspect: '9:16',
    shot: (a) => `Casual front-camera selfie held at arm's length, slight wide-angle distortion, ${a.homeSetting || 'cozy bedroom'} in the background, natural daylight, relaxed smile.`,
  },
  {
    id: 'mirror', label: 'Selfie no espelho', group: 'Social', aspect: '9:16',
    shot: (a) => `Mirror selfie holding a smartphone in front of a full-length mirror, wearing ${outfitText(a)}, bedroom setting, natural light, outfit-check pose.`,
  },
  {
    id: 'profile-pic', label: 'Foto de perfil', group: 'Social', aspect: '1:1',
    shot: () => `Friendly social-media profile picture, head and shoulders, centered, soft smile, clean softly blurred background with pleasant colors, well lit.`,
  },
  {
    id: 'car', label: 'Vlog no carro', group: 'Social', aspect: '9:16',
    shot: () => `Sitting in the driver's seat of a parked car, seatbelt on, filming with the phone mounted on the dashboard, daylight through the windows, talking to camera.`,
  },
  {
    id: 'cafe', label: 'Café / rua', group: 'Social', aspect: '4:5',
    shot: () => `Sitting at an outdoor café table holding an iced coffee, candid laugh looking slightly off camera, warm afternoon light.`,
  },
];

const CHARACTER_STYLE =
  'vibrant colors, soft global illumination, subsurface scattering, tactile glossy textures, cinematic shallow depth of field, highly detailed, expressive cartoon facial animation';

function styleFor(a: Avatar, override?: string) {
  if (a.kind === 'character') return `${a.renderStyle || 'high-quality Pixar-style 3D animation render'}, ${CHARACTER_STYLE}`;
  return PHOTO_STYLE_TEXT[override || a.photoStyle] ?? PHOTO_STYLE_TEXT.ugc;
}

export interface ImagePromptOpts {
  useRef: boolean;
  outfit?: string;
  extra?: string;
  styleOverride?: string;
}

export function buildViewPrompt(a: Avatar, view: ViewDef, opts: ImagePromptOpts): string {
  const style = styleFor(a, opts.styleOverride);
  const subject = opts.useRef
    ? `The person from the reference image (${identityBlock(a)}).`
    : `${a.kind === 'character' ? 'Image' : 'Photorealistic image'} of ${shortName(a)}, ${identityBlock(a)}.`;
  return [
    subject,
    view.shot({ ...a, signatureOutfit: opts.outfit || a.signatureOutfit }),
    opts.extra?.trim(),
    `Style: ${style}.`,
    realismFor(a),
    opts.useRef ? REF_CONSISTENCY : CONSISTENCY,
    `Aspect ratio ${view.aspect}.`,
    AVOID_IMAGE,
  ]
    .filter(Boolean)
    .join('\n\n');
}

export function buildFreeImagePrompt(a: Avatar, scene: string, opts: ImagePromptOpts & { aspect: string }) {
  const style = styleFor(a, opts.styleOverride);
  return [
    opts.useRef
      ? `The person from the reference image (${identityBlock(a)}).`
      : `${a.kind === 'character' ? 'Image' : 'Photorealistic image'} of ${shortName(a)}, ${identityBlock(a)}.`,
    `Wearing ${outfitText(a, opts.outfit)}.`,
    scene.trim(),
    `Style: ${style}.`,
    realismFor(a),
    opts.useRef ? REF_CONSISTENCY : CONSISTENCY,
    `Aspect ratio ${opts.aspect}.`,
    AVOID_IMAGE,
  ].filter(Boolean).join('\n\n');
}

/* ------------------------------------------------------------------ */
/*  VEO                                                                 */
/* ------------------------------------------------------------------ */

export interface VeoScene {
  template: string;
  setting: string;
  action: string;
  dialogue: string;
  camera: string;
  lighting: string;
  mood: string;
  audio: string;
  outfit: string;
  aspect: string;
  duration: number;
  product?: string;
  noSubtitles: boolean;
}

export interface VeoTemplate {
  id: string;
  label: string;
  setting: string;
  action: string;
  camera: string;
  lighting: string;
  mood: string;
  audio: string;
  dialogueHint: string;
}

export const VEO_TEMPLATES: VeoTemplate[] = [
  {
    id: 'talking-head', label: 'Talking head (fala p/ câmera)',
    setting: 'a tidy, cozy bedroom with warm decor and a softly blurred background',
    action: 'sits facing the phone camera and talks directly to the viewer with natural hand gestures, occasional small head movements and genuine facial expressions',
    camera: 'static handheld smartphone selfie framing, chest-up, very subtle natural hand shake',
    lighting: 'soft natural daylight from a window on the side',
    mood: 'authentic, relatable, conversational',
    audio: 'quiet room tone, no background music',
    dialogueHint: 'Gente, preciso contar uma coisa pra vocês...',
  },
  {
    id: 'ugc-review', label: 'Review de produto (UGC)',
    setting: 'a bright bathroom counter / bedroom vanity',
    action: 'holds the product up close to the camera, shows the label, then demonstrates using it while talking enthusiastically',
    camera: 'handheld selfie framing, slight push-in when showing the product',
    lighting: 'bright natural daylight',
    mood: 'honest, excited, trustworthy',
    audio: 'subtle room ambience, product sounds (cap clicking, packaging)',
    dialogueHint: 'Eu tava cética, mas olha o resultado depois de uma semana...',
  },
  {
    id: 'unboxing', label: 'Unboxing',
    setting: 'a clean desk with a neutral background',
    action: 'opens a delivery box, pulls out the item, reacts with surprise and shows it to the camera',
    camera: 'overhead-to-front hybrid angle, handheld, quick natural reframing',
    lighting: 'soft daylight with a warm lamp',
    mood: 'curious, excited',
    audio: 'cardboard tearing, paper rustling, light room tone',
    dialogueHint: 'Chegou! Bora abrir junto comigo?',
  },
  {
    id: 'grwm', label: 'GRWM (arrume-se comigo)',
    setting: 'a vanity mirror area with ring light, makeup and skincare products on the table',
    action: 'applies skincare/makeup while chatting casually with the camera between steps',
    camera: 'static phone on a tripod, chest-up framing, slightly high angle',
    lighting: 'ring light catchlights in the eyes mixed with window light',
    mood: 'cozy, intimate, chatty',
    audio: 'soft lo-fi background ambience, brushes and product sounds',
    dialogueHint: 'Se arruma comigo que hoje eu vou contar como foi aquele encontro...',
  },
  {
    id: 'vlog-walk', label: 'Vlog andando na rua',
    setting: 'a sunny tree-lined city street with shops and people passing in the background',
    action: 'walks toward the camera holding the phone at arm\'s length, talking casually and glancing around',
    camera: 'handheld selfie walking shot, natural bobbing motion, slight wide angle',
    lighting: 'golden-hour sunlight',
    mood: 'spontaneous, light, carefree',
    audio: 'city ambience, distant traffic, footsteps, light wind on the mic',
    dialogueHint: 'Saí pra resolver umas coisas e vocês não vão acreditar no que aconteceu',
  },
  {
    id: 'car', label: 'Desabafo no carro',
    setting: 'the driver\'s seat of a parked car',
    action: 'talks to the phone mounted on the dashboard, seatbelt on, expressive and candid',
    camera: 'static dashboard-mounted phone, medium close-up',
    lighting: 'daylight through the windshield with soft shadows',
    mood: 'candid, storytelling',
    audio: 'muffled outside traffic, car interior acoustics',
    dialogueHint: 'Gente, eu preciso desabafar sobre uma coisa que aconteceu hoje',
  },
  {
    id: 'kitchen', label: 'Receita / cozinha',
    setting: 'a modern home kitchen with ingredients on the counter',
    action: 'prepares a simple recipe step by step, showing ingredients to the camera and tasting at the end',
    camera: 'phone on a tripod, medium shot, occasional close-up insert of the food',
    lighting: 'bright daylight from a kitchen window',
    mood: 'homey, satisfying',
    audio: 'sizzling pan, chopping on a wooden board, light room tone',
    dialogueHint: 'Receita de 5 minutos que salvou minha semana',
  },
  {
    id: 'gym', label: 'Academia / treino',
    setting: 'a modern gym with equipment and mirrors',
    action: 'performs an exercise with good form, then turns to the camera to explain a quick tip',
    camera: 'phone propped on the floor, low angle, full body then talks close',
    lighting: 'cool gym overhead lighting',
    mood: 'motivational, energetic',
    audio: 'gym ambience, weights clanking, faint background music',
    dialogueHint: 'Erro que todo mundo comete nesse exercício',
  },
  {
    id: 'pov', label: 'POV / storytime',
    setting: 'a living room couch with cushions and plants',
    action: 'sits cross-legged on the couch, leans toward the camera telling a story with dramatic pauses and reactions',
    camera: 'handheld selfie, close-up, small reframes on reactions',
    lighting: 'warm evening lamp light',
    mood: 'intriguing, funny, dramatic',
    audio: 'quiet home ambience',
    dialogueHint: 'POV: você descobre que...',
  },
  {
    id: 'tutorial', label: 'Tutorial / dica rápida',
    setting: 'a home office desk with a laptop and plants',
    action: 'explains a quick tip while pointing at the laptop screen and counting steps on fingers',
    camera: 'static tripod, medium shot, subtle slow push-in',
    lighting: 'soft key light and window fill',
    mood: 'clear, helpful, confident',
    audio: 'keyboard clicks, quiet room tone',
    dialogueHint: '3 dicas que eu queria ter sabido antes',
  },
  {
    id: 'podcast', label: 'Corte de podcast',
    setting: 'a small podcast studio with acoustic panels, a professional microphone on a boom arm',
    action: 'speaks passionately into the microphone, gesturing, as if answering an interview question',
    camera: 'static medium close-up from a slight side angle, shallow depth of field',
    lighting: 'warm moody practical lights with a soft key',
    mood: 'insightful, intimate',
    audio: 'clean close-mic voice, subtle studio room tone',
    dialogueHint: 'A verdade que ninguém te conta sobre...',
  },
  {
    id: 'reaction', label: 'Reação',
    setting: 'a bedroom with LED strip lights in the background',
    action: 'watches something on the phone, reacts with surprise, then looks at the camera and comments',
    camera: 'handheld selfie close-up',
    lighting: 'phone screen glow plus soft ambient light',
    mood: 'playful, surprised',
    audio: 'quiet room tone',
    dialogueHint: 'Não acredito que isso é real',
  },
];

/** Veo 3 gera ~8s por clipe: em média 2,3–2,7 palavras/seg em PT. */
export const WORDS_PER_CLIP = 20;

export function buildVeoPrompt(a: Avatar, s: VeoScene, opts: { useRef: boolean; language: string; accent: string; voice: string }) {
  const p = pronouns(a);
  const lines: string[] = [];
  lines.push(
    opts.useRef
      ? `The person from the reference image — ${identityBlock(a)} — wearing ${outfitText(a, s.outfit)}.`
      : `${shortName(a)}: ${identityBlock(a)}, wearing ${outfitText(a, s.outfit)}.`,
  );
  lines.push(`Setting: ${s.setting}.`);
  lines.push(`Action: ${p.subj.charAt(0).toUpperCase() + p.subj.slice(1)} ${s.action}${s.product ? `, featuring ${s.product}` : ''}.`);
  if (s.dialogue.trim()) {
    lines.push(
      `Dialogue: ${p.subj} says in ${opts.language} with a ${opts.accent}, ${opts.voice}, lips perfectly synced: "${s.dialogue.trim()}"`,
    );
  } else {
    lines.push('No dialogue.');
  }
  lines.push(`Camera: ${s.camera}.`);
  lines.push(`Lighting: ${s.lighting}.`);
  lines.push(`Mood: ${s.mood}.`);
  lines.push(`Audio: ${s.audio}.`);
  lines.push(
    a.kind === 'character'
      ? `Style: ${styleFor(a)}, exaggerated emotional expressions, mouth movements perfectly synced to the dialogue, ${s.aspect} ${s.aspect === '9:16' ? 'vertical' : ''} format, ${s.duration} seconds.`
      : `Style: photorealistic, looks like genuine smartphone footage filmed by a real creator, natural unretouched skin texture with pores, realistic micro-expressions, natural blinking and breathing, slight handheld camera shake, ordinary real-life environment, not polished or cinematic, ${s.aspect} ${s.aspect === '9:16' ? 'vertical' : ''} format, ${s.duration} seconds.`,
  );
  if (s.noSubtitles) lines.push('No subtitles, no captions, no on-screen text, no watermarks, no music unless specified.');
  return lines.join('\n');
}

export function buildVeoJson(a: Avatar, s: VeoScene, opts: { useRef: boolean; language: string; accent: string; voice: string }) {
  const p = pronouns(a);
  const obj = {
    shot: { composition: s.camera, aspect_ratio: s.aspect, duration_seconds: s.duration, look: 'photorealistic smartphone UGC footage' },
    subject: {
      name: shortName(a),
      identity: identityBlock(a),
      wardrobe: outfitText(a, s.outfit),
      reference_image: opts.useRef ? 'use attached image as exact identity reference' : undefined,
    },
    scene: { location: s.setting, lighting: s.lighting, mood: s.mood },
    action: `${p.subj} ${s.action}${s.product ? `, featuring ${s.product}` : ''}`,
    dialogue: s.dialogue.trim()
      ? { language: opts.language, accent: opts.accent, voice: opts.voice, line: s.dialogue.trim(), lip_sync: 'exact' }
      : null,
    audio: s.audio,
    constraints: s.noSubtitles ? ['no subtitles', 'no on-screen text', 'no watermark'] : [],
  };
  return JSON.stringify(obj, null, 2);
}

/** Divide um roteiro longo em falas de ~8s para gerar vários clipes com o mesmo avatar. */
export function splitScript(script: string, maxWords = WORDS_PER_CLIP): string[] {
  const sentences = script
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?…])\s+/)
    .map((x) => x.trim())
    .filter(Boolean);
  const clips: string[] = [];
  let cur: string[] = [];
  const count = (arr: string[]) => arr.join(' ').split(' ').filter(Boolean).length;
  for (const s of sentences) {
    const words = s.split(' ');
    if (words.length > maxWords) {
      if (cur.length) { clips.push(cur.join(' ')); cur = []; }
      for (let i = 0; i < words.length; i += maxWords) clips.push(words.slice(i, i + maxWords).join(' '));
      continue;
    }
    if (count([...cur, s]) > maxWords && cur.length) {
      clips.push(cur.join(' '));
      cur = [];
    }
    cur.push(s);
  }
  if (cur.length) clips.push(cur.join(' '));
  return clips;
}
