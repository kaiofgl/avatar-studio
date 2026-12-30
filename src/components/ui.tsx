import { useEffect, useMemo, useState, type ReactNode, type MouseEvent as RME } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { copyText } from '../lib/platform';
import type { Opt } from '../lib/options';
import type { Avatar, Media } from '../db';
import { Portrait } from './Portrait';

export function Button({
  children, onClick, variant = 'default', size, disabled, title, type = 'button',
}: {
  children: ReactNode; onClick?: (e: RME) => void; variant?: 'default' | 'primary' | 'ghost' | 'danger';
  size?: 'sm'; disabled?: boolean; title?: string; type?: 'button' | 'submit';
}) {
  return (
    <button type={type} className={`btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''}`} onClick={onClick} disabled={disabled} title={title}>
      {children}
    </button>
  );
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

export function Select({ value, onChange, options, placeholder }: {
  value: string; onChange: (v: string) => void; options: Opt[]; placeholder?: string;
}) {
  return (
    <select className="input" value={value} onChange={(e) => onChange(e.target.value)}>
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {options.map((o) => <option key={o.v + o.l} value={o.v}>{o.l}</option>)}
    </select>
  );
}

export function Chips({ value, onChange, options, multi }: {
  value: string | string[]; onChange: (v: any) => void; options: Opt[]; multi?: boolean;
}) {
  const sel = (v: string) => (multi ? (value as string[]).includes(v) : value === v);
  return (
    <div className="chips">
      {options.map((o) => (
        <button
          type="button" key={o.v} className={`chip ${sel(o.v) ? 'chip-on' : ''}`}
          onClick={() => {
            if (!multi) return onChange(o.v);
            const arr = value as string[];
            onChange(arr.includes(o.v) ? arr.filter((x) => x !== o.v) : [...arr, o.v]);
          }}
        >
          {o.l}
        </button>
      ))}
    </div>
  );
}

export function CopyButton({ text, label = 'Copiar', size }: { text: string; label?: string; size?: 'sm' }) {
  const [ok, setOk] = useState(false);
  return (
    <Button size={size} onClick={async () => { await copyText(text); setOk(true); setTimeout(() => setOk(false), 1400); }}>
      {ok ? <Check size={14} /> : <Copy size={14} />} {ok ? 'Copiado' : label}
    </Button>
  );
}

export function PromptBox({ value, onChange, rows = 10, actions, title }: {
  value: string; onChange?: (v: string) => void; rows?: number; actions?: ReactNode; title?: string;
}) {
  return (
    <div className="promptbox">
      <div className="promptbox-head">
        <span>{title ?? 'Prompt'}</span>
        <span className="muted small">{value.split(/\s+/).filter(Boolean).length} palavras</span>
      </div>
      <textarea className="promptbox-text" rows={rows} value={value} readOnly={!onChange}
        onChange={(e) => onChange?.(e.target.value)} spellCheck={false} />
      <div className="promptbox-actions">
        <CopyButton text={value} />
        {actions}
      </div>
    </div>
  );
}

export function Modal({ open, onClose, title, children, wide }: {
  open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean;
}) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  if (!open) return null;
  return (
    <div className="modal-bg" onMouseDown={onClose}>
      <div className={`modal ${wide ? 'modal-wide' : ''}`} onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export function Empty({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="empty">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p className="muted">{text}</p>
      {action}
    </div>
  );
}

export function useObjectUrl(blob?: Blob) {
  const url = useMemo(() => (blob ? URL.createObjectURL(blob) : undefined), [blob]);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  return url;
}

export function MediaThumb({ media, controls }: { media: Media; controls?: boolean }) {
  const url = useObjectUrl(media.blob);
  if (!url) return null;
  return media.kind === 'video'
    ? <video src={url} controls={controls} muted={!controls} loop playsInline className="thumb-media" onMouseEnter={(e) => !controls && e.currentTarget.play()} onMouseLeave={(e) => !controls && e.currentTarget.pause()} />
    : <img src={url} className="thumb-media" alt={media.label} />;
}

export function AvatarFace({ avatar, size = 44, cover }: { avatar?: Avatar; size?: number; cover?: Media }) {
  const url = useObjectUrl(cover?.blob);
  const src = url ?? avatar?.refImage;
  return (
    <div className={`face face-${avatar?.gender ?? 'none'}`} style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {src ? <img src={src} alt="" /> : avatar ? <Portrait a={avatar} /> : '?'}
    </div>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="toggle-track"><span className="toggle-dot" /></span>
      <span>{label}</span>
    </label>
  );
}

/* ---------- Toasts ---------- */
type ToastT = { id: number; text: string; kind: 'ok' | 'err' };
let push: ((t: Omit<ToastT, 'id'>) => void) | null = null;
export const toast = (text: string, kind: 'ok' | 'err' = 'ok') => push?.({ text, kind });

export function Toaster() {
  const [items, setItems] = useState<ToastT[]>([]);
  useEffect(() => {
    push = (t) => {
      const id = Date.now() + Math.random();
      setItems((x) => [...x, { ...t, id }]);
      setTimeout(() => setItems((x) => x.filter((i) => i.id !== id)), t.kind === 'err' ? 7000 : 2600);
    };
    return () => { push = null; };
  }, []);
  return (
    <div className="toaster">
      {items.map((t) => <div key={t.id} className={`toast toast-${t.kind}`}>{t.text}</div>)}
    </div>
  );
}
