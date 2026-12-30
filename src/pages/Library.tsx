import { useState } from 'react';
import { BookMarked, Download, Star, Trash2 } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { Button, Chips, CopyButton, Empty } from '../components/ui';
import { saveBlob } from '../lib/platform';

const KINDS = [{ v: 'all', l: 'Todos' }, { v: 'image', l: 'Nano Banana' }, { v: 'video', l: 'VEO' }, { v: 'fav', l: '★ Favoritos' }];

export default function Library() {
  const prompts = useLiveQuery(() => db.prompts.orderBy('createdAt').reverse().toArray(), []) ?? [];
  const [k, setK] = useState('all');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<string | null>(null);

  const list = prompts
    .filter((p) => k === 'all' || (k === 'fav' ? p.favorite : p.kind === k))
    .filter((p) => !q || (p.title + p.prompt).toLowerCase().includes(q.toLowerCase()));

  const exportTxt = () => {
    const txt = list.map((p) => `### ${p.title} [${p.kind}]\n${p.prompt}`).join('\n\n---\n\n');
    saveBlob(new Blob([txt], { type: 'text/plain' }), 'prompts.txt');
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Biblioteca de prompts</h1>
          <p>Prompts salvos dos estúdios, prontos para reutilizar.</p>
        </div>
        {list.length > 0 && <Button onClick={exportTxt}><Download size={15} /> Exportar .txt</Button>}
      </div>
      <div className="row-between" style={{ marginBottom: 14 }}>
        <Chips value={k} onChange={setK} options={KINDS} />
        <input className="input" style={{ width: 260 }} placeholder="Buscar…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {list.length === 0 ? (
        <Empty icon={<BookMarked size={26} />} title="Nada salvo ainda" text="Use o botão “Salvar” nos estúdios para guardar prompts aqui." />
      ) : (
        <div className="list">
          {list.map((p) => (
            <div key={p.id} className="task">
              <div className="task-head" style={{ alignItems: 'center' }}>
                <button className="icon-btn" style={{ color: p.favorite ? 'var(--accent)' : undefined }} onClick={() => db.prompts.update(p.id, { favorite: !p.favorite })}>
                  <Star size={16} fill={p.favorite ? 'currentColor' : 'none'} />
                </button>
                <div style={{ flex: 1, minWidth: 0, cursor: 'pointer' }} onClick={() => setOpen(open === p.id ? null : p.id)}>
                  <div className="task-title">{p.title}</div>
                  <div className="small muted">{p.kind === 'image' ? 'Nano Banana' : 'VEO'} · {new Date(p.createdAt).toLocaleString('pt-BR')}</div>
                </div>
                <CopyButton size="sm" text={p.prompt} />
                <button className="icon-btn" onClick={() => db.prompts.delete(p.id)}><Trash2 size={15} /></button>
              </div>
              {open === p.id && <div className="task-body" style={{ paddingLeft: 14 }}><pre className="mono small" style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{p.prompt}</pre></div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
