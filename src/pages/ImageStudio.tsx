import { useEffect, useMemo, useState } from 'react';
import { BookmarkPlus, Download, Sparkles, UserCheck, ImagePlus, Wand2 } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, savePrompt, uid, type Media } from '../db';
import { AvatarPicker } from '../components/AvatarPicker';
import { Button, Chips, Empty, Field, PromptBox, Select, Toggle, toast, useObjectUrl } from '../components/ui';
import { VIEWS, buildViewPrompt, buildFreeImagePrompt } from '../lib/prompts';
import { ASPECTS, PHOTO_STYLES } from '../lib/options';
import { generateImage } from '../lib/gemini';
import { saveBlob } from '../lib/platform';
import { fileToRefDataUrl } from './AvatarEditor';
import { useNav } from '../nav';

export default function ImageStudio({ avatarId }: { avatarId?: string }) {
  const { go } = useNav();
  const [aid, setAid] = useState(avatarId);
  const avatar = useLiveQuery(() => (aid ? db.avatars.get(aid) : undefined), [aid]);
  const [mode, setMode] = useState<'views' | 'free'>('views');
  const [viewId, setViewId] = useState('front');
  const [useRef, setUseRef] = useState(true);
  const [outfit, setOutfit] = useState('');
  const [extra, setExtra] = useState('');
  const [style, setStyle] = useState('');
  const [scene, setScene] = useState('');
  const [aspect, setAspect] = useState('9:16');
  const [prompt, setPrompt] = useState('');
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Media | null>(null);
  const resultUrl = useObjectUrl(result?.blob);

  const hasRef = !!avatar?.refImage;
  const effRef = useRef && hasRef;
  const view = VIEWS.find((v) => v.id === viewId)!;

  const generated = useMemo(() => {
    if (!avatar) return '';
    const opts = { useRef: effRef, outfit, extra, styleOverride: style };
    return mode === 'views'
      ? buildViewPrompt(avatar, view, opts)
      : buildFreeImagePrompt(avatar, scene || 'Candid moment at home, looking at the camera.', { ...opts, aspect });
  }, [avatar, mode, view, effRef, outfit, extra, style, scene, aspect]);

  useEffect(() => { if (!dirty) setPrompt(generated); }, [generated, dirty]);

  const currentAspect = mode === 'views' ? view.aspect : aspect;

  const run = async () => {
    if (!avatar) return;
    setBusy(true);
    setResult(null);
    try {
      const blob = await generateImage(prompt, { refImages: effRef ? [avatar.refImage!] : [], aspect: currentAspect });
      const m: Media = {
        id: uid(), avatarId: avatar.id, kind: 'image', mime: blob.type, blob, prompt,
        label: mode === 'views' ? view.label : 'Cena livre', createdAt: Date.now(),
      };
      await db.media.add(m);
      setResult(m);
      toast('Imagem gerada e salva na galeria');
    } catch (e: any) {
      toast(e.message ?? String(e), 'err');
    } finally {
      setBusy(false);
    }
  };

  const setAsRef = async () => {
    if (!result || !avatar) return;
    await db.avatars.update(avatar.id, { refImage: await fileToRefDataUrl(result.blob), coverMediaId: result.id, updatedAt: Date.now() });
    toast('Definida como referência e capa do avatar');
  };

  const store = async () => {
    if (!avatar) return;
    await savePrompt({ kind: 'image', avatarId: avatar.id, title: `${avatar.name} · ${mode === 'views' ? view.label : 'Cena livre'}`, prompt });
    toast('Prompt salvo na biblioteca');
  };

  const groups = [...new Set(VIEWS.map((v) => v.group))];

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Estúdio Nano Banana</h1>
          <p>Visualizações do avatar (ângulos, corpo, folhas de personagem) e cenas livres.</p>
        </div>
      </div>

      <div className="panel" style={{ marginBottom: 20 }}>
        <div className="panel-title">Avatar</div>
        <AvatarPicker value={aid} onChange={(id) => { setAid(id); setDirty(false); setResult(null); }} />
      </div>

      {!avatar ? (
        <Empty icon={<ImagePlus size={26} />} title="Selecione um avatar" text="Escolha acima ou crie um novo para começar."
          action={<Button onClick={() => go('avatar-edit')}>Criar avatar</Button>} />
      ) : (
        <div className="split">
          <div className="stack">
            <div className="tabs" style={{ alignSelf: 'flex-start' }}>
              <button className={`tab ${mode === 'views' ? 'on' : ''}`} onClick={() => { setMode('views'); setDirty(false); }}>Visualizações</button>
              <button className={`tab ${mode === 'free' ? 'on' : ''}`} onClick={() => { setMode('free'); setDirty(false); }}>Cena livre</button>
            </div>

            {mode === 'views' ? (
              <div className="panel stack">
                {groups.map((g) => (
                  <div key={g}>
                    <div className="section-label" style={{ marginBottom: 8 }}>{g}</div>
                    <div className="view-grid">
                      {VIEWS.filter((v) => v.group === g).map((v) => (
                        <button key={v.id} className={`view-tile ${viewId === v.id ? 'on' : ''}`} onClick={() => { setViewId(v.id); setDirty(false); }}>
                          <span>{v.label}</span>
                          <span className="small">{v.aspect}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="panel stack">
                <Field label="Descreva a cena (inglês recomendado)">
                  <textarea className="input" rows={4} value={scene} onChange={(e) => { setScene(e.target.value); setDirty(false); }}
                    placeholder="Sitting on a beach chair at sunset holding a coconut, laughing at something off camera." />
                </Field>
                <Field label="Proporção"><Chips value={aspect} onChange={(v) => { setAspect(v); setDirty(false); }} options={ASPECTS} /></Field>
              </div>
            )}

            <div className="panel stack">
              <div className="panel-title">Ajustes</div>
              <Toggle checked={effRef} onChange={(v) => { setUseRef(v); setDirty(false); }}
                label={hasRef ? 'Usar imagem de referência (recomendado)' : 'Sem imagem de referência — gere o Rosto frontal primeiro'} />
              <div className="grid-2">
                <Field label="Roupa (opcional)"><input className="input" value={outfit} onChange={(e) => { setOutfit(e.target.value); setDirty(false); }} placeholder={avatar.signatureOutfit || 'roupa assinatura'} /></Field>
                <Field label="Estilo de foto"><Select value={style} onChange={(v) => { setStyle(v); setDirty(false); }} options={PHOTO_STYLES} placeholder="Padrão do avatar" /></Field>
              </div>
              <Field label="Detalhes extras"><input className="input" value={extra} onChange={(e) => { setExtra(e.target.value); setDirty(false); }} placeholder="holding a coffee cup, wearing glasses…" /></Field>
            </div>
          </div>

          <div className="stack sticky">
            <PromptBox value={prompt} onChange={(v) => { setPrompt(v); setDirty(true); }} rows={14}
              title={dirty ? 'Prompt (editado)' : 'Prompt Nano Banana'}
              actions={<>
                <Button onClick={store}><BookmarkPlus size={14} /> Salvar</Button>
                {dirty && <Button variant="ghost" onClick={() => setDirty(false)}>Restaurar</Button>}
                <Button variant="primary" onClick={run} disabled={busy}><Sparkles size={14} /> {busy ? 'Gerando…' : 'Gerar com API'}</Button>
              </>} />
            {effRef && <p className="small muted"><UserCheck size={13} style={{ verticalAlign: -2 }} /> A imagem de referência será anexada junto ao prompt (no Gemini/AI Studio, anexe-a manualmente).</p>}
            {(busy || result) && (
              <div className="panel stack">
                <div className="result">
                  {busy ? <div className="stack" style={{ alignItems: 'center' }}><div className="spinner" /><span className="muted small">Gerando imagem…</span></div>
                    : resultUrl && <img src={resultUrl} alt="" />}
                </div>
                {result && !busy && (
                  <div className="row">
                    <Button onClick={setAsRef}><UserCheck size={14} /> Usar como referência</Button>
                    <Button onClick={() => saveBlob(result.blob, `${avatar.name}-${result.label}.png`.replace(/\s+/g, '_'))}><Download size={14} /> Baixar</Button>
                    <Button onClick={() => go('veo', avatar.id)}><Wand2 size={14} /> Animar no VEO</Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
