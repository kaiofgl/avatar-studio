// Cada opção: v = valor em inglês (usado no prompt), l = rótulo em português (UI)
export interface Opt {
  v: string;
  l: string;
}
const o = (v: string, l: string): Opt => ({ v, l });

export const GENDERS = [o('female', 'Mulher'), o('male', 'Homem'), o('nonbinary', 'Não-binário')];

export const ETHNICITIES = [
  o('Brazilian mixed-race (pardo)', 'Brasileira parda'),
  o('Brazilian of European descent', 'Brasileira descendente europeia'),
  o('Afro-Brazilian', 'Afro-brasileira'),
  o('Brazilian of Japanese descent', 'Brasileira nipo-descendente'),
  o('Latin American', 'Latino-americana'),
  o('Mediterranean', 'Mediterrânea'),
  o('Northern European', 'Norte-europeia'),
  o('East Asian', 'Leste asiático'),
  o('South Asian', 'Sul asiático'),
  o('Middle Eastern', 'Oriente Médio'),
  o('African', 'Africana'),
  o('Indigenous Brazilian', 'Indígena brasileira'),
  o('Brazilian Northeastern (sertanejo) mixed heritage', 'Nordestina brasileira'),
  o('Brazilian of Italian descent', 'Ítalo-brasileira'),
  o('Brazilian of German descent from the South', 'Teuto-brasileira (Sul)'),
  o('Brazilian of Lebanese / Arab descent', 'Sírio-libanesa brasileira'),
  o('Korean', 'Coreana'),
  o('Filipino', 'Filipina'),
  o('Caribbean', 'Caribenha'),
  o('North African', 'Norte-africana'),
  o('Eastern European / Slavic', 'Leste europeu'),
  o('mixed Black and white heritage', 'Mestiça (negra + branca)'),
];

export const SKIN_TONES = [
  o('very fair porcelain skin', 'Muito clara'),
  o('fair skin with pink undertones', 'Clara rosada'),
  o('light olive skin', 'Oliva clara'),
  o('warm medium tan skin', 'Morena média'),
  o('golden-brown skin', 'Dourada'),
  o('caramel brown skin', 'Caramelo'),
  o('deep brown skin', 'Marrom escura'),
  o('rich dark ebony skin', 'Retinta'),
  o('fair skin with light freckles', 'Clara sardenta'),
  o('sun-kissed tan skin with faint natural tan lines', 'Bronzeada de sol'),
  o('cool-toned medium brown skin', 'Marrom média (fria)'),
  o('olive skin with warm undertones', 'Oliva quente'),
];

export const FACE_SHAPES = [
  o('oval face', 'Oval'), o('round face', 'Redondo'), o('square face with defined jawline', 'Quadrado'),
  o('heart-shaped face', 'Coração'), o('long face', 'Alongado'), o('diamond face with high cheekbones', 'Diamante'),
  o('soft rounded face with full cheeks', 'Bochechudo'), o('triangular face with wide jaw', 'Triangular'),
  o('oblong face with narrow chin', 'Oblongo'),
];

export const EYE_COLORS = [
  o('dark brown eyes', 'Castanho escuro'), o('light brown eyes', 'Castanho claro'), o('hazel eyes', 'Mel / avelã'),
  o('green eyes', 'Verdes'), o('blue eyes', 'Azuis'), o('grey eyes', 'Cinzas'), o('almost black eyes', 'Pretos'),
  o('amber eyes', 'Âmbar'), o('blue-green eyes', 'Azul-esverdeados'), o('dark hazel-green eyes', 'Verde-oliva'),
];

export const EYE_SHAPES = [
  o('almond-shaped eyes', 'Amendoado'), o('round eyes', 'Redondos'), o('hooded eyes', 'Pálpebra caída'),
  o('monolid eyes', 'Monolid'), o('upturned eyes', 'Levantados'), o('deep-set eyes', 'Profundos'),
  o('downturned eyes', 'Caídos'), o('wide-set eyes', 'Afastados'), o('close-set eyes', 'Próximos'),
  o('slightly tired eyes with soft under-eye shadows', 'Olhar cansado (natural)'),
];

export const HAIR_COLORS = [
  o('jet black hair', 'Preto'), o('dark brown hair', 'Castanho escuro'), o('chestnut brown hair', 'Castanho'),
  o('dark brown hair with caramel balayage', 'Castanho com luzes caramelo'), o('honey blonde hair', 'Loiro mel'),
  o('platinum blonde hair', 'Loiro platinado'), o('auburn red hair', 'Ruivo acobreado'), o('copper ginger hair', 'Ruivo'),
  o('salt-and-pepper grey hair', 'Grisalho'), o('thin snow-white hair', 'Branco (idoso)'), o('pastel pink dyed hair', 'Rosa pastel'),
  o('natural black hair with a few grey strands', 'Preto com fios brancos'), o('ash brown hair', 'Castanho acinzentado'),
  o('dirty blonde hair', 'Loiro escuro'), o('golden blonde hair with dark roots', 'Loiro com raiz escura'),
  o('burgundy wine-red hair', 'Marsala / vinho'), o('jet black hair with blue sheen', 'Preto azulado'),
  o('dark brown hair with grown-out blonde highlights', 'Luzes crescidas'), o('silver-grey hair', 'Prateado'),
];

export const HAIR_LENGTHS = [
  o('shaved', 'Raspado'), o('buzz cut', 'Máquina'), o('short', 'Curto'), o('chin-length', 'Na altura do queixo'),
  o('shoulder-length', 'Nos ombros'), o('long', 'Longo'), o('very long', 'Muito longo'),
  o('medium-length', 'Médio'), o('mid-back length', 'Meio das costas'), o('waist-length', 'Até a cintura'),
];

export const HAIR_STYLES = [
  o('straight sleek', 'Liso'), o('soft wavy', 'Ondulado'), o('curly (3B curls)', 'Cacheado'),
  o('coily afro-textured (4C)', 'Crespo'), o('box braids', 'Tranças box braids'), o('messy bun', 'Coque bagunçado'),
  o('high ponytail', 'Rabo de cavalo'), o('textured crop fade', 'Degradê texturizado'), o('slicked back', 'Penteado para trás'),
  o('curtain bangs', 'Franja cortina'), o('dreadlocks', 'Dreads'),
  o('loose beach waves', 'Ondas praianas'), o('blunt bob', 'Chanel reto'), o('pixie cut', 'Pixie'),
  o('half-up half-down', 'Meio preso'), o('low bun', 'Coque baixo'), o('wolf cut', 'Wolf cut'),
  o('mullet', 'Mullet'), o('buzzed with a shaved line design', 'Raspado com risco'), o('side part', 'Repartido de lado'),
  o('messy textured', 'Bagunçado texturizado'), o('cornrows', 'Nagô / cornrows'), o('twist-out natural curls', 'Twist-out'),
  o('frizzy natural', 'Natural com frizz'), o('short with receding hairline', 'Entradas / calvície'),
  o('balding on top with short sides', 'Careca no topo'),
];

export const FACIAL_HAIR = [
  o('', 'Nenhuma'), o('light stubble', 'Barba por fazer'), o('short trimmed beard', 'Barba curta'),
  o('full groomed beard', 'Barba cheia'), o('mustache', 'Bigode'), o('goatee', 'Cavanhaque'),
  o('patchy thin beard', 'Barba rala'), o('long full beard', 'Barba longa'), o('anchor beard', 'Barba âncora'),
  o('mustache with light stubble', 'Bigode + barba por fazer'), o('grey stubble', 'Barba grisalha por fazer'),
];

export const BODY_TYPES = [
  o('slim build', 'Magro(a)'), o('slim athletic build', 'Atlético magro'), o('toned athletic build', 'Atlético definido'),
  o('muscular build', 'Musculoso'), o('average build', 'Médio'), o('curvy hourglass figure', 'Curvilínea'),
  o('plus-size curvy build', 'Plus size'), o('stocky build', 'Robusto'),
  o('slightly chubby build with soft belly', 'Gordinho(a)'), o('broad-shouldered build', 'Ombros largos'),
  o('lean runner build', 'Corredor(a)'), o('pear-shaped figure', 'Corpo pera'), o('dad bod', 'Dad bod'),
  o('pregnant, visible baby bump', 'Grávida'),
];

export const HEIGHTS = [
  o('petite', 'Baixa(o)'), o('average height', 'Altura média'), o('tall', 'Alta(o)'), o('very tall', 'Muito alta(o)'),
];

export const MAKEUP = [
  o('no makeup, natural skin', 'Sem maquiagem'), o('minimal natural makeup', 'Natural / clean'),
  o('soft glam makeup', 'Soft glam'), o('bold glam makeup with winged eyeliner', 'Glam marcante'),
  o('only mascara and lip balm', 'Só rímel e balm'), o('glowy dewy makeup with blush', 'Pele glow / blush'),
  o('slightly smudged day-old makeup', 'Maquiagem do dia anterior'), o('bold red lipstick, clean skin', 'Batom vermelho'),
];

export const WARDROBES = [
  o('casual streetwear', 'Streetwear'), o('minimalist neutral basics', 'Básico minimalista'),
  o('athleisure / gym wear', 'Fitness / athleisure'), o('smart casual', 'Smart casual'),
  o('business formal', 'Social / executivo'), o('boho chic', 'Boho'), o('old money / quiet luxury', 'Old money'),
  o('y2k trendy', 'Y2K'), o('beachwear', 'Praia'), o('cozy homewear', 'Roupa de casa'),
  o('gym-to-street', 'Academia pro dia a dia'), o('modest fashion', 'Moda modesta / evangélica'),
  o('scrubs (healthcare worker)', 'Pijama cirúrgico (saúde)'), o('work uniform (retail / delivery)', 'Uniforme de trabalho'),
  o('grunge / alternative', 'Grunge / alternativo'), o('country / sertanejo', 'Country / sertanejo'),
  o('soccer jersey and shorts', 'Camisa de time'), o('skater', 'Skatista'), o('preppy', 'Preppy / patricinha'),
];

export const PERSONALITIES = [
  o('warm and friendly', 'Simpática'), o('energetic and bubbly', 'Energética'), o('calm and confident', 'Calma e confiante'),
  o('funny and sarcastic', 'Engraçada / sarcástica'), o('authoritative expert', 'Especialista'),
  o('relatable and down-to-earth', 'Gente como a gente'), o('glamorous and aspirational', 'Aspiracional'),
  o('shy and soft-spoken', 'Tímida / suave'),
  o('chaotic and spontaneous', 'Caótica / espontânea'), o('nerdy and curious', 'Nerd / curiosa'),
  o('motherly and caring', 'Maternal / cuidadosa'), o('dramatic gossip storyteller', 'Fofoqueira / dramática'),
  o('motivational coach', 'Motivacional'), o('deadpan, dry humor', 'Humor seco'), o('sweet grandparent energy', 'Vovó / vovô fofo'),
];

export const VOICE_TONES = [
  o('warm, medium-pitched voice', 'Voz quente, média'), o('bright, upbeat voice', 'Voz animada'),
  o('soft, calm voice', 'Voz suave'), o('deep, resonant voice', 'Voz grave'), o('raspy, casual voice', 'Voz rouca'),
  o('fast-talking, enthusiastic voice', 'Fala rápida, empolgada'),
  o('slow, slightly shaky elderly voice', 'Voz idosa'), o('whispery ASMR voice', 'Sussurrada ASMR'),
  o('nasal, playful voice', 'Anasalada / brincalhona'), o('husky low female voice', 'Grave feminina'),
  o('youthful teen-like voice', 'Voz jovem'),
];

export const ACCENTS = [
  o('Brazilian Portuguese accent from São Paulo', 'Paulista'), o('Carioca accent from Rio de Janeiro', 'Carioca'),
  o('Mineiro accent from Minas Gerais', 'Mineiro'), o('Northeastern Brazilian accent', 'Nordestino'),
  o('Southern Brazilian (gaúcho) accent', 'Gaúcho'), o('neutral Brazilian Portuguese', 'Neutro BR'),
  o('Portuguese (Portugal) accent', 'Portugal'), o('neutral American English', 'Inglês americano'),
  o('Latin American Spanish', 'Espanhol latino'),
  o('Baiano accent from Bahia', 'Baiano'), o('Pernambucano accent', 'Pernambucano'), o('Cearense accent', 'Cearense'),
  o('Paraense accent from Belém', 'Paraense'), o('Goiano / interior caipira accent', 'Caipira / goiano'),
  o('Curitibano accent', 'Curitibano'), o('Brasiliense accent', 'Brasiliense'),
];

export const LANGUAGES = [
  o('Brazilian Portuguese', 'Português (BR)'), o('European Portuguese', 'Português (PT)'),
  o('English', 'Inglês'), o('Spanish', 'Espanhol'),
];

export const PHOTO_STYLES = [
  o('ugc', 'UGC / celular (mais realista)'), o('lifestyle', 'Lifestyle'), o('editorial', 'Editorial / revista'),
  o('studio', 'Estúdio'), o('cinematic', 'Cinematográfico'),
  o('selfie', 'Selfie frontal de celular'), o('mirror', 'Selfie no espelho'), o('friend', 'Foto tirada por amigo(a)'),
  o('flash', 'Flash de celular à noite'), o('webcam', 'Webcam / chamada de vídeo'), o('digicam', 'Câmera digital anos 2000'),
];

export const PHOTO_STYLE_TEXT: Record<string, string> = {
  ugc: 'casual photo taken on an iPhone, natural available light, candid amateur framing slightly off-center, mild sensor noise and slight softness, unretouched skin with visible pores, fine peach fuzz, small blemishes and uneven tone, flyaway hairs, no beauty filter, ordinary everyday background with real clutter, authentic social-media look',
  selfie: "front-camera smartphone selfie held at arm's length, slight wide-angle lens distortion, natural window light, unretouched skin with pores and small imperfections, flyaway hairs, everyday slightly messy background, looks like a real person's Instagram story",
  mirror: 'mirror selfie with the phone visible in hand, bathroom or bedroom mirror with small smudges, mixed indoor lighting, realistic skin and fabric wrinkles, ordinary home details, casual relaxed pose',
  friend: 'photo taken by a friend on a phone, candid mid-moment pose, slightly imperfect framing, natural daylight, real location with objects and people in the background, unretouched skin texture, authentic and spontaneous',
  flash: 'direct phone flash at night, harsh flash highlights, dark background falloff, slightly overexposed skin with real texture, night-out vibe, candid',
  webcam: 'laptop webcam frame, soft low-resolution look, cool screen light on the face, home office or bedroom background, slight compression artifacts, realistic video-call still',
  digicam: 'early-2000s compact digital camera look, on-camera flash, slight overexposure, saturated colors, soft focus, nostalgic genuine amateur photo',
  lifestyle: 'lifestyle photography, natural window light, shallow depth of field, 35mm lens, warm true-to-life colors, realistic skin texture',
  editorial: 'high-end editorial magazine photography, 85mm lens, soft key light, refined color grading, sharp focus on the eyes, realistic skin texture',
  studio: 'professional studio photography, seamless neutral backdrop, softbox lighting, 85mm lens, crisp detail, realistic skin texture',
  cinematic: 'cinematic still, anamorphic look, moody motivated lighting, filmic color grade, shallow depth of field, realistic skin texture',
};

export const NICHES = [
  o('lifestyle', 'Lifestyle / rotina'), o('beauty', 'Beleza / skincare'), o('fitness', 'Fitness / saúde'),
  o('finance', 'Finanças / renda extra'), o('tech', 'Tecnologia / apps'), o('food', 'Culinária'),
  o('fashion', 'Moda'), o('motherhood', 'Maternidade'), o('travel', 'Viagem'), o('pets', 'Pets'),
  o('humor', 'Humor'), o('business', 'Empreendedorismo / marketing'), o('home', 'Casa / decoração'),
  o('education', 'Educação / dicas'),
  o('religion', 'Fé / religião'), o('gaming', 'Games'), o('cars', 'Carros / motos'), o('relationships', 'Relacionamentos'),
  o('health', 'Saúde / medicina'), o('law', 'Direito / dicas jurídicas'), o('agro', 'Agro / roça'), o('crafts', 'Artesanato / DIY'),
  o('astrology', 'Signos / espiritualidade'), o('elderly', 'Terceira idade'), o('sales', 'Vendas / achadinhos'),
];

export const ASPECTS = [o('9:16', '9:16 vertical'), o('1:1', '1:1 quadrado'), o('4:5', '4:5 feed'), o('16:9', '16:9 horizontal'), o('3:4', '3:4')];

export const label = (list: Opt[], v: string) => list.find((x) => x.v === v)?.l ?? v;
