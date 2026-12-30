import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Avatar } from '../db';
import { AvatarFace } from './ui';
import { label, NICHES } from '../lib/options';

export function useAvatars() {
  return useLiveQuery(() => db.avatars.orderBy('updatedAt').reverse().toArray(), []) ?? [];
}

export function useCover(a?: Avatar) {
  return useLiveQuery(async () => {
    if (!a) return undefined;
    if (a.coverMediaId) return db.media.get(a.coverMediaId);
    return db.media.where('avatarId').equals(a.id).filter((m) => m.kind === 'image').first();
  }, [a?.id, a?.coverMediaId]);
}

function PickerItem({ a, on, onClick }: { a: Avatar; on: boolean; onClick: () => void }) {
  const cover = useCover(a);
  return (
    <button className={`view-tile ${on ? 'on' : ''}`} onClick={onClick} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <AvatarFace avatar={a} cover={cover} size={36} />
      <div style={{ minWidth: 0 }}>
        <div style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.name || 'Sem nome'}</div>
        <div className="small">{a.age} · {label(NICHES, a.niche)}</div>
      </div>
    </button>
  );
}

export function AvatarPicker({ value, onChange }: { value?: string; onChange: (id: string) => void }) {
  const avatars = useAvatars();
  if (!avatars.length) return <p className="muted">Nenhum avatar criado ainda.</p>;
  return (
    <div className="view-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))' }}>
      {avatars.map((a) => <PickerItem key={a.id} a={a} on={a.id === value} onClick={() => onChange(a.id)} />)}
    </div>
  );
}
