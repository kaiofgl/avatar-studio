import { uid, type Avatar } from '../db';
import { blankAvatar } from './avatarFactory';

/** Avatares prontos: personagens comuns e realistas, prontos para usar ou ajustar. */
export interface AvatarPreset {
  id: string;
  tag: string; // categoria exibida
  pitch: string; // descrição curta em PT
  data: Partial<Avatar> & Pick<Avatar, 'name' | 'gender'>;
}

const P = (id: string, tag: string, pitch: string, data: AvatarPreset['data']): AvatarPreset => ({ id, tag, pitch, data });

export const PRESETS: AvatarPreset[] = [
  /* ---------------- Mulheres ---------------- */
  P('ana-rotina', 'Lifestyle', 'Universitária paulista, rotina e "arrume-se comigo".', {
    name: 'Ana Beatriz', gender: 'female', age: 23, ethnicity: 'Brazilian mixed-race (pardo)', skinTone: 'warm medium tan skin',
    faceShape: 'oval face', eyeColor: 'dark brown eyes', eyeShape: 'almond-shaped eyes', hairColor: 'dark brown hair with caramel balayage',
    hairLength: 'long', hairStyle: 'soft wavy', bodyType: 'slim build', height: 'average height', distinctive: 'a small beauty mark under the left eye, light acne marks on the cheeks',
    makeup: 'minimal natural makeup', wardrobe: 'casual streetwear', signatureOutfit: 'an oversized grey university hoodie and black biker shorts',
    niche: 'lifestyle', personality: ['relatable and down-to-earth', 'chaotic and spontaneous'], voiceTone: 'bright, upbeat voice',
    accent: 'Brazilian Portuguese accent from São Paulo', homeSetting: 'a small shared-apartment bedroom with an unmade bed, fairy lights and a cluttered desk', photoStyle: 'selfie',
  }),
  P('carla-mae', 'Maternidade', 'Mãe de dois, 34, dicas reais de casa e filhos.', {
    name: 'Carla Souza', gender: 'female', age: 34, ethnicity: 'Brazilian of European descent', skinTone: 'fair skin with light freckles',
    faceShape: 'round face', eyeColor: 'hazel eyes', eyeShape: 'slightly tired eyes with soft under-eye shadows', hairColor: 'chestnut brown hair',
    hairLength: 'shoulder-length', hairStyle: 'messy bun', bodyType: 'average build', height: 'average height', distinctive: 'faint smile lines, a thin gold wedding ring',
    makeup: 'only mascara and lip balm', wardrobe: 'cozy homewear', signatureOutfit: 'a faded striped t-shirt and comfortable leggings',
    niche: 'motherhood', personality: ['motherly and caring', 'funny and sarcastic'], voiceTone: 'warm, medium-pitched voice',
    accent: 'Mineiro accent from Minas Gerais', homeSetting: 'a lived-in family kitchen with kids drawings on the fridge and toys on the floor', photoStyle: 'ugc',
  }),
  P('jessica-fit', 'Fitness', 'Personal trainer carioca, treino e dieta sem frescura.', {
    name: 'Jéssica Lima', gender: 'female', age: 28, ethnicity: 'Afro-Brazilian', skinTone: 'caramel brown skin',
    faceShape: 'heart-shaped face', eyeColor: 'dark brown eyes', eyeShape: 'almond-shaped eyes', hairColor: 'jet black hair',
    hairLength: 'long', hairStyle: 'box braids', bodyType: 'toned athletic build', height: 'average height', distinctive: 'small gold hoop earrings, light sweat sheen on the skin',
    makeup: 'no makeup, natural skin', wardrobe: 'athleisure / gym wear', signatureOutfit: 'a black sports bra and olive-green high-waisted leggings',
    niche: 'fitness', personality: ['energetic and bubbly', 'motivational coach'], voiceTone: 'fast-talking, enthusiastic voice',
    accent: 'Carioca accent from Rio de Janeiro', homeSetting: 'a busy neighborhood gym with worn equipment and mirrors', photoStyle: 'mirror',
  }),
  P('renata-fin', 'Finanças', 'Contadora, 39, explica dinheiro de forma simples.', {
    name: 'Renata Alves', gender: 'female', age: 39, ethnicity: 'Brazilian of Italian descent', skinTone: 'light olive skin',
    faceShape: 'square face with defined jawline', eyeColor: 'light brown eyes', eyeShape: 'hooded eyes', hairColor: 'dark brown hair',
    hairLength: 'shoulder-length', hairStyle: 'straight sleek', bodyType: 'average build', height: 'tall', distinctive: 'thin rectangular glasses, faint forehead lines',
    makeup: 'minimal natural makeup', wardrobe: 'smart casual', signatureOutfit: 'a navy blazer over a plain white t-shirt',
    niche: 'finance', personality: ['authoritative expert', 'calm and confident'], voiceTone: 'soft, calm voice',
    accent: 'Southern Brazilian (gaúcho) accent', homeSetting: 'a home office with a bookshelf, a laptop and a coffee mug', photoStyle: 'webcam',
  }),
  P('bia-beauty', 'Beleza', 'Maquiadora nordestina, skincare acessível.', {
    name: 'Bia Nascimento', gender: 'female', age: 26, ethnicity: 'Brazilian Northeastern (sertanejo) mixed heritage', skinTone: 'golden-brown skin',
    faceShape: 'diamond face with high cheekbones', eyeColor: 'dark brown eyes', eyeShape: 'upturned eyes', hairColor: 'jet black hair',
    hairLength: 'mid-back length', hairStyle: 'curly (3B curls)', bodyType: 'curvy hourglass figure', height: 'petite', distinctive: 'thick defined eyebrows, a tiny nose stud',
    makeup: 'glowy dewy makeup with blush', wardrobe: 'y2k trendy', signatureOutfit: 'a baby-pink ribbed crop top',
    niche: 'beauty', personality: ['warm and friendly', 'dramatic gossip storyteller'], voiceTone: 'bright, upbeat voice',
    accent: 'Northeastern Brazilian accent', homeSetting: 'a bedroom vanity with a ring light, makeup scattered on the desk', photoStyle: 'selfie',
  }),
  P('yumi-tech', 'Tecnologia', 'Dev nipo-brasileira, apps e IA no dia a dia.', {
    name: 'Yumi Tanaka', gender: 'female', age: 29, ethnicity: 'Brazilian of Japanese descent', skinTone: 'fair skin with pink undertones',
    faceShape: 'oval face', eyeColor: 'almost black eyes', eyeShape: 'monolid eyes', hairColor: 'jet black hair',
    hairLength: 'chin-length', hairStyle: 'blunt bob', bodyType: 'slim build', height: 'petite', distinctive: 'round tortoiseshell glasses',
    makeup: 'minimal natural makeup', wardrobe: 'minimalist neutral basics', signatureOutfit: 'a black crew-neck t-shirt and wired earbuds',
    niche: 'tech', personality: ['nerdy and curious', 'deadpan, dry humor'], voiceTone: 'soft, calm voice',
    accent: 'neutral Brazilian Portuguese', homeSetting: 'a desk setup with two monitors, a mechanical keyboard and a plant', photoStyle: 'ugc',
  }),
  P('dani-achadinhos', 'Vendas', 'Achadinhos da Shopee, reviews sinceros.', {
    name: 'Dani Ferreira', gender: 'female', age: 31, ethnicity: 'Brazilian mixed-race (pardo)', skinTone: 'warm medium tan skin',
    faceShape: 'soft rounded face with full cheeks', eyeColor: 'light brown eyes', eyeShape: 'round eyes', hairColor: 'dark brown hair with grown-out blonde highlights',
    hairLength: 'long', hairStyle: 'straight sleek', bodyType: 'plus-size curvy build', height: 'average height', distinctive: 'long acrylic nails, dimples when smiling',
    makeup: 'soft glam makeup', wardrobe: 'casual streetwear', signatureOutfit: 'a white oversized t-shirt',
    niche: 'sales', personality: ['energetic and bubbly', 'relatable and down-to-earth'], voiceTone: 'fast-talking, enthusiastic voice',
    accent: 'Brazilian Portuguese accent from São Paulo', homeSetting: 'a living room sofa surrounded by opened delivery packages', photoStyle: 'ugc',
  }),
  P('lu-fe', 'Fé', 'Jovem evangélica, mensagens de fé e rotina.', {
    name: 'Luana Batista', gender: 'female', age: 24, ethnicity: 'Afro-Brazilian', skinTone: 'deep brown skin',
    faceShape: 'oval face', eyeColor: 'dark brown eyes', eyeShape: 'almond-shaped eyes', hairColor: 'jet black hair',
    hairLength: 'shoulder-length', hairStyle: 'twist-out natural curls', bodyType: 'slim build', height: 'tall', distinctive: 'a small cross necklace',
    makeup: 'minimal natural makeup', wardrobe: 'modest fashion', signatureOutfit: 'a long floral midi dress',
    niche: 'religion', personality: ['warm and friendly', 'shy and soft-spoken'], voiceTone: 'soft, calm voice',
    accent: 'Baiano accent from Bahia', homeSetting: 'a simple bedroom with a Bible on the nightstand and morning sunlight', photoStyle: 'friend',
  }),
  P('marina-viagem', 'Viagem', 'Mochileira, viagens baratas pelo Brasil.', {
    name: 'Marina Kowalski', gender: 'female', age: 27, ethnicity: 'Brazilian of German descent from the South', skinTone: 'sun-kissed tan skin with faint natural tan lines',
    faceShape: 'long face', eyeColor: 'blue-green eyes', eyeShape: 'almond-shaped eyes', hairColor: 'dirty blonde hair',
    hairLength: 'long', hairStyle: 'loose beach waves', bodyType: 'lean runner build', height: 'tall', distinctive: 'light freckles across the nose, a small tattoo on the wrist',
    makeup: 'no makeup, natural skin', wardrobe: 'beachwear', signatureOutfit: 'a white linen shirt over a bikini top and a straw hat',
    niche: 'travel', personality: ['chaotic and spontaneous', 'warm and friendly'], voiceTone: 'raspy, casual voice',
    accent: 'Curitibano accent', homeSetting: 'a hostel room with a backpack on the bunk bed', photoStyle: 'friend',
  }),
  P('nanda-signos', 'Signos', 'Astróloga ruiva, signos e fofoca do zodíaco.', {
    name: 'Fernanda Rios', gender: 'female', age: 33, ethnicity: 'Brazilian of European descent', skinTone: 'very fair porcelain skin',
    faceShape: 'heart-shaped face', eyeColor: 'green eyes', eyeShape: 'downturned eyes', hairColor: 'copper ginger hair',
    hairLength: 'long', hairStyle: 'curtain bangs', bodyType: 'average build', height: 'average height', distinctive: 'many freckles, layered silver rings',
    makeup: 'bold red lipstick, clean skin', wardrobe: 'boho chic', signatureOutfit: 'a crochet vest and a moon pendant necklace',
    niche: 'astrology', personality: ['dramatic gossip storyteller', 'funny and sarcastic'], voiceTone: 'husky low female voice',
    accent: 'Carioca accent from Rio de Janeiro', homeSetting: 'a cozy room with crystals, candles and tarot cards on a table', photoStyle: 'ugc',
  }),
  P('enf-patricia', 'Saúde', 'Enfermeira de plantão, dicas de saúde.', {
    name: 'Patrícia Moura', gender: 'female', age: 36, ethnicity: 'Brazilian mixed-race (pardo)', skinTone: 'caramel brown skin',
    faceShape: 'round face', eyeColor: 'dark brown eyes', eyeShape: 'slightly tired eyes with soft under-eye shadows', hairColor: 'dark brown hair',
    hairLength: 'long', hairStyle: 'high ponytail', bodyType: 'average build', height: 'average height', distinctive: 'faint marks on the nose bridge from a face mask',
    makeup: 'no makeup, natural skin', wardrobe: 'scrubs (healthcare worker)', signatureOutfit: 'navy-blue hospital scrubs with a stethoscope around the neck',
    niche: 'health', personality: ['authoritative expert', 'relatable and down-to-earth'], voiceTone: 'warm, medium-pitched voice',
    accent: 'Pernambucano accent', homeSetting: 'a hospital break room with lockers and a vending machine', photoStyle: 'ugc',
  }),

  /* ---------------- Homens ---------------- */
  P('lucas-gym', 'Fitness', 'Rato de academia, treino e suplementos.', {
    name: 'Lucas Prado', gender: 'male', age: 25, ethnicity: 'Brazilian mixed-race (pardo)', skinTone: 'warm medium tan skin',
    faceShape: 'square face with defined jawline', eyeColor: 'dark brown eyes', eyeShape: 'deep-set eyes', hairColor: 'jet black hair',
    hairLength: 'short', hairStyle: 'textured crop fade', facialHair: 'light stubble', bodyType: 'muscular build', height: 'tall', distinctive: 'a small scar on the left eyebrow',
    wardrobe: 'athleisure / gym wear', signatureOutfit: 'a black stringer tank top and grey joggers',
    niche: 'fitness', personality: ['energetic and bubbly', 'motivational coach'], voiceTone: 'deep, resonant voice',
    accent: 'Brazilian Portuguese accent from São Paulo', homeSetting: 'a crowded gym with chalk dust and dumbbell racks', photoStyle: 'mirror',
  }),
  P('rafa-renda', 'Renda extra', 'Empreendedor de 30, renda extra e marketing.', {
    name: 'Rafael Mendes', gender: 'male', age: 30, ethnicity: 'Brazilian of European descent', skinTone: 'light olive skin',
    faceShape: 'oval face', eyeColor: 'hazel eyes', eyeShape: 'almond-shaped eyes', hairColor: 'dark brown hair',
    hairLength: 'short', hairStyle: 'side part', facialHair: 'short trimmed beard', bodyType: 'slim athletic build', height: 'average height', distinctive: 'a simple black smartwatch',
    wardrobe: 'smart casual', signatureOutfit: 'a navy overshirt over a white tee',
    niche: 'business', personality: ['calm and confident', 'authoritative expert'], voiceTone: 'warm, medium-pitched voice',
    accent: 'neutral Brazilian Portuguese', homeSetting: 'a small apartment desk by the window with a laptop', photoStyle: 'ugc',
  }),
  P('thiago-games', 'Games', 'Gamer zoeiro, reações e setups.', {
    name: 'Thiago Rocha', gender: 'male', age: 22, ethnicity: 'Afro-Brazilian', skinTone: 'deep brown skin',
    faceShape: 'round face', eyeColor: 'dark brown eyes', eyeShape: 'round eyes', hairColor: 'jet black hair',
    hairLength: 'short', hairStyle: 'coily afro-textured (4C)', facialHair: 'patchy thin beard', bodyType: 'slightly chubby build with soft belly', height: 'average height', distinctive: 'over-ear gaming headset around the neck',
    wardrobe: 'casual streetwear', signatureOutfit: 'a black anime graphic t-shirt',
    niche: 'gaming', personality: ['funny and sarcastic', 'chaotic and spontaneous'], voiceTone: 'fast-talking, enthusiastic voice',
    accent: 'Carioca accent from Rio de Janeiro', homeSetting: 'a dark bedroom lit by RGB LED strips and a gaming monitor', photoStyle: 'webcam',
  }),
  P('pedro-agro', 'Agro', 'Rapaz do interior, vida na roça e agro.', {
    name: 'Pedro Henrique', gender: 'male', age: 27, ethnicity: 'Brazilian of Italian descent', skinTone: 'sun-kissed tan skin with faint natural tan lines',
    faceShape: 'long face', eyeColor: 'light brown eyes', eyeShape: 'hooded eyes', hairColor: 'chestnut brown hair',
    hairLength: 'short', hairStyle: 'messy textured', facialHair: 'mustache with light stubble', bodyType: 'broad-shouldered build', height: 'tall', distinctive: 'sunburned nose and neck, rough hands',
    wardrobe: 'country / sertanejo', signatureOutfit: 'a plaid flannel shirt, jeans and a worn cowboy hat',
    niche: 'agro', personality: ['relatable and down-to-earth', 'funny and sarcastic'], voiceTone: 'raspy, casual voice',
    accent: 'Goiano / interior caipira accent', homeSetting: 'a farm with a wooden fence, dirt road and cattle in the background', photoStyle: 'friend',
  }),
  P('caio-cozinha', 'Culinária', 'Cozinheiro de casa, receitas baratas.', {
    name: 'Caio Duarte', gender: 'male', age: 35, ethnicity: 'Brazilian of Lebanese / Arab descent', skinTone: 'olive skin with warm undertones',
    faceShape: 'oval face', eyeColor: 'dark brown eyes', eyeShape: 'almond-shaped eyes', hairColor: 'natural black hair with a few grey strands',
    hairLength: 'short', hairStyle: 'short with receding hairline', facialHair: 'full groomed beard', bodyType: 'dad bod', height: 'average height', distinctive: 'thick dark eyebrows, a kitchen towel over the shoulder',
    wardrobe: 'cozy homewear', signatureOutfit: 'a plain charcoal t-shirt and a stained black apron',
    niche: 'food', personality: ['warm and friendly', 'funny and sarcastic'], voiceTone: 'deep, resonant voice',
    accent: 'Brazilian Portuguese accent from São Paulo', homeSetting: 'a small home kitchen with tiled walls, pans on the stove and spices on a shelf', photoStyle: 'ugc',
  }),
  P('bruno-carros', 'Carros', 'Mecânico, dicas de carro e moto.', {
    name: 'Bruno Sales', gender: 'male', age: 41, ethnicity: 'Brazilian mixed-race (pardo)', skinTone: 'golden-brown skin',
    faceShape: 'square face with defined jawline', eyeColor: 'dark brown eyes', eyeShape: 'deep-set eyes', hairColor: 'salt-and-pepper grey hair',
    hairLength: 'buzz cut', hairStyle: 'messy textured', facialHair: 'grey stubble', bodyType: 'stocky build', height: 'average height', distinctive: 'grease stains on the hands and forearms',
    wardrobe: 'work uniform (retail / delivery)', signatureOutfit: 'a dark-blue mechanic work shirt with name patch',
    niche: 'cars', personality: ['authoritative expert', 'deadpan, dry humor'], voiceTone: 'raspy, casual voice',
    accent: 'Northeastern Brazilian accent', homeSetting: 'a small auto repair shop with tools on the wall and a car with the hood open', photoStyle: 'ugc',
  }),
  P('dr-andre', 'Direito', 'Advogado, direitos do consumidor em 1 minuto.', {
    name: 'André Martins', gender: 'male', age: 44, ethnicity: 'Afro-Brazilian', skinTone: 'rich dark ebony skin',
    faceShape: 'oval face', eyeColor: 'almost black eyes', eyeShape: 'almond-shaped eyes', hairColor: 'jet black hair',
    hairLength: 'shaved', hairStyle: 'messy textured', facialHair: 'short trimmed beard', bodyType: 'average build', height: 'tall', distinctive: 'thin metal-frame glasses',
    wardrobe: 'business formal', signatureOutfit: 'a light-blue dress shirt with a dark tie, no jacket',
    niche: 'law', personality: ['authoritative expert', 'calm and confident'], voiceTone: 'deep, resonant voice',
    accent: 'Brasiliense accent', homeSetting: 'a law office with legal books and a framed diploma', photoStyle: 'ugc',
  }),
  P('kenji-tech', 'Tecnologia', 'Reviews de celular e gadgets.', {
    name: 'Kenji Oliveira', gender: 'male', age: 26, ethnicity: 'Brazilian of Japanese descent', skinTone: 'light olive skin',
    faceShape: 'oval face', eyeColor: 'dark brown eyes', eyeShape: 'monolid eyes', hairColor: 'jet black hair',
    hairLength: 'medium-length', hairStyle: 'wolf cut', bodyType: 'slim build', height: 'average height', distinctive: '',
    wardrobe: 'minimalist neutral basics', signatureOutfit: 'a beige oversized t-shirt',
    niche: 'tech', personality: ['nerdy and curious', 'calm and confident'], voiceTone: 'warm, medium-pitched voice',
    accent: 'Brazilian Portuguese accent from São Paulo', homeSetting: 'a white desk with phone boxes, a mic arm and soft lamp light', photoStyle: 'ugc',
  }),

  /* ---------------- Idosos (trend dos velhinhos) ---------------- */
  P('dona-cida', 'Idosos', 'Vovó de 82, conselhos e bronca carinhosa.', {
    name: 'Dona Cida', gender: 'female', age: 82, ethnicity: 'Brazilian mixed-race (pardo)', skinTone: 'warm medium tan skin',
    faceShape: 'round face', eyeColor: 'dark brown eyes', eyeShape: 'hooded eyes', hairColor: 'thin snow-white hair',
    hairLength: 'short', hairStyle: 'soft wavy', bodyType: 'plus-size curvy build', height: 'petite', distinctive: 'deep wrinkles, age spots, thick reading glasses on a beaded chain',
    makeup: 'no makeup, natural skin', wardrobe: 'cozy homewear', signatureOutfit: 'a floral house dress with a crochet shawl',
    niche: 'elderly', personality: ['sweet grandparent energy', 'funny and sarcastic'], voiceTone: 'slow, slightly shaky elderly voice',
    accent: 'Mineiro accent from Minas Gerais', homeSetting: 'a Brazilian grandma living room with a flowered sofa, crochet doilies and porcelain figurines', photoStyle: 'ugc',
  }),
  P('seu-jorge', 'Idosos', 'Vovô de 78, histórias de antigamente.', {
    name: 'Seu Jorge', gender: 'male', age: 78, ethnicity: 'Brazilian of Italian descent', skinTone: 'fair skin with pink undertones',
    faceShape: 'long face', eyeColor: 'blue eyes', eyeShape: 'hooded eyes', hairColor: 'thin snow-white hair',
    hairLength: 'short', hairStyle: 'balding on top with short sides', facialHair: 'mustache', bodyType: 'slim build', height: 'average height', distinctive: 'deep wrinkles, age spots, bushy white eyebrows, big ears',
    wardrobe: 'cozy homewear', signatureOutfit: 'a checked short-sleeve button shirt with suspenders',
    niche: 'elderly', personality: ['sweet grandparent energy', 'dramatic gossip storyteller'], voiceTone: 'slow, slightly shaky elderly voice',
    accent: 'Goiano / interior caipira accent', homeSetting: 'a porch of an old countryside house with a rocking chair', photoStyle: 'ugc',
  }),
  P('vo-zuleide', 'Idosos', 'Vó de 88 que reage a tecnologia.', {
    name: 'Vó Zuleide', gender: 'female', age: 88, ethnicity: 'Afro-Brazilian', skinTone: 'deep brown skin',
    faceShape: 'oval face', eyeColor: 'dark brown eyes', eyeShape: 'downturned eyes', hairColor: 'silver-grey hair',
    hairLength: 'short', hairStyle: 'coily afro-textured (4C)', bodyType: 'slim build', height: 'petite', distinctive: 'deep wrinkles, a colorful headscarf, a missing side tooth',
    makeup: 'no makeup, natural skin', wardrobe: 'cozy homewear', signatureOutfit: 'a loose printed cotton dress',
    niche: 'elderly', personality: ['sweet grandparent energy', 'deadpan, dry humor'], voiceTone: 'slow, slightly shaky elderly voice',
    accent: 'Baiano accent from Bahia', homeSetting: 'a simple kitchen with a gas stove, a coffee thermos and a plastic tablecloth', photoStyle: 'ugc',
  }),
  P('seu-benedito', 'Idosos', 'Vovô nordestino, frases e sabedoria.', {
    name: 'Seu Benedito', gender: 'male', age: 84, ethnicity: 'Brazilian Northeastern (sertanejo) mixed heritage', skinTone: 'golden-brown skin',
    faceShape: 'square face with defined jawline', eyeColor: 'dark brown eyes', eyeShape: 'deep-set eyes', hairColor: 'thin snow-white hair',
    hairLength: 'buzz cut', hairStyle: 'messy textured', facialHair: 'grey stubble', bodyType: 'slim build', height: 'petite', distinctive: 'deeply sun-weathered skin, a leather sertanejo hat',
    wardrobe: 'country / sertanejo', signatureOutfit: 'a faded short-sleeve button shirt and a leather hat',
    niche: 'elderly', personality: ['sweet grandparent energy', 'calm and confident'], voiceTone: 'slow, slightly shaky elderly voice',
    accent: 'Northeastern Brazilian accent', homeSetting: 'a simple house front in the sertão with a clay wall and a wooden bench', photoStyle: 'friend',
  }),

  /* ---------------- Personagens (trend das frutas / objetos) ---------------- */
  P('moranguete', 'Personagem', 'Morango falante da "novela das frutas".', {
    name: 'Moranguete', gender: 'female', age: 25, kind: 'character',
    characterDesc: 'an anthropomorphic ripe red strawberry character with tiny yellow seeds, a green leafy crown like hair, long eyelashes and glossy pink lips',
    renderStyle: 'high-quality Pixar-style 3D animation render',
    signatureOutfit: 'a tiny pearl necklace', niche: 'humor', personality: ['dramatic gossip storyteller'], voiceTone: 'bright, upbeat voice',
    accent: 'Carioca accent from Rio de Janeiro', homeSetting: 'a fruit-bowl kitchen counter set like a telenovela scene', photoStyle: 'cinematic',
  }),
  P('bananildo', 'Personagem', 'Banana galã, par da Uvanete.', {
    name: 'Bananildo', gender: 'male', age: 30, kind: 'character',
    characterDesc: 'an anthropomorphic tall yellow banana character with a few brown spots, thick eyebrows, a confident smirk and slicked hair drawn on top',
    renderStyle: 'high-quality Pixar-style 3D animation render',
    signatureOutfit: 'a small gold chain', niche: 'humor', personality: ['glamorous and aspirational'], voiceTone: 'deep, resonant voice',
    accent: 'Northeastern Brazilian accent', homeSetting: 'a fruit-bowl kitchen counter set like a telenovela scene', photoStyle: 'cinematic',
  }),
  P('uvanete', 'Personagem', 'Cacho de uva ciumenta da novela.', {
    name: 'Uvanete', gender: 'female', age: 27, kind: 'character',
    characterDesc: 'an anthropomorphic bunch of purple grapes character with the face on the largest grape, long curled eyelashes, expressive eyebrows and a small green stem bow',
    renderStyle: 'high-quality Pixar-style 3D animation render',
    signatureOutfit: 'small hoop earrings', niche: 'humor', personality: ['dramatic gossip storyteller', 'chaotic and spontaneous'], voiceTone: 'nasal, playful voice',
    accent: 'Brazilian Portuguese accent from São Paulo', homeSetting: 'a fruit-bowl kitchen counter set like a telenovela scene', photoStyle: 'cinematic',
  }),
];

export const PRESET_TAGS = [...new Set(PRESETS.map((p) => p.tag))];

export function presetToAvatar(p: AvatarPreset): Avatar {
  const now = Date.now();
  return { ...blankAvatar(p.data.gender), ...p.data, id: uid(), favorite: false, createdAt: now, updatedAt: now };
}
