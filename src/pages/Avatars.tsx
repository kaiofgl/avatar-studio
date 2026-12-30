import { useState } from 'react';
import { Camera, Copy as Dup, Image as ImageIcon, Loader2, Plus, Search, Sparkles, Star, Trash2, Video } from 'lucide-react';
import { db, uid, type Avatar, type Media } from '../db';
import { useAvatars, useCover } from '../components/AvatarPicker';
import { Button, Chips, toast, useObjectUrl } from '../components/ui';
import { Portrait } from '../components/Portrait';
import { useNav } from '../nav';
import { GENDERS, label, NICHES } from '../lib/options';
import { PRESETS, PRESET_TAGS, presetToAvatar, type AvatarPreset } from '../lib/presets';
import { VIEWS, buildViewPrompt } from '../lib/prompts';
import { generateImage } from '../lib/gemini';
import { fileToRefDataUrl } from './AvatarEditor';

/** Gera a foto-mestre realista (rosto frontal) e define como capa + referência. */
async function generateCover(a: Avatar) {
  const view = VIEWS.find((v) => v.id === 'front')!;
  const prompt = buildViewPrompt(a, view, { useRef: false });
  const blob = await generateImage(prompt, { aspect: view.aspect });
  const m: Media = { id: uid(), avatarId: a.id, kind: 'image', mime: blob.type, blob, prompt, label: 'Foto-mestre', createdAt: Date.now() };
  await db.media.add(m);
  await db.avatars.update(a.id, { coverMediaId: m.id, refImage: a.refImage || (await fileToRefDataUrl(blob)), updatedAt: Date.now() });
}

function AvatarCard({ a }: { a: Avatar }) {
  const { go } = useNav();
  const cover = useCover(a);
  const objUrl = useObjectUrl(cover?.blob);
  const coverUrl = objUrl ?? a.refImage;
  const [busy, setBusy] = useState(false);

  const stop = (fn: () => unknown) => (e: React.MouseEvent) => { e.stopPropagation(); fn(); };
  const duplicate = async () => {
    await db.avatars.add({ ...a, id: uid(), name: a.name + ' (cópia)', coverMediaId: undefined, createdAt: Date.now(), updatedAt: Date.now() });
    toast('Avatar duplicado');
  };
  const remove = async () => {
    if (!confirm(`Excluir "${a.name}"? As mídias geradas também serão removidas.`)) return;
    await db.transaction('rw', db.avatars, db.media, async () => {
      await db.media.where('avatarId').equals(a.id).delete();
      await db.avatars.delete(a.id);
    });
    toast('Avatar excluído');
  };
  const photo = async () => {
    setBusy(true);
    try { await generateCover(a); toast('Foto realista gerada e definida como capa'); }
    catch (e: any) { toast(e.message ?? String(e), 'err'); }
    finally { setBusy(false); }
  };

  return (
    <div className="card" onClick={() => go('avatar-edit', a.id)}>
      <div className={`card-media face-${a.gender}`}>
        {coverUrl ? <img src={coverUrl} alt="" /> : <Portrait a={a} />}
        <span className="card-badge"><span className={`badge badge-${a.gender}`}>{a.kind === 'character' ? 'Personagem' : label(GENDERS, a.gender)}</span></span>
        <button className="icon-btn" style={{ position: 'absolute', top: 8, right: 8, color: a.favorite ? 'var(--accent)' : undefined }}
          onClick={stop(() => db.avatars.update(a.id, { favorite: !a.favorite }))}>
          <Star size={17} fill={a.favorite ? 'currentColor' : 'none'} />
        </button>
        {!coverUrl && (
          <button className="btn btn-sm card-photo-btn" disabled={busy} onClick={stop(photo)}>
            {busy ? <Loader2 size={14} className="spin" /> : <Camera size={14} />} {busy ? 'Gerando…' : 'Gerar foto real'}
          </button>
        )}
      </div>
      <div className="card-body">
        <div style={{ fontWeight: 650 }}>{a.name || 'Sem nome'}</div>
        <div className="small muted">{a.kind === 'character' ? 'Personagem' : `${a.age} anos`} · {label(NICHES, a.niche)}</div>
        <div className="row" style={{ marginTop: 8, gap: 4 }}>
          <button className="icon-btn" title="Estúdio de imagem" onClick={stop(() => go('images', a.id))}><ImageIcon size={16} /></button>
          <button className="icon-btn" title="Estúdio VEO" onClick={stop(() => go('veo', a.id))}><Video size={16} /></button>
          <button className="icon-btn" title="Duplicar" onClick={stop(duplicate)}><Dup size={16} /></button>
          <button className="icon-btn" title="Excluir" onClick={stop(remove)} style={{ marginLeft: 'auto' }}><Trash2 size={16} /></button>
        </div>
      </div>
    </div>
  );
}

function PresetCard({ p, added, onUse }: { p: AvatarPreset; added: boolean; onUse: (open: boolean) => void }) {
  const d = p.data;
  return (
    <div className="card" onClick={() => onUse(true)}>
      <div className={`card-media face-${d.gender}`}>
        <Portrait a={d} />
        <span className="card-badge"><span className="badge">{p.tag}</span></span>
      </div>
      <div className="card-body">
        <div style={{ fontWeight: 650 }}>{d.name}</div>
        <div className="small muted">{d.kind === 'character' ? 'Personagem' : `${d.age} anos · ${label(GENDERS, d.gender)}`}</div>
        <div className="small" style={{ marginTop: 6, minHeight: 34 }}>{p.pitch}</div>
        <div className="row" style={{ marginTop: 8, gap: 6 }}>
          <Button size="sm" variant="primary" onClick={(e) => { e.stopPropagation(); onUse(true); }}><Sparkles size={14} /> Usar</Button>
          <Button size="sm" onClick={(e) => { e.stopPropagation(); onUse(false); }}>{added ? '+ Outro igual' : '+ Adicionar'}</Button>
        </div>
      </div>
    </div>
  );
}

export default function Avatars() {
  const { go } = useNav();
  const avatars = useAvatars();
  const [tab, setTab] = useState<'mine' | 'presets'>('mine');
  const [q, setQ] = useState('');
  const [g, setG] = useState('all');
  const [tag, setTag] = useState('all');
  const showPresets = tab === 'presets' || avatars.length === 0;

  const list = avatars
    .filter((a) => g === 'all' || (g === 'fav' ? a.favorite : g === 'character' ? a.kind === 'character' : a.gender === g && a.kind !== 'character'))
    .filter((a) => !q || (a.name + ' ' + a.niche + ' ' + label(NICHES, a.niche)).toLowerCase().includes(q.toLowerCase()));

  const presets = PRESETS
    .filter((p) => tag === 'all' || p.tag === tag)
    .filter((p) => !q || (p.data.name + ' ' + p.pitch + ' ' + p.tag).toLowerCase().includes(q.toLowerCase()));

  const names = new Set(avatars.map((a) => a.name));
  const usePreset = async (p: AvatarPreset, open: boolean) => {
    const a = presetToAvatar(p);
    await db.avatars.add(a);
    toast(`"${a.name}" adicionado aos seus avatares`);
    if (open) go('avatar-edit', a.id);
  };
  const addAll = async () => {
    const todo = presets.filter((p) => !names.has(p.data.name)).map(presetToAvatar);
    await db.avatars.bulkAdd(todo);
    toast(`${todo.length} avatares adicionados`);
    setTab('mine');
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Avatares</h1>
          <p>Personagens digitais consistentes. Comece de um modelo pronto ou crie do zero.</p>
        </div>
        <Button variant="primary" onClick={() => go('avatar-edit')}><Plus size={16} /> Novo avatar</Button>
      </div>

      <div className="row-between" style={{ marginBottom: 16, gap: 12, flexWrap: 'wrap' }}>
        <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
          {avatars.length > 0 && (
            <Chips value={tab} onChange={(v) => setTab(v)} options={[{ v: 'mine', l: `Meus avatares (${avatars.length})` }, { v: 'presets', l: `Modelos prontos (${PRESETS.length})` }]} />
          )}
        </div>
        <div style={{ position: 'relative', width: 260 }}>
          <Search size={15} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--muted)' }} />
          <input className="input" style={{ paddingLeft: 32 }} placeholder="Buscar nome, nicho…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>

      {showPresets ? (
        <>
          {avatars.length === 0 && (
            <div className="panel" style={{ marginBottom: 16 }}>
              <b>Você ainda não tem avatares.</b> <span className="muted">Escolha um modelo pronto abaixo (pessoas comuns, realistas) e ajuste o que quiser — ou crie do zero.</span>
            </div>
          )}
          <div className="row-between" style={{ marginBottom: 14, gap: 12, flexWrap: 'wrap' }}>
            <Chips value={tag} onChange={setTag} options={[{ v: 'all', l: 'Todos' }, ...PRESET_TAGS.map((t) => ({ v: t, l: t }))]} />
            <Button size="sm" onClick={addAll}><Plus size={14} /> Adicionar todos ({presets.filter((p) => !names.has(p.data.name)).length})</Button>
          </div>
          <div className="cards">
            {presets.map((p) => <PresetCard key={p.id} p={p} added={names.has(p.data.name)} onUse={(open) => usePreset(p, open)} />)}
          </div>
        </>
      ) : (
        <>
          <div style={{ marginBottom: 14 }}>
            <Chips value={g} onChange={setG} options={[{ v: 'all', l: 'Todos' }, ...GENDERS, { v: 'character', l: 'Personagens' }, { v: 'fav', l: '★ Favoritos' }]} />
          </div>
          <div className="cards">{list.map((a) => <AvatarCard key={a.id} a={a} />)}</div>
        </>
      )}
    </div>
  );
}
