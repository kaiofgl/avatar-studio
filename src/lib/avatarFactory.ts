import { uid, type Avatar, type Gender } from '../db';
import * as O from './options';

const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
const rand = (min: number, max: number) => Math.floor(min + Math.random() * (max - min + 1));

const F_NAMES = ['Ana Clara', 'Bia Rocha', 'Luana Prado', 'Júlia Mendes', 'Camila Duarte', 'Mari Lopes', 'Larissa Nunes', 'Sofia Reis', 'Bruna Vidal', 'Isa Moura', 'Nathy Alves', 'Carol Sena', 'Thaís Ribeiro', 'Gabi Freitas', 'Duda Cardoso', 'Vivi Teixeira', 'Rayssa Gomes', 'Kelly Santos', 'Aline Barros', 'Paula Monteiro', 'Lari Castro', 'Jéssica Pires'];
const M_NAMES = ['Lucas Prado', 'Rafa Mendes', 'Gui Torres', 'Pedro Lins', 'Thiago Rocha', 'Bruno Sales', 'Caio Duarte', 'Leo Martins', 'Davi Costa', 'Matheus Reis', 'João Vitor', 'Felipe Araújo', 'Wesley Santos', 'Igor Pacheco', 'Renan Lima', 'Diego Farias', 'Murilo Campos', 'Vini Correia', 'Henrique Lopes', 'Edu Batista'];
const N_NAMES = ['Alex Moura', 'Sam Duarte', 'Kai Lopes', 'Noa Reis'];

const DISTINCTIVE = ['', '', 'light freckles across the nose and cheeks', 'a small beauty mark above the upper lip on the left side', 'dimples when smiling', 'a tiny nose piercing (stud) on the left nostril', 'thick defined eyebrows', 'a subtle gap between the front teeth', 'small gold hoop earrings', 'a faint scar on the chin', 'slightly crooked front tooth', 'visible acne scars on the cheeks', 'a small tattoo on the forearm', 'thin silver glasses', 'dark under-eye circles', 'a mole on the neck', 'slightly uneven eyebrows'];
const OUTFITS_F = ['a fitted white ribbed tank top and light-wash high-waisted jeans', 'an oversized beige knit sweater and gold minimal necklace', 'a black sports bra under an open grey zip hoodie', 'a sage-green linen button-up shirt', 'a cream satin blouse with delicate gold jewelry', 'a faded band t-shirt and denim shorts', 'a black oversized t-shirt and wired earbuds', 'a pastel pajama set', 'a plain white t-shirt and gym leggings', 'a denim jacket over a floral dress', 'a work polo shirt with a name tag'];
const OUTFITS_M = ['a plain heather-grey crew-neck t-shirt', 'a navy overshirt over a white tee', 'a black fitted gym t-shirt', 'a light-blue oxford shirt with sleeves rolled up', 'an olive-green hoodie', 'a Brazilian soccer jersey', 'a faded black t-shirt and bermuda shorts', 'a plaid flannel shirt', 'a white polo shirt', 'a delivery app work jacket', 'a tank top and flip-flops'];
const SETTINGS = ['a cozy bedroom with warm fairy lights and plants', 'a bright minimalist apartment living room', 'a modern kitchen with white counters', 'a home office with bookshelves', 'a sunny balcony with plants', 'a small apartment kitchen with a dish rack and fridge magnets', 'a car interior, parked, daylight through the windshield', 'a bathroom mirror with toiletries on the sink', 'a neighborhood bakery counter', 'a bus stop on a city street', 'a messy bedroom with clothes on a chair', 'a supermarket aisle', 'a gym locker room', 'a backyard with a plastic table and chairs'];

export function blankAvatar(gender: Gender = 'female'): Avatar {
  const now = Date.now();
  return {
    id: uid(), name: '', gender, age: 26,
    ethnicity: O.ETHNICITIES[0].v, skinTone: O.SKIN_TONES[3].v, faceShape: O.FACE_SHAPES[0].v,
    eyeColor: O.EYE_COLORS[0].v, eyeShape: O.EYE_SHAPES[0].v,
    hairColor: O.HAIR_COLORS[1].v, hairLength: gender === 'male' ? 'short' : 'long', hairStyle: gender === 'male' ? O.HAIR_STYLES[7].v : O.HAIR_STYLES[1].v,
    facialHair: '', bodyType: O.BODY_TYPES[1].v, height: O.HEIGHTS[1].v, distinctive: '',
    makeup: gender === 'female' ? O.MAKEUP[1].v : '', wardrobe: O.WARDROBES[0].v, signatureOutfit: '',
    niche: 'lifestyle', personality: [O.PERSONALITIES[0].v], voiceTone: O.VOICE_TONES[0].v,
    accent: O.ACCENTS[0].v, language: O.LANGUAGES[0].v, homeSetting: SETTINGS[0], photoStyle: 'ugc',
    notes: '', favorite: false, createdAt: now, updatedAt: now,
  };
}

/** Avatar idoso aleatório (trend dos velhinhos). */
export function randomElder(gender: Gender, keep?: Partial<Avatar>): Avatar {
  const a = randomAvatar(gender, keep);
  return {
    ...a,
    name: pick(gender === 'male' ? ['Seu Jorge', 'Seu Benedito', 'Vô Antônio', 'Seu Zé'] : ['Dona Cida', 'Vó Zuleide', 'Dona Lurdes', 'Dona Neide']),
    age: rand(68, 92),
    hairColor: pick(['thin snow-white hair', 'salt-and-pepper grey hair']),
    hairLength: gender === 'male' ? pick(['short', 'buzz cut']) : pick(['short', 'chin-length']),
    distinctive: 'deep wrinkles, age spots, sagging skin, thick reading glasses' + (gender === 'male' ? ', bushy white eyebrows' : ''),
    makeup: gender === 'female' ? 'no makeup, natural skin' : '',
    wardrobe: 'cozy homewear',
    signatureOutfit: gender === 'male' ? 'a checked short-sleeve button shirt with suspenders' : 'a floral house dress with a crochet shawl',
    homeSetting: 'a Brazilian grandma living room with a flowered sofa, crochet doilies and porcelain figurines',
    bodyType: 'average build',
    voiceTone: gender === 'male' ? 'raspy, slow elderly voice' : 'warm, slightly shaky elderly voice',
    ...keep,
  };
}

/** Gera um avatar aleatório coerente para o gênero escolhido. */
export function randomAvatar(gender: Gender, keep?: Partial<Avatar>): Avatar {
  const base = blankAvatar(gender);
  const f = gender === 'female';
  const m = gender === 'male';
  const femStyles = O.HAIR_STYLES.filter((h) => !['textured crop fade', 'slicked back'].includes(h.v));
  const maleStyles = O.HAIR_STYLES.filter((h) => ['textured crop fade', 'slicked back', 'curly (3B curls)', 'coily afro-textured (4C)', 'soft wavy', 'dreadlocks'].includes(h.v));
  const a: Avatar = {
    ...base,
    name: pick(f ? F_NAMES : m ? M_NAMES : N_NAMES),
    age: rand(19, 45),
    ethnicity: pick(O.ETHNICITIES).v,
    skinTone: pick(O.SKIN_TONES).v,
    faceShape: pick(O.FACE_SHAPES).v,
    eyeColor: pick([...O.EYE_COLORS, O.EYE_COLORS[0], O.EYE_COLORS[1]]).v,
    eyeShape: pick(O.EYE_SHAPES).v,
    hairColor: pick(O.HAIR_COLORS.filter((h) => !h.v.includes('grey'))).v,
    hairLength: m ? pick(['buzz cut', 'short', 'short', 'chin-length']) : pick(['shoulder-length', 'long', 'long', 'very long', 'chin-length']),
    hairStyle: pick(m ? maleStyles : femStyles).v,
    facialHair: m ? pick(O.FACIAL_HAIR).v : '',
    bodyType: pick(m ? O.BODY_TYPES.filter((b) => !b.v.includes('hourglass')) : O.BODY_TYPES.filter((b) => b.v !== 'muscular build')).v,
    height: pick(O.HEIGHTS).v,
    distinctive: pick(DISTINCTIVE),
    makeup: m ? '' : pick(O.MAKEUP).v,
    wardrobe: pick(O.WARDROBES).v,
    signatureOutfit: pick(m ? OUTFITS_M : OUTFITS_F),
    niche: pick(O.NICHES).v,
    personality: [pick(O.PERSONALITIES).v, pick(O.PERSONALITIES).v].filter((v, i, arr) => arr.indexOf(v) === i),
    voiceTone: m ? pick(O.VOICE_TONES.filter((v) => !v.v.includes('bright'))).v : pick(O.VOICE_TONES.filter((v) => !v.v.includes('deep'))).v,
    accent: pick(O.ACCENTS.slice(0, 6)).v,
    homeSetting: pick(SETTINGS),
  };
  return { ...a, ...keep };
}
