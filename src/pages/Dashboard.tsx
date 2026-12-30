import { useLiveQuery } from 'dexie-react-hooks';
import { Image as ImageIcon, KeyRound, Plus, Users, Video } from 'lucide-react';
import { db, getSetting } from '../db';
import { useAvatars, useCover } from '../components/AvatarPicker';
import { AvatarFace, Button } from '../components/ui';
import { useNav } from '../nav';
import type { Avatar } from '../db';
import { label, NICHES } from '../lib/options';

function MiniAvatar({ a }: { a: Avatar }) {
  const { go } = useNav();
  const cover = useCover(a);
  return (
    <div className="list-row clickable" onClick={() => go('avatar-edit', a.id)}>
      <AvatarFace avatar={a} cover={cover} size={38} />
      <div style={{ flex: 1 }}>
        <b>{a.name}</b>
        <div className="small muted">{a.age} anos · {label(NICHES, a.niche)}</div>
      </div>
      <button className="icon-btn" title="Imagem" onClick={(e) => { e.stopPropagation(); go('images', a.id); }}><ImageIcon size={16} /></button>
      <button className="icon-btn" title="VEO" onClick={(e) => { e.stopPropagation(); go('veo', a.id); }}><Video size={16} /></button>
    </div>
  );
}

export default function Dashboard() {
  const { go } = useNav();
  const avatars = useAvatars();
  const mediaCount = useLiveQuery(() => db.media.count(), []) ?? 0;
  const promptCount = useLiveQuery(() => db.prompts.count(), []) ?? 0;
  const hasKey = useLiveQuery(() => getSetting('geminiKey', ''), []);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Painel</h1>
          <p>Seus avatares, prompts e mídias geradas.</p>
        </div>
        <div className="row">
          <Button variant="primary" onClick={() => go('avatar-edit')}><Plus size={16} /> Novo avatar</Button>
        </div>
      </div>

      {hasKey === '' && (
        <div className="callout row-between" style={{ marginBottom: 18 }}>
          <span><KeyRound size={14} style={{ verticalAlign: -2 }} /> Todos os prompts funcionam sem chave (copie e cole no Gemini/Flow). Para gerar imagens e vídeos direto no app, adicione sua chave da API Gemini.</span>
          <Button size="sm" onClick={() => go('settings')}>Configurar</Button>
        </div>
      )}

      <div className="grid-3" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 20 }}>
        <div className="stat"><div className="stat-n">{avatars.length}</div><div className="stat-l">Avatares</div></div>
        <div className="stat"><div className="stat-n">{promptCount}</div><div className="stat-l">Prompts salvos</div></div>
        <div className="stat"><div className="stat-n">{mediaCount}</div><div className="stat-l">Mídias geradas</div></div>
      </div>

      <div>
        <div className="panel">
          <div className="panel-title"><Users size={16} /> Avatares recentes</div>
          {avatars.length === 0 ? <p className="muted">Nenhum avatar ainda.</p> : (
            <div className="list">{avatars.slice(0, 6).map((a) => <MiniAvatar key={a.id} a={a} />)}</div>
          )}
        </div>
      </div>
    </div>
  );
}
