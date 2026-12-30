import { useMemo, useState } from 'react';
import { ArrowLeft, BookmarkPlus, ExternalLink, Plus, Radar, Sparkles, Star, Trash2, TrendingUp, UserPlus, Wand2, X } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, savePrompt, uid, type Avatar, type Media, type ScoutedTrend } from '../db';
import { Button, Chips, CopyButton, Empty, Field, PromptBox, toast, useObjectUrl } from '../components/ui';
import {
  TREND_PACKS, buildTrendImage, buildTrendVideo, parseLine, radarPrompt, seriesPrompt,
  type CastMember, type Scenario, type TrendPack,
} from '../lib/trends';
import { extractJson, generateImage, generateText, generateVideo } from '../lib/gemini';
import { blobToDataURL } from '../lib/platform';
import { blankAvatar } from '../lib/avatarFactory';
import { ASPECTS } from '../lib/options';
import { useNav } from '../nav';

const CATS = ['Personagens 3D', 'Pessoas realistas', 'Humor & formatos', 'Satisfatório'] as const;

/* ------------------------------------------------------------------ */

function PackCard({ p, onOpen }: { p: TrendPack; onOpen: () => void }) {
  return (
    <div className="card" onClick={onOpen}>
      <div className="card-body" style={{ gap: 8, padding: 16 }}>
        <div className="row-between">
          <span style={{ fontSize: 30 }}>{p.emoji}</span>
          <span className="badge">{p.mode === 'character3d' ? '3D' : p.mode === 'asmr' ? 'ASMR' : 'Realista'}</span>
        </div>
        <div style={{ fontWeight: 700, fontSize: 15 }}>{p.name}</div>
        <div className="small muted clamp" style={{ WebkitLineClamp: 3 }}>{p.summary}</div>
        <div className="small" style={{ color: 'var(--accent)' }}>{p.cast.length} personagens · {p.scenarios.length} cenários</div>
      </div>
    </div>
  );
}

interface Episode { title: string; scenario: string; situation: string; dialogue: { who: string; line: string }[]; caption: string }

function PackBuilder({ pack, onBack }: { pack: TrendPack; onBack: () => void }) {
  const { go } = useNav();
  const [cast, setCast] = useState<CastMember[]>(pack.cast.slice(0, pack.mode === 'character3d' && pack.cast.length > 1 ? 2 : 1));
  const [scenario, setScenario] = useState<Scenario>(pack.scenarios[0]);
  const [dialogue, setDialogue] = useState(() => (pack.lines[0] ? parseLine(pack.lines[0], cast) : []));
  const [extra, setExtra] = useState('');
  const [aspect, setAspect] = useState('9:16');
  const [busy, setBusy] = useState<string | null>(null);
  const [image, setImage] = useState<Media | null>(null);
  const [video, setVideo] = useState<Media | null>(null);
  const imageUrl = useObjectUrl(image?.blob);
  const videoUrl = useObjectUrl(video?.blob);
  // série
  const [premise, setPremise] = useState('');
  const [epCount, setEpCount] = useState('5');
  const [episodes, setEpisodes] = useState<Episode[]>([]);

  const input = { pack, cast, scenario, dialogue, extra, aspect };
  const imgPrompt = useMemo(() => buildTrendImage(input), [pack, cast, scenario, extra, aspect]);
  const vidPrompt = useMemo(() => buildTrendVideo(input), [pack, cast, scenario, dialogue, extra, aspect]);

  const toggleCast = (name: string) => {
    const has = cast.find((c) => c.name === name);
    if (has) { if (cast.length > 1) setCast(cast.filter((c) => c.name !== name)); return; }
    const c = pack.cast.find((x) => x.name === name)!;
    setCast(cast.length >= 2 ? [cast[1], c] : [...cast, c]);
  };
  const editCast = (idx: number, patch: Partial<CastMember>) => {
    const old = cast[idx].name;
    setCast(cast.map((c, i) => (i === idx ? { ...c, ...patch } : c)));
    if (patch.name) setDialogue(dialogue.map((d) => (d.who === old ? { ...d, who: patch.name! } : d)));
  };

  const saveAsAvatar = async (c: CastMember) => {
    const a: Avatar = {
      ...blankAvatar(/girl|lady|woman|grandmother|female/i.test(c.desc + c.voice) ? 'female' : 'male'),
      name: c.name, kind: 'character', characterDesc: c.desc,
      renderStyle: pack.mode === 'character3d' ? 'high-quality Pixar-style 3D animation render' : 'photorealistic, genuine smartphone footage look',
      voiceTone: c.voice, notes: `Criado a partir da trend "${pack.name}". Personalidade: ${c.personality}`,
    };
    await db.avatars.add(a);
    toast(`${c.name} salvo como avatar`);
  };

  const genImage = async () => {
    setBusy('Gerando imagem…');
    try {
      const blob = await generateImage(imgPrompt, { aspect });
      const m: Media = { id: uid(), kind: 'image', mime: blob.type, blob, prompt: imgPrompt, label: `${pack.name} · ${scenario.label}`, createdAt: Date.now() };
      await db.media.add(m);
      setImage(m);
    } catch (e: any) { toast(e.message, 'err'); } finally { setBusy(null); }
  };
  const genVideo = async () => {
    setBusy('Iniciando VEO…');
    try {
      const blob = await generateVideo(vidPrompt, {
        refImage: image ? await blobToDataURL(image.blob) : undefined,
        aspect: aspect === '16:9' ? '16:9' : '9:16', onStatus: setBusy,
      });
      const m: Media = { id: uid(), kind: 'video', mime: 'video/mp4', blob, prompt: vidPrompt, label: `${pack.name} · ${scenario.label}`, createdAt: Date.now() };
      await db.media.add(m);
      setVideo(m);
    } catch (e: any) { toast(e.message, 'err'); } finally { setBusy(null); }
  };

  const offlineSeries = () => {
    const n = +epCount;
    const eps: Episode[] = Array.from({ length: n }, (_, i) => {
      const sc = pack.scenarios[i % pack.scenarios.length];
      const line = pack.lines.length ? pack.lines[i % pack.lines.length] : '';
      return { title: `Parte ${i + 1}: ${sc.label}`, scenario: sc.setting, situation: sc.situation, dialogue: line ? parseLine(line, cast) : [], caption: `${pack.name} — parte ${i + 1} 👀` };
    });
    setEpisodes(eps);
  };
  const aiSeries = async () => {
    setBusy('Escrevendo roteiro com IA…');
    try {
      const { text } = await generateText(seriesPrompt(pack, cast, premise, +epCount));
      setEpisodes(extractJson<Episode[]>(text));
    } catch (e: any) { toast(e.message, 'err'); } finally { setBusy(null); }
  };
  const epPrompt = (e: Episode) => buildTrendVideo({ ...input, scenario: { label: e.title, setting: e.scenario, situation: e.situation }, dialogue: e.dialogue, extra: '' });

  return (
    <div className="page">
      <div className="page-head">
        <div className="row">
          <button className="icon-btn" onClick={onBack}><ArrowLeft size={20} /></button>
          <span style={{ fontSize: 34 }}>{pack.emoji}</span>
          <div>
            <h1>{pack.name}</h1>
            <p style={{ maxWidth: 720 }}>{pack.summary}</p>
          </div>
        </div>
      </div>

      <div className="grid-3" style={{ marginBottom: 20 }}>
        <div className="panel"><div className="panel-title"><TrendingUp size={15} /> Por que viraliza</div>
          <ul className="small muted" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>{pack.whyViral.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div className="panel"><div className="panel-title">Estrutura do vídeo</div>
          <ol className="small muted" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>{pack.structure.map((x) => <li key={x}>{x}</li>)}</ol></div>
        <div className="panel"><div className="panel-title">Dicas</div>
          <ul className="small muted" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>{pack.tips.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>

      <div className="split">
        <div className="stack">
          {pack.mode !== 'asmr' && (
            <div className="panel stack">
              <div className="panel-title">Elenco <span className="muted small">— até 2 por clipe</span></div>
              <div className="chips">
                {pack.cast.map((c) => (
                  <button key={c.name} type="button" className={`chip ${cast.some((x) => x.name === c.name) ? 'chip-on' : ''}`} onClick={() => toggleCast(c.name)}>
                    {c.name} <span className="muted" style={{ fontSize: 11 }}>· {c.personality}</span>
                  </button>
                ))}
              </div>
              {cast.map((c, i) => (
                <div key={i} className="task" style={{ padding: 12 }}>
                  <div className="grid-2" style={{ marginBottom: 8 }}>
                    <Field label="Nome"><input className="input" value={c.name} onChange={(e) => editCast(i, { name: e.target.value })} /></Field>
                    <Field label="Voz (EN)"><input className="input" value={c.voice} onChange={(e) => editCast(i, { voice: e.target.value })} /></Field>
                  </div>
                  <Field label="Visual (EN)"><textarea className="input" rows={2} value={c.desc} onChange={(e) => editCast(i, { desc: e.target.value })} /></Field>
                  <div style={{ marginTop: 8 }}><Button size="sm" onClick={() => saveAsAvatar(c)}><UserPlus size={13} /> Salvar como avatar</Button></div>
                </div>
              ))}
            </div>
          )}
          {pack.mode === 'asmr' && (
            <div className="panel stack">
              <div className="panel-title">Objeto</div>
              <Chips value={cast[0].desc} onChange={(v: string) => setCast([{ ...cast[0], desc: v }])} options={[
                { v: 'a translucent glass strawberry with glowing liquid inside', l: 'Morango de vidro' },
                { v: 'a crystal kiwi with sparkling green gemstone slices', l: 'Kiwi de cristal' },
                { v: 'a molten lava apple with a cracked obsidian crust', l: 'Maçã de lava' },
                { v: 'a rainbow jelly cake with layered transparent colors', l: 'Bolo de gelatina' },
                { v: 'a golden glass pineapple with honey inside', l: 'Abacaxi dourado' },
              ]} />
              <Field label="Ou descreva (EN)"><input className="input" value={cast[0].desc} onChange={(e) => setCast([{ ...cast[0], desc: e.target.value }])} /></Field>
            </div>
          )}

          <div className="panel stack">
            <div className="panel-title">Cenário</div>
            <Chips value={scenario.label} onChange={(l: string) => setScenario(pack.scenarios.find((s) => s.label === l)!)} options={pack.scenarios.map((s) => ({ v: s.label, l: s.label }))} />
            <Field label="Ambiente (EN)"><input className="input" value={scenario.setting} onChange={(e) => setScenario({ ...scenario, setting: e.target.value })} /></Field>
            <Field label="Situação (EN)"><input className="input" value={scenario.situation} onChange={(e) => setScenario({ ...scenario, situation: e.target.value })} /></Field>
            <Field label="Detalhe extra"><input className="input" value={extra} onChange={(e) => setExtra(e.target.value)} placeholder="crying with big tears, slapping, rain outside…" /></Field>
            <Field label="Proporção"><Chips value={aspect} onChange={setAspect} options={ASPECTS.filter((a) => ['9:16', '1:1', '16:9'].includes(a.v))} /></Field>
          </div>

          {pack.mode !== 'asmr' && (
            <div className="panel stack">
              <div className="panel-title">Falas <span className="muted small">— máx. ~18 palavras no total</span></div>
              {pack.lines.length > 0 && (
                <div className="chips">
                  {pack.lines.map((l, i) => (
                    <button key={i} className="chip" onClick={() => setDialogue(parseLine(l, cast))}>Exemplo {i + 1}</button>
                  ))}
                </div>
              )}
              {dialogue.map((d, i) => (
                <div key={i} className="row" style={{ flexWrap: 'nowrap' }}>
                  <select className="input" style={{ width: 150 }} value={d.who} onChange={(e) => setDialogue(dialogue.map((x, j) => (j === i ? { ...x, who: e.target.value } : x)))}>
                    {cast.map((c) => <option key={c.name}>{c.name}</option>)}
                  </select>
                  <input className="input" value={d.line} onChange={(e) => setDialogue(dialogue.map((x, j) => (j === i ? { ...x, line: e.target.value } : x)))} />
                  <button className="icon-btn" onClick={() => setDialogue(dialogue.filter((_, j) => j !== i))}><X size={15} /></button>
                </div>
              ))}
              <div><Button size="sm" onClick={() => setDialogue([...dialogue, { who: cast[dialogue.length % cast.length].name, line: '' }])}><Plus size={13} /> Fala</Button></div>
            </div>
          )}

          {pack.mode !== 'asmr' && (
            <div className="panel stack">
              <div className="panel-title"><Wand2 size={15} /> Gerar série (episódios)</div>
              <Field label="Premissa da série"><input className="input" value={premise} onChange={(e) => setPremise(e.target.value)} placeholder="Moranguete descobre que Bananildo vai casar com a Uvanete" /></Field>
              <div className="row">
                <Chips value={epCount} onChange={setEpCount} options={['3', '5', '8', '10'].map((v) => ({ v, l: `${v} eps` }))} />
                <Button variant="primary" disabled={!!busy} onClick={aiSeries}><Sparkles size={14} /> Escrever com IA</Button>
                <Button onClick={offlineSeries}>Usar modelos prontos</Button>
              </div>
              {episodes.length > 0 && (
                <>
                  <div className="row-between">
                    <span className="small muted">{episodes.length} episódios</span>
                    <CopyButton size="sm" label="Copiar todos os prompts" text={episodes.map((e, i) => `### EP ${i + 1} — ${e.title}\nLegenda: ${e.caption}\n\n${epPrompt(e)}`).join('\n\n')} />
                  </div>
                  <div className="list">
                    {episodes.map((e, i) => (
                      <details key={i} className="task" style={{ padding: '10px 14px' }}>
                        <summary style={{ cursor: 'pointer' }}><b>EP {i + 1}</b> · {e.title}<div className="small muted">{e.dialogue.map((d) => `${d.who}: “${d.line}”`).join('  ')}</div></summary>
                        <pre className="mono small" style={{ whiteSpace: 'pre-wrap', background: 'var(--panel)', padding: 10, borderRadius: 8 }}>{epPrompt(e)}</pre>
                        <div className="row"><CopyButton size="sm" text={epPrompt(e)} /><CopyButton size="sm" label="Copiar legenda" text={e.caption} /></div>
                      </details>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <div className="stack sticky">
          <PromptBox title="1 · Prompt Nano Banana (personagem/cena)" value={imgPrompt} rows={9}
            actions={<>
              <Button onClick={async () => { await savePrompt({ kind: 'image', title: `${pack.name} · ${scenario.label}`, prompt: imgPrompt }); toast('Salvo na biblioteca'); }}><BookmarkPlus size={14} /> Salvar</Button>
              <Button variant="primary" disabled={!!busy} onClick={genImage}><Sparkles size={14} /> Gerar</Button>
            </>} />
          <PromptBox title="2 · Prompt VEO (vídeo)" value={vidPrompt} rows={11}
            actions={<>
              <Button onClick={async () => { await savePrompt({ kind: 'video', title: `${pack.name} · ${scenario.label}`, prompt: vidPrompt }); toast('Salvo na biblioteca'); }}><BookmarkPlus size={14} /> Salvar</Button>
              <Button variant="primary" disabled={!!busy} onClick={genVideo}><Sparkles size={14} /> Gerar{image ? ' a partir da imagem' : ''}</Button>
            </>} />
          {(busy || image || video) && (
            <div className="panel stack">
              {busy && <div className="row"><div className="spinner" /><span className="muted small">{busy}</span></div>}
              <div className="grid-2">
                {imageUrl && <div className="result"><img src={imageUrl} alt="" /></div>}
                {videoUrl && <div className="result"><video src={videoUrl} controls autoPlay loop /></div>}
              </div>
              {(image || video) && <Button size="sm" onClick={() => go('gallery')}>Ver na galeria</Button>}
            </div>
          )}
          <div className="panel">
            <div className="panel-title small">Fontes da pesquisa</div>
            <div className="stack" style={{ gap: 6 }}>
              {pack.sources.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="small"><ExternalLink size={11} /> {s.title}</a>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function RadarTab() {
  const trends = useLiveQuery(() => db.trends.orderBy('createdAt').reverse().toArray(), []) ?? [];
  const [focus, setFocus] = useState('');
  const [busy, setBusy] = useState(false);

  const scout = async () => {
    setBusy(true);
    try {
      const { text, sources } = await generateText(radarPrompt(focus), { search: true });
      const items = extractJson<Omit<ScoutedTrend, 'id' | 'sources' | 'query' | 'favorite' | 'createdAt'>[]>(text);
      const now = Date.now();
      await db.trends.bulkAdd(items.map((t, i) => ({
        ...t, hashtags: t.hashtags ?? [], id: uid(), sources, query: focus, favorite: false, createdAt: now - i,
      })));
      toast(`${items.length} trends garimpadas`);
    } catch (e: any) {
      toast(e.message, 'err');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="stack">
      <div className="panel stack">
        <div className="panel-title"><Radar size={16} /> Garimpar trends na internet agora</div>
        <p className="small muted">Usa o Gemini com Google Search para pesquisar o que está viralizando hoje e já devolve prompts de imagem e vídeo. Requer a chave da API em Configurações.</p>
        <div className="row" style={{ flexWrap: 'nowrap' }}>
          <input className="input" value={focus} onChange={(e) => setFocus(e.target.value)} placeholder="Foco opcional: frutas, idosos, nicho fitness, humor, ASMR, produtos…" onKeyDown={(e) => e.key === 'Enter' && !busy && scout()} />
          <Button variant="primary" disabled={busy} onClick={scout}>{busy ? <><div className="spinner" style={{ width: 14, height: 14 }} /> Pesquisando…</> : <><Radar size={15} /> Garimpar</>}</Button>
        </div>
        <Chips value="" onChange={(v: string) => setFocus(v)} options={['novela das frutas', 'idosos/velhinhos', 'objetos falando', 'ASMR satisfatório', 'humor POV', 'podcast IA', 'nicho beleza'].map((v) => ({ v, l: v }))} />
      </div>
      {trends.length === 0 ? (
        <Empty icon={<Radar size={26} />} title="Nenhuma trend garimpada ainda" text="Clique em Garimpar para buscar as trends do momento." />
      ) : (
        <div className="list">
          {trends.map((t) => (
            <details key={t.id} className="task" style={{ padding: '12px 14px' }}>
              <summary style={{ cursor: 'pointer', listStyle: 'none' }}>
                <div className="row-between">
                  <div>
                    <b>{t.name}</b> {t.query && <span className="badge" style={{ marginLeft: 6 }}>{t.query}</span>}
                    <div className="small muted">{t.summary}</div>
                  </div>
                  <div className="row" style={{ gap: 4, flexWrap: 'nowrap' }}>
                    <button className="icon-btn" style={{ color: t.favorite ? 'var(--accent)' : undefined }} onClick={(e) => { e.preventDefault(); db.trends.update(t.id, { favorite: !t.favorite }); }}><Star size={15} fill={t.favorite ? 'currentColor' : 'none'} /></button>
                    <button className="icon-btn" onClick={(e) => { e.preventDefault(); db.trends.delete(t.id); }}><Trash2 size={15} /></button>
                  </div>
                </div>
              </summary>
              <div className="stack" style={{ marginTop: 12, gap: 10 }}>
                <div className="small"><b>Por que viraliza:</b> <span className="muted">{t.whyViral}</span></div>
                <div className="small"><b>Formato:</b> <span className="muted">{t.format}</span></div>
                <div className="small"><b>Gancho:</b> “{t.hook}”</div>
                <div className="grid-2">
                  <PromptBox title="Nano Banana" value={t.imagePrompt} rows={6} />
                  <PromptBox title="VEO" value={t.videoPrompt} rows={6} />
                </div>
                <div className="small muted">{t.hashtags.map((h) => '#' + h).join(' ')}</div>
                {t.sources.length > 0 && (
                  <div className="row" style={{ gap: 12 }}>
                    {t.sources.slice(0, 6).map((s, i) => <a key={i} className="small" href={s.url} target="_blank" rel="noreferrer"><ExternalLink size={11} /> {s.title}</a>)}
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function Trends() {
  const [tab, setTab] = useState<'library' | 'radar'>('library');
  const [open, setOpen] = useState<TrendPack | null>(null);
  if (open) return <PackBuilder pack={open} onBack={() => setOpen(null)} />;

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Trends</h1>
          <p>Formatos virais garimpados da internet, com elenco, falas e prompts prontos.</p>
        </div>
        <div className="tabs">
          <button className={`tab ${tab === 'library' ? 'on' : ''}`} onClick={() => setTab('library')}>Biblioteca</button>
          <button className={`tab ${tab === 'radar' ? 'on' : ''}`} onClick={() => setTab('radar')}>Radar ao vivo</button>
        </div>
      </div>
      {tab === 'radar' ? <RadarTab /> : (
        <div className="stack" style={{ gap: 26 }}>
          {CATS.map((c) => {
            const packs = TREND_PACKS.filter((p) => p.category === c);
            if (!packs.length) return null;
            return (
              <div key={c}>
                <div className="section-label" style={{ marginBottom: 10 }}>{c}</div>
                <div className="cards" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
                  {packs.map((p) => <PackCard key={p.id} p={p} onOpen={() => setOpen(p)} />)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
