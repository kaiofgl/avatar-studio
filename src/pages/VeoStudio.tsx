import { useMemo, useRef, useState } from 'react';
import { BookmarkPlus, Clapperboard, Download, Film, Scissors, Sparkles, Square } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, savePrompt, uid, type Avatar, type Media } from '../db';
import { AvatarPicker } from '../components/AvatarPicker';
import { Button, Chips, CopyButton, Empty, Field, MediaThumb, PromptBox, Toggle, toast, useObjectUrl } from '../components/ui';
import { VEO_TEMPLATES, buildVeoJson, buildVeoPrompt, splitScript, WORDS_PER_CLIP, type VeoScene } from '../lib/prompts';
import { ASPECTS } from '../lib/options';
import { generateVideo } from '../lib/gemini';
import { blobToDataURL, saveBlob } from '../lib/platform';
import { useNav } from '../nav';

function sceneFromTemplate(id: string, a?: Avatar): VeoScene {
  const t = VEO_TEMPLATES.find((x) => x.id === id) ?? VEO_TEMPLATES[0];
  return {
    template: t.id,
    setting: t.id === 'talking-head' && a?.homeSetting ? a.homeSetting : t.setting,
    action: t.action, dialogue: t.dialogueHint, camera: t.camera, lighting: t.lighting,
    mood: t.mood, audio: t.audio, outfit: '', aspect: '9:16', duration: 8, product: '', noSubtitles: true,
  };
}

const NEGATIVE = 'subtitles, captions, on-screen text, watermark, cartoon, distorted face, extra fingers, morphing face, identity change, blurry';

export default function VeoStudio({ avatarId }: { avatarId?: string }) {
  const { go } = useNav();
  const [aid, setAid] = useState(avatarId);
  const avatar = useLiveQuery(() => (aid ? db.avatars.get(aid) : undefined), [aid]);
  const images = useLiveQuery(() => (aid ? db.media.where('avatarId').equals(aid).filter((m) => m.kind === 'image').reverse().sortBy('createdAt') : []), [aid]) ?? [];
  const [mode, setMode] = useState<'single' | 'multi'>('single');
  const [s, setS] = useState<VeoScene>(() => sceneFromTemplate('talking-head'));
  const [format, setFormat] = useState<'text' | 'json'>('text');
  const [useRef_, setUseRef] = useState(true);
  const [firstFrame, setFirstFrame] = useState<string>('ref'); // 'none' | 'ref' | media id
  const [script, setScript] = useState('');
  const [busy, setBusy] = useState<string | null>(null);
  const [result, setResult] = useState<Media | null>(null);
  const abort = useRef<AbortController | null>(null);
  const resultUrl = useObjectUrl(result?.blob);

  const set = <K extends keyof VeoScene>(k: K, v: VeoScene[K]) => setS({ ...s, [k]: v });
  const hasRef = !!avatar?.refImage;
  const voiceOpts = avatar ? { useRef: useRef_ && (hasRef || firstFrame !== 'none'), language: avatar.language, accent: avatar.accent, voice: avatar.voiceTone } : null;

  const prompt = useMemo(() => {
    if (!avatar || !voiceOpts) return '';
    return format === 'json' ? buildVeoJson(avatar, s, voiceOpts) : buildVeoPrompt(avatar, s, voiceOpts);
  }, [avatar, s, format, voiceOpts?.useRef]);

  const clips = useMemo(() => splitScript(script), [script]);
  const clipPrompts = useMemo(() => {
    if (!avatar || !voiceOpts) return [];
    return clips.map((c, i) => {
      const sc = { ...s, dialogue: c, action: i === 0 ? s.action : `continues talking naturally to the camera in the same place and position as the previous shot (continuity: same outfit, same lighting, same framing). ${s.action}` };
      return format === 'json' ? buildVeoJson(avatar, sc, voiceOpts) : buildVeoPrompt(avatar, sc, voiceOpts);
    });
  }, [clips, avatar, s, format, voiceOpts?.useRef]);

  const firstFrameData = async () => {
    if (firstFrame === 'none' || !useRef_) return undefined;
    if (firstFrame === 'ref') return avatar?.refImage;
    const m = images.find((x) => x.id === firstFrame);
    return m ? blobToDataURL(m.blob) : undefined;
  };

  const run = async (p: string, label: string) => {
    if (!avatar) return;
    abort.current = new AbortController();
    setResult(null);
    setBusy('Iniciando…');
    try {
      // Prompt JSON é aceito pelo Veo como texto; enviamos como está.
      const blob = await generateVideo(p, {
        refImage: await firstFrameData(), aspect: s.aspect === '9:16' || s.aspect === '16:9' ? s.aspect : '9:16',
        negative: NEGATIVE, onStatus: setBusy, signal: abort.current.signal,
      });
      const m: Media = { id: uid(), avatarId: avatar.id, kind: 'video', mime: 'video/mp4', blob, prompt: p, label, createdAt: Date.now() };
      await db.media.add(m);
      setResult(m);
      toast('Vídeo gerado e salvo na galeria');
    } catch (e: any) {
      toast(e.message ?? String(e), 'err');
    } finally {
      setBusy(null);
    }
  };

  const tplLabel = VEO_TEMPLATES.find((t) => t.id === s.template)?.label ?? 'Cena';

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Estúdio VEO</h1>
          <p>Prompts de vídeo com fala, sotaque e câmera — clipe único ou roteiro dividido em cenas de 8s.</p>
        </div>
      </div>

      <div className="panel" style={{ marginBottom: 20 }}>
        <div className="panel-title">Avatar</div>
        <AvatarPicker value={aid} onChange={(id) => { setAid(id); setResult(null); setFirstFrame('ref'); }} />
      </div>

      {!avatar ? (
        <Empty icon={<Clapperboard size={26} />} title="Selecione um avatar" text="O DNA do avatar e a voz configurada entram automaticamente no prompt."
          action={<Button onClick={() => go('avatar-edit')}>Criar avatar</Button>} />
      ) : (
        <div className="split">
          <div className="stack">
            <div className="row-between">
              <div className="tabs">
                <button className={`tab ${mode === 'single' ? 'on' : ''}`} onClick={() => setMode('single')}>Clipe único</button>
                <button className={`tab ${mode === 'multi' ? 'on' : ''}`} onClick={() => setMode('multi')}>Roteiro multi-cena</button>
              </div>
              <div className="tabs">
                <button className={`tab ${format === 'text' ? 'on' : ''}`} onClick={() => setFormat('text')}>Texto</button>
                <button className={`tab ${format === 'json' ? 'on' : ''}`} onClick={() => setFormat('json')}>JSON</button>
              </div>
            </div>

            <div className="panel stack">
              <div className="panel-title">Formato do vídeo</div>
              <Chips value={s.template} onChange={(id: string) => setS({ ...sceneFromTemplate(id, avatar), aspect: s.aspect, product: s.product, outfit: s.outfit })}
                options={VEO_TEMPLATES.map((t) => ({ v: t.id, l: t.label }))} />
            </div>

            <div className="panel stack">
              <div className="panel-title">Cena</div>
              {mode === 'single' && (
                <Field label={`Fala (${s.dialogue.split(/\s+/).filter(Boolean).length}/${WORDS_PER_CLIP} palavras ideais p/ 8s)`}>
                  <textarea className="input" rows={3} value={s.dialogue} onChange={(e) => set('dialogue', e.target.value)} placeholder="Deixe vazio para vídeo sem fala" />
                </Field>
              )}
              <Field label="Cenário"><input className="input" value={s.setting} onChange={(e) => set('setting', e.target.value)} /></Field>
              <Field label="Ação"><textarea className="input" rows={2} value={s.action} onChange={(e) => set('action', e.target.value)} /></Field>
              <div className="grid-2">
                <Field label="Produto (opcional)"><input className="input" value={s.product} onChange={(e) => set('product', e.target.value)} placeholder="a pink vitamin C serum bottle" /></Field>
                <Field label="Roupa (opcional)"><input className="input" value={s.outfit} onChange={(e) => set('outfit', e.target.value)} placeholder={avatar.signatureOutfit || 'roupa assinatura'} /></Field>
                <Field label="Câmera"><input className="input" value={s.camera} onChange={(e) => set('camera', e.target.value)} /></Field>
                <Field label="Iluminação"><input className="input" value={s.lighting} onChange={(e) => set('lighting', e.target.value)} /></Field>
                <Field label="Clima"><input className="input" value={s.mood} onChange={(e) => set('mood', e.target.value)} /></Field>
                <Field label="Áudio ambiente"><input className="input" value={s.audio} onChange={(e) => set('audio', e.target.value)} /></Field>
              </div>
              <div className="row-between">
                <Chips value={s.aspect} onChange={(v) => set('aspect', v)} options={ASPECTS.filter((a) => a.v === '9:16' || a.v === '16:9')} />
                <Toggle checked={s.noSubtitles} onChange={(v) => set('noSubtitles', v)} label="Sem legendas/texto" />
              </div>
            </div>

            <div className="panel stack">
              <div className="panel-title">Imagem inicial (image-to-video)</div>
              <Toggle checked={useRef_} onChange={setUseRef} label="Animar a partir de uma imagem do avatar (mais consistência)" />
              {useRef_ && (
                <div className="view-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(84px, 1fr))' }}>
                  {hasRef && (
                    <button className={`view-tile ${firstFrame === 'ref' ? 'on' : ''}`} style={{ padding: 4 }} onClick={() => setFirstFrame('ref')}>
                      <img src={avatar.refImage} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: 6 }} alt="" />
                      <span className="small" style={{ textAlign: 'center' }}>Referência</span>
                    </button>
                  )}
                  {images.slice(0, 11).map((m) => (
                    <button key={m.id} className={`view-tile ${firstFrame === m.id ? 'on' : ''}`} style={{ padding: 4 }} onClick={() => setFirstFrame(m.id)}>
                      <div style={{ aspectRatio: '3/4', borderRadius: 6, overflow: 'hidden' }}><MediaThumb media={m} /></div>
                      <span className="small" style={{ textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.label}</span>
                    </button>
                  ))}
                  {!hasRef && images.length === 0 && <p className="small muted">Gere imagens no Estúdio Nano Banana para usar como primeiro frame. Dica: gere uma cena (ex.: Selfie, Vlog no carro) no mesmo cenário do vídeo.</p>}
                </div>
              )}
            </div>
          </div>

          <div className="stack sticky">
            {mode === 'single' ? (
              <PromptBox value={prompt} rows={16} title={`Prompt VEO · ${format.toUpperCase()}`}
                actions={<>
                  <Button onClick={async () => { await savePrompt({ kind: 'video', avatarId: avatar.id, title: `${avatar.name} · ${tplLabel}`, prompt }); toast('Prompt salvo na biblioteca'); }}><BookmarkPlus size={14} /> Salvar</Button>
                  <Button variant="primary" disabled={!!busy} onClick={() => run(prompt, tplLabel)}><Sparkles size={14} /> Gerar com API</Button>
                </>} />
            ) : (
              <div className="panel stack">
                <div className="panel-title"><Scissors size={16} /> Roteiro → clipes de 8s</div>
                <textarea className="input" rows={6} value={script} onChange={(e) => setScript(e.target.value)}
                  placeholder="Cole o roteiro completo aqui. Ele será dividido em falas de ~20 palavras, cada uma vira um clipe com o mesmo avatar, cenário e câmera." />
                {clips.length > 0 && (
                  <>
                    <div className="row-between">
                      <span className="muted small">{clips.length} clipes · ~{clips.length * 8}s no total</span>
                      <CopyButton size="sm" label="Copiar todos" text={clipPrompts.map((p, i) => `### CLIPE ${i + 1}\n${p}`).join('\n\n')} />
                    </div>
                    <div className="list">
                      {clipPrompts.map((p, i) => (
                        <div key={i} className="task">
                          <div className="task-head" style={{ alignItems: 'center' }}>
                            <span className="badge badge-accent">#{i + 1}</span>
                            <span className="clamp" style={{ flex: 1 }}>“{clips[i]}”</span>
                            <CopyButton size="sm" text={p} />
                            <Button size="sm" disabled={!!busy} onClick={() => run(p, `${tplLabel} #${i + 1}`)}><Film size={13} /></Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {(busy || result) && (
              <div className="panel stack">
                <div className="result">
                  {busy ? (
                    <div className="stack" style={{ alignItems: 'center' }}>
                      <div className="spinner" /><span className="muted small">{busy}</span>
                      <Button size="sm" variant="ghost" onClick={() => abort.current?.abort()}><Square size={12} /> Cancelar</Button>
                    </div>
                  ) : resultUrl && <video src={resultUrl} controls autoPlay loop />}
                </div>
                {result && !busy && (
                  <div className="row">
                    <Button onClick={() => saveBlob(result.blob, `${avatar.name}-${result.label}.mp4`.replace(/\s+/g, '_'))}><Download size={14} /> Baixar MP4</Button>
                  </div>
                )}
              </div>
            )}
            <p className="small muted">O VEO gera ~8s por clipe. Para vídeos longos use o modo multi-cena e junte no CapCut. Mantenha a mesma imagem inicial em todos os clipes para continuidade.</p>
          </div>
        </div>
      )}
    </div>
  );
}
