import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Dice5, Image as ImageIcon, Save, Upload, Video, X } from 'lucide-react';
import { db, type Avatar, type Gender } from '../db';
import { blankAvatar, randomAvatar, randomElder } from '../lib/avatarFactory';
import * as O from '../lib/options';
import { identityBlock } from '../lib/prompts';
import { Button, Chips, Field, PromptBox, Select, toast } from '../components/ui';
import { useNav } from '../nav';

/** Redimensiona a imagem de referência para no máx. 1024px (mantém o banco leve e a API rápida). */
export async function fileToRefDataUrl(file: Blob, max = 1024): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.9);
}

const RENDER_STYLES = [
  { v: 'high-quality Pixar-style 3D animation render', l: '3D Pixar' },
  { v: 'claymation stop-motion style, handmade clay texture', l: 'Massinha' },
  { v: 'photorealistic, genuine smartphone footage look', l: 'Realista' },
  { v: 'Japanese anime style, cel-shaded', l: 'Anime' },
];

const CHAR_PRESETS = [
  { v: 'a glossy red strawberry girl with long eyelashes, a pink bow on her leafy top and tiny heart earrings', l: '🍓 Moranguete' },
  { v: 'a muscular avocado guy with dark green bumpy skin, a big seed belly, a gold chain and a tank top', l: '🥑 Abacatudo' },
  { v: 'a tall yellow banana guy with brown freckles, aviator sunglasses and an open floral shirt', l: '🍌 Bananildo' },
  { v: 'a purple grape-bunch girl made of shiny round grapes, curly vine hair, glamorous lashes and red lipstick', l: '🍇 Uvanete' },
  { v: 'a tired smartphone character with a cracked screen face and a 1% battery icon on its forehead', l: '📱 Celular' },
  { v: 'a Brazilian caramel mixed-breed street dog with expressive eyebrows and a red collar', l: '🐶 Caramelo' },
  { v: 'a calm capybara wearing tiny sunglasses', l: '🦫 Capivara' },
];

export default function AvatarEditor({ id }: { id?: string }) {
  const { go } = useNav();
  const [a, setA] = useState<Avatar | null>(id ? null : blankAvatar('female'));
  const [isNew, setIsNew] = useState(!id);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!id) return;
    db.avatars.get(id).then((x) => {
      if (x) setA(x);
      else { setA(blankAvatar()); setIsNew(true); }
    });
  }, [id]);

  if (!a) return <div className="page"><div className="spinner" /></div>;

  const set = <K extends keyof Avatar>(k: K, v: Avatar[K]) => setA({ ...a, [k]: v });

  const save = async (thenGo?: 'images' | 'veo') => {
    if (!a.name.trim()) return toast('Dê um nome ao avatar', 'err');
    const toSave = { ...a, updatedAt: Date.now() };
    await db.avatars.put(toSave);
    setIsNew(false);
    toast('Avatar salvo');
    if (thenGo) go(thenGo, a.id);
  };

  const keep = () => ({ id: a.id, createdAt: a.createdAt, refImage: a.refImage, coverMediaId: a.coverMediaId, kind: 'human' as const });
  const randomize = (g: Gender) => setA(randomAvatar(g, keep()));
  const randomizeElder = () => setA(randomElder(a.gender === 'nonbinary' ? 'female' : a.gender, keep()));

  const onFile = async (f?: File) => {
    if (!f) return;
    set('refImage', await fileToRefDataUrl(f));
  };

  const isMale = a.gender === 'male';
  const isChar = a.kind === 'character';

  return (
    <div className="page">
      <div className="page-head">
        <div className="row">
          <button className="icon-btn" onClick={() => go('avatars')}><ArrowLeft size={20} /></button>
          <div>
            <h1>{isNew ? 'Novo avatar' : a.name || 'Editar avatar'}</h1>
            <p>Quanto mais específico, mais consistente o personagem fica entre imagens e vídeos.</p>
          </div>
        </div>
        <div className="row">
          <Button onClick={() => randomize(a.gender)}><Dice5 size={16} /> Aleatório</Button>
          <Button onClick={randomizeElder}>👵 Aleatório idoso</Button>
          {!isNew && <Button onClick={() => save('images')}><ImageIcon size={16} /> Visualizações</Button>}
          {!isNew && <Button onClick={() => save('veo')}><Video size={16} /> VEO</Button>}
          <Button variant="primary" onClick={() => save()}><Save size={16} /> Salvar</Button>
        </div>
      </div>

      <div className="split-wide">
        <div className="stack">
          <div className="panel stack">
            <div className="panel-title">Identidade</div>
            <Field label="Tipo">
              <Chips value={a.kind ?? 'human'} onChange={(k: 'human' | 'character') => setA({ ...a, kind: k })}
                options={[{ v: 'human', l: '🧑 Pessoa realista' }, { v: 'character', l: '🍓 Personagem (fruta, objeto, bicho, criatura)' }]} />
            </Field>
            <Field label="Gênero">
              <Chips value={a.gender} onChange={(g: Gender) => setA({ ...a, gender: g, facialHair: g === 'male' ? a.facialHair : '', makeup: g === 'male' ? '' : a.makeup || O.MAKEUP[1].v })} options={O.GENDERS} />
            </Field>
            <div className="grid-3">
              <Field label="Nome do personagem"><input className="input" value={a.name} onChange={(e) => set('name', e.target.value)} placeholder="Ex.: Luana Prado" /></Field>
              <Field label={`Idade: ${a.age}${a.age >= 65 ? ' 👵' : ''}`}><input type="range" min={18} max={95} value={a.age} onChange={(e) => set('age', +e.target.value)} /></Field>
              <Field label="Etnia / origem"><Select value={a.ethnicity} onChange={(v) => set('ethnicity', v)} options={O.ETHNICITIES} /></Field>
            </div>
          </div>

          {isChar && (
            <div className="panel stack">
              <div className="panel-title">Personagem</div>
              <Field label="Modelo rápido">
                <Chips value="" onChange={(v: string) => set('characterDesc', v)} options={CHAR_PRESETS} />
              </Field>
              <Field label="Descrição visual (EN)" hint="Formato, cor, textura, acessórios. Ex.: a glossy red strawberry girl with long eyelashes and a pink bow">
                <textarea className="input" rows={3} value={a.characterDesc ?? ''} onChange={(e) => set('characterDesc', e.target.value)} />
              </Field>
              <Field label="Estilo de render">
                <Chips value={a.renderStyle ?? RENDER_STYLES[0].v} onChange={(v: string) => set('renderStyle', v)} options={RENDER_STYLES} />
              </Field>
              <Field label="Acessórios / roupa (opcional)">
                <input className="input" value={a.signatureOutfit} onChange={(e) => set('signatureOutfit', e.target.value)} placeholder="a thin gold chain and sunglasses" />
              </Field>
            </div>
          )}

          {!isChar && <>
          <div className="panel stack">
            <div className="panel-title">Rosto</div>
            <div className="grid-2">
              <Field label="Tom de pele"><Select value={a.skinTone} onChange={(v) => set('skinTone', v)} options={O.SKIN_TONES} /></Field>
              <Field label="Formato do rosto"><Select value={a.faceShape} onChange={(v) => set('faceShape', v)} options={O.FACE_SHAPES} /></Field>
              <Field label="Cor dos olhos"><Select value={a.eyeColor} onChange={(v) => set('eyeColor', v)} options={O.EYE_COLORS} /></Field>
              <Field label="Formato dos olhos"><Select value={a.eyeShape} onChange={(v) => set('eyeShape', v)} options={O.EYE_SHAPES} /></Field>
              {isMale
                ? <Field label="Barba"><Select value={a.facialHair} onChange={(v) => set('facialHair', v)} options={O.FACIAL_HAIR} /></Field>
                : <Field label="Maquiagem"><Select value={a.makeup} onChange={(v) => set('makeup', v)} options={O.MAKEUP} /></Field>}
              <Field label="Marcas únicas" hint="Sardas, pinta, piercing, covinhas… (em inglês dá mais precisão)">
                <input className="input" value={a.distinctive} onChange={(e) => set('distinctive', e.target.value)} placeholder="a small beauty mark above the lip" />
              </Field>
            </div>
          </div>

          <div className="panel stack">
            <div className="panel-title">Cabelo</div>
            <div className="grid-3">
              <Field label="Cor"><Select value={a.hairColor} onChange={(v) => set('hairColor', v)} options={O.HAIR_COLORS} /></Field>
              <Field label="Comprimento"><Select value={a.hairLength} onChange={(v) => set('hairLength', v)} options={O.HAIR_LENGTHS} /></Field>
              <Field label="Estilo"><Select value={a.hairStyle} onChange={(v) => set('hairStyle', v)} options={O.HAIR_STYLES} /></Field>
            </div>
          </div>

          <div className="panel stack">
            <div className="panel-title">Corpo & estilo</div>
            <div className="grid-3">
              <Field label="Biotipo"><Select value={a.bodyType} onChange={(v) => set('bodyType', v)} options={O.BODY_TYPES} /></Field>
              <Field label="Altura"><Select value={a.height} onChange={(v) => set('height', v)} options={O.HEIGHTS} /></Field>
              <Field label="Estilo de roupa"><Select value={a.wardrobe} onChange={(v) => set('wardrobe', v)} options={O.WARDROBES} /></Field>
            </div>
            <Field label="Roupa assinatura (usada por padrão em todos os prompts)">
              <input className="input" value={a.signatureOutfit} onChange={(e) => set('signatureOutfit', e.target.value)} placeholder="a fitted white ribbed tank top and light-wash jeans" />
            </Field>
            <Field label="Cenário padrão (casa do avatar)">
              <input className="input" value={a.homeSetting} onChange={(e) => set('homeSetting', e.target.value)} />
            </Field>
            <Field label="Estilo de foto">
              <Chips value={a.photoStyle} onChange={(v) => set('photoStyle', v)} options={O.PHOTO_STYLES} />
            </Field>
          </div>

          </>}

          <div className="panel stack">
            <div className="panel-title">Persona & voz <span className="muted small">— usados no VEO</span></div>
            <div className="grid-2">
              <Field label="Nicho"><Select value={a.niche} onChange={(v) => set('niche', v)} options={O.NICHES} /></Field>
              <Field label="Idioma da fala"><Select value={a.language} onChange={(v) => set('language', v)} options={O.LANGUAGES} /></Field>
              <Field label="Sotaque"><Select value={a.accent} onChange={(v) => set('accent', v)} options={O.ACCENTS} /></Field>
              <Field label="Tom de voz"><Select value={a.voiceTone} onChange={(v) => set('voiceTone', v)} options={O.VOICE_TONES} /></Field>
            </div>
            <Field label="Personalidade">
              <Chips multi value={a.personality} onChange={(v) => set('personality', v)} options={O.PERSONALITIES} />
            </Field>
            <Field label="Notas internas">
              <textarea className="input" value={a.notes} onChange={(e) => set('notes', e.target.value)} placeholder="História do personagem, contas vinculadas, observações…" />
            </Field>
          </div>
        </div>

        <div className="stack sticky">
          <div className="panel">
            <div className="panel-title">Imagem de referência <span className="muted small">— trava o rosto</span></div>
            <div className="row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
              <div className="ref-drop" style={{ width: 150, flex: 'none' }} onClick={() => fileRef.current?.click()}
                onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files[0]); }}>
                {a.refImage ? <img src={a.refImage} alt="" /> : <div><Upload size={20} /><div className="small">Arraste ou clique</div></div>}
              </div>
              <div className="stack" style={{ gap: 8 }}>
                <p className="small muted">
                  Gere o <b>Rosto frontal (master)</b> no Estúdio Nano Banana e defina como referência. Depois, todas as
                  visualizações e vídeos usam essa imagem para manter o mesmo rosto.
                </p>
                {a.refImage && <Button size="sm" variant="danger" onClick={() => set('refImage', undefined)}><X size={14} /> Remover</Button>}
              </div>
              <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
            </div>
          </div>
          <PromptBox title="DNA do avatar (bloco de identidade)" value={identityBlock(a)} rows={7} />
          <p className="small muted">Esse bloco é inserido automaticamente em todos os prompts de imagem e vídeo.</p>
        </div>
      </div>
    </div>
  );
}
