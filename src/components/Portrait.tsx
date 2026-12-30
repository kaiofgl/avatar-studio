import type { Avatar } from '../db';

/** Mapeia o texto do prompt para uma cor aproximada (só para o retrato placeholder). */
const SKIN: [RegExp, string][] = [
  [/porcelain/, '#f3d9c8'], [/pink undertones|freckles/, '#eccab4'], [/light olive/, '#d9b48f'],
  [/olive skin with warm/, '#c99a6e'], [/sun-kissed|medium tan/, '#c58c5f'], [/cool-toned medium/, '#a06f4f'],
  [/golden-brown/, '#b07848'], [/caramel/, '#9a6339'], [/deep brown/, '#6b4126'], [/ebony/, '#4a2c1a'],
];
const HAIR: [RegExp, string][] = [
  [/snow-white/, '#ece9e4'], [/silver|salt-and-pepper|grey/, '#a7a39e'], [/platinum/, '#eadfbd'],
  [/honey|golden blonde|dirty blonde/, '#c69a55'], [/copper|ginger/, '#b4562a'], [/auburn|burgundy/, '#7a2a24'],
  [/pink/, '#e7a2bd'], [/caramel|highlights/, '#6d4528'], [/chestnut|ash brown/, '#5a3a24'],
  [/dark brown/, '#3a2518'], [/black/, '#161212'],
];
const pick = (map: [RegExp, string][], text: string, fb: string) => map.find(([r]) => r.test(text))?.[1] ?? fb;

/** Retrato estilizado (cabeça + ombros) com tom de pele, cabelo e roupa do avatar. */
export function Portrait({ a }: { a: Partial<Avatar> }) {
  if (a.kind === 'character') {
    const d = a.characterDesc ?? '';
    const c = /strawberr|red/.test(d) ? '#e0413d' : /banana|yellow/.test(d) ? '#f2cf3a' : /grape|purple/.test(d) ? '#7c3fa0' : /green|avocado|lime/.test(d) ? '#6fae3c' : /orange|mango/.test(d) ? '#f08a2c' : '#c08a5a';
    return (
      <svg viewBox="0 0 120 160" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="120" height="160" fill="#1c1a26" />
        <ellipse cx="60" cy="88" rx="38" ry="44" fill={c} />
        <path d="M44 46 Q60 30 76 46 Q66 42 60 50 Q54 42 44 46Z" fill="#3f8f3a" />
        <ellipse cx="47" cy="82" rx="8" ry="10" fill="#fff" /><ellipse cx="73" cy="82" rx="8" ry="10" fill="#fff" />
        <circle cx="48" cy="84" r="4.5" fill="#222" /><circle cx="72" cy="84" r="4.5" fill="#222" />
        <path d="M48 104 Q60 116 72 104" stroke="#5a1a1a" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  const skin = pick(SKIN, a.skinTone ?? '', '#c58c5f');
  const hair = pick(HAIR, a.hairColor ?? '', '#3a2518');
  const len = a.hairLength ?? '';
  const female = a.gender === 'female';
  const long = /long|mid-back|waist|shoulder/.test(len) && !/bun|ponytail/.test(a.hairStyle ?? '');
  const bald = /shaved|balding/.test(len + (a.hairStyle ?? ''));
  const beard = !!a.facialHair && a.facialHair !== 'mustache';
  const elder = (a.age ?? 30) >= 65;
  const shirt = female ? '#5b4a7a' : '#34485e';
  return (
    <svg viewBox="0 0 120 160" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="bgp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a2735" /><stop offset="1" stopColor="#17151f" />
        </linearGradient>
      </defs>
      <rect width="120" height="160" fill="url(#bgp)" />
      {long && <path d="M30 60 Q28 120 36 138 L84 138 Q92 120 90 60 Z" fill={hair} />}
      <path d="M18 160 Q20 126 60 120 Q100 126 102 160 Z" fill={shirt} />
      <rect x="50" y="98" width="20" height="26" rx="8" fill={skin} />
      <ellipse cx="60" cy="72" rx="24" ry="30" fill={skin} />
      {!bald && <path d={female || long ? 'M34 72 Q32 38 60 38 Q90 38 86 72 Q80 52 60 50 Q42 52 34 72Z' : 'M36 64 Q36 40 60 40 Q84 40 84 64 Q78 50 60 50 Q42 50 36 64Z'} fill={hair} />}
      {/bun/.test(a.hairStyle ?? '') && <circle cx="60" cy="36" r="10" fill={hair} />}
      {beard && <path d="M38 78 Q40 104 60 104 Q80 104 82 78 Q76 94 60 94 Q44 94 38 78Z" fill={hair} opacity=".85" />}
      {/mustache/.test(a.facialHair ?? '') && <path d="M50 84 Q60 80 70 84 Q60 88 50 84Z" fill={hair} />}
      <ellipse cx="50" cy="72" rx="2.6" ry="3" fill="#2a1d17" /><ellipse cx="70" cy="72" rx="2.6" ry="3" fill="#2a1d17" />
      <path d="M52 88 Q60 92 68 88" stroke="#7a4a3a" strokeWidth="2" fill="none" strokeLinecap="round" />
      {(elder || /glasses/.test(a.distinctive ?? '')) && (
        <g stroke="#1b1b1b" strokeWidth="1.6" fill="none"><circle cx="50" cy="72" r="7" /><circle cx="70" cy="72" r="7" /><path d="M57 72 H63" /></g>
      )}
      {elder && <path d="M44 62 Q50 60 56 62 M64 62 Q70 60 76 62" stroke="#00000033" strokeWidth="1.2" fill="none" />}
    </svg>
  );
}
