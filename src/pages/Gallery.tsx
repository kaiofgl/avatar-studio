import { useState } from 'react';
import { Download, GalleryHorizontalEnd, Trash2, UserCheck } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Media } from '../db';
import { useAvatars } from '../components/AvatarPicker';
import { Button, Chips, CopyButton, Empty, MediaThumb, Modal, Select, toast } from '../components/ui';
import { saveBlob } from '../lib/platform';
import { fileToRefDataUrl } from './AvatarEditor';

export default function Gallery() {
  const avatars = useAvatars();
  const [aid, setAid] = useState('');
  const [kind, setKind] = useState('all');
  const [view, setView] = useState<Media | null>(null);
  const media = useLiveQuery(() => db.media.orderBy('createdAt').reverse().toArray(), []) ?? [];
  const list = media.filter((m) => (!aid || m.avatarId === aid) && (kind === 'all' || m.kind === kind));
  const nameOf = (id?: string) => avatars.find((a) => a.id === id)?.name ?? '—';

  const setRef = async (m: Media) => {
    if (!m.avatarId) return;
    await db.avatars.update(m.avatarId, { refImage: await fileToRefDataUrl(m.blob), coverMediaId: m.id, updatedAt: Date.now() });
    toast('Definida como referência e capa');
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Galeria</h1>
          <p>Imagens e vídeos gerados pela API, organizados por avatar.</p>
        </div>
      </div>
      <div className="row-between" style={{ marginBottom: 14 }}>
        <Chips value={kind} onChange={setKind} options={[{ v: 'all', l: 'Tudo' }, { v: 'image', l: 'Imagens' }, { v: 'video', l: 'Vídeos' }]} />
        <div style={{ width: 240 }}><Select value={aid} onChange={setAid} options={avatars.map((a) => ({ v: a.id, l: a.name }))} placeholder="Todos os avatares" /></div>
      </div>
      {list.length === 0 ? (
        <Empty icon={<GalleryHorizontalEnd size={26} />} title="Galeria vazia" text="Gere imagens ou vídeos nos estúdios (requer chave da API Gemini)." />
      ) : (
        <div className="cards" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
          {list.map((m) => (
            <div key={m.id} className="card" onClick={() => setView(m)}>
              <div className="card-media" style={{ aspectRatio: '9/16' }}>
                <MediaThumb media={m} />
                <span className="card-badge"><span className="badge">{m.kind === 'video' ? '🎬' : '🖼'} {m.label}</span></span>
              </div>
              <div className="card-body"><span className="small muted">{nameOf(m.avatarId)} · {new Date(m.createdAt).toLocaleDateString('pt-BR')}</span></div>
            </div>
          ))}
        </div>
      )}
      <Modal open={!!view} onClose={() => setView(null)} title={view ? `${nameOf(view.avatarId)} · ${view.label}` : ''} wide>
        {view && (
          <div className="split">
            <div className="result" style={{ minHeight: 300 }}><MediaThumb media={view} controls /></div>
            <div className="stack">
              <pre className="mono small" style={{ whiteSpace: 'pre-wrap', background: 'var(--bg-2)', padding: 12, borderRadius: 8, maxHeight: 360, overflow: 'auto', margin: 0 }}>{view.prompt}</pre>
              <div className="row">
                <CopyButton text={view.prompt} label="Copiar prompt" />
                <Button onClick={() => saveBlob(view.blob, `${nameOf(view.avatarId)}-${view.label}.${view.kind === 'video' ? 'mp4' : 'png'}`.replace(/\s+/g, '_'))}><Download size={14} /> Baixar</Button>
                {view.kind === 'image' && <Button onClick={() => setRef(view)}><UserCheck size={14} /> Usar como referência</Button>}
                <Button variant="danger" onClick={async () => { await db.media.delete(view.id); setView(null); }}><Trash2 size={14} /></Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
