/**
 * Biblioteca de trends virais de vídeo com IA (garimpada em nov/2026).
 * Cada pack traz: o que é, por que viraliza, estrutura de episódio, elenco pronto,
 * cenários, falas de exemplo e um construtor de prompts Nano Banana + VEO.
 */

export type RenderMode = 'character3d' | 'realistic' | 'asmr';

export interface CastMember {
  name: string;
  desc: string;        // visual em inglês (vai no prompt)
  voice: string;       // voz em inglês
  personality: string; // PT, para a UI e para a IA de roteiro
}

export interface Scenario {
  label: string;
  setting: string;   // EN
  situation: string; // EN
}

export interface TrendPack {
  id: string;
  name: string;
  emoji: string;
  category: 'Personagens 3D' | 'Pessoas realistas' | 'Satisfatório' | 'Humor & formatos';
  mode: RenderMode;
  summary: string;
  whyViral: string[];
  structure: string[];
  tips: string[];
  cast: CastMember[];
  scenarios: Scenario[];
  lines: string[]; // falas de exemplo (PT-BR); use {A} e {B} para nomes
  camera: string;
  hashtags: string[];
  sources: { title: string; url: string }[];
}

const SRC = {
  cnnFrutas: { title: 'CNN Brasil — Moranguete e Abacatudo: a novela das frutas', url: 'https://www.cnnbrasil.com.br/pop/moranguete-e-abacatudo-entenda-fenomeno-da-novela-das-frutas/' },
  emFrutas: { title: 'Estado de Minas — Frutas geradas por IA vivem novelas no TikTok', url: 'https://www.em.com.br/tecnologia/2026/03/7383599-frutas-geradas-por-ia-vivem-novelas-de-traicao-e-drama-no-tiktok.html' },
  perfectFrutas: { title: 'Perfect Corp — Trend do vídeo de fruta com IA', url: 'https://www.perfectcorp.com/pt/consumer/blog/generative-AI/ai-fruit-story-trend' },
  tiktokTutorial: { title: 'TikTok — tutorial frutas/objetos falantes (Nano Banana + Veo 3.1)', url: 'https://www.tiktok.com/@luizflb/video/7629872305614638344' },
  tiktokProdutos: { title: 'TikTok — Trend de produtos falando com IA', url: 'https://www.tiktok.com/discover/trend-de-produtos-falando-ia' },
  godOfPrompt: { title: 'God of Prompt — Veo 3 prompts que geraram milhões de views', url: 'https://godofprompt.ai/blog/best-veo-3-prompts-that-generated-millions/' },
  buildFast: { title: 'Build Fast with AI — 100 melhores prompts Veo 3 (2026)', url: 'https://blog.buildfastwithai.com/100-best-veo-3-prompts-2026-copy-paste' },
  versely: { title: 'Versely — 30 trends de vídeo com IA em 2026', url: 'https://www.versely.studio/blog/30-ai-video-trends-to-watch-2026' },
};

const FRUIT_STYLE = 'high-quality Pixar-style 3D animation render, glossy realistic fruit skin texture with tiny water droplets, big expressive cartoon eyes, articulated mouth, small arms and legs';

export const TREND_PACKS: TrendPack[] = [
  {
    id: 'novela-frutas',
    name: 'Novela das Frutas',
    emoji: '🍓',
    category: 'Personagens 3D',
    mode: 'character3d',
    summary: 'Frutas antropomórficas em 3D (Moranguete, Abacatudo, Bananildo, Uvanete…) vivendo dramas de novela: traição, barraco, casamento, escola, reality show. Explodiu no Brasil em 2026 com contas só disso.',
    whyViral: [
      'Premissa absurda (fruta com drama humano) entendida em 1 segundo',
      'Formato seriado: "Parte 1, 2, 3…" faz o público voltar e seguir',
      'Nomes-personagem viram meme (sufixos -ete, -udo, -ildo)',
      'Ganchos de traição/revelação no fim de cada episódio',
    ],
    structure: [
      'Gancho (0–2s): frase-bomba ou flagra ("Você me traiu com o Abacatudo?!")',
      'Conflito (2–6s): troca rápida de falas entre 2 personagens',
      'Virada (6–8s): revelação, tapa, choro ou entrada de um 3º personagem',
      'Fim em suspense + "Parte X" na legenda — nunca resolver tudo',
    ],
    tips: [
      'Gere cada personagem no Nano Banana primeiro (fundo neutro) e use como referência em todas as cenas',
      'Máx. 2 personagens falando por clipe de 8s, falas curtas',
      'Frutas brasileiras (manga, açaí, maracujá, caju) engajam mais no BR',
      'Use áudio dramático em alta no TikTok por cima, se quiser',
      'Evite temas sensíveis tratados de forma pesada (foi a principal crítica da imprensa)',
    ],
    cast: [
      { name: 'Moranguete', desc: 'a glossy red strawberry girl with long eyelashes, a pink bow on her green leafy top, tiny pink heart earrings', voice: 'high-pitched, dramatic young female voice', personality: 'mocinha sofredora, ciumenta' },
      { name: 'Abacatudo', desc: 'a muscular avocado guy with a dark green bumpy skin, a big brown seed belly visible, a thin gold chain and a tank top', voice: 'deep, confident male voice with gym-bro attitude', personality: 'bombado, galã, metido' },
      { name: 'Bananildo', desc: 'a tall yellow banana guy with brown freckles, black aviator sunglasses and an open floral shirt', voice: 'smooth, flirty male voice', personality: 'cafajeste, conquistador' },
      { name: 'Uvanete', desc: 'a purple grape-bunch girl made of shiny round grapes with a curly vine hair, big glamorous eyelashes and red lipstick', voice: 'sassy, sharp female voice', personality: 'vilã fofoqueira, invejosa' },
      { name: 'Abacaxildo', desc: 'a pineapple guy with spiky green crown hair, nervous sweaty face and a tiny bow tie', voice: 'nervous, cracking male voice', personality: 'ansioso, apaixonado, ex-namorado' },
      { name: 'Limãozete', desc: 'a small green lemon girl with a grumpy frown, crossed arms and round glasses', voice: 'sour, sarcastic female voice', personality: 'amiga mal-humorada e sincera' },
      { name: 'Mangueira', desc: 'a ripe orange-red mango lady with a turban-like leaf and gold hoop earrings', voice: 'warm, dramatic mature female voice', personality: 'mãe/sogra dramática' },
      { name: 'Açaíra', desc: 'a deep purple açaí berry girl in a dark hoodie with mysterious half-closed eyes', voice: 'low, mysterious female voice', personality: 'misteriosa, sabe todos os segredos' },
    ],
    scenarios: [
      { label: 'Flagra na geladeira', setting: 'inside a brightly lit refrigerator shelf turned into a tiny living room, with yogurt cups and milk cartons as furniture', situation: 'one character catches the other with someone else' },
      { label: 'Academia', setting: 'a miniature gym on a kitchen counter with tiny dumbbells made of grapes and a cutting board floor', situation: 'confrontation in the middle of a workout' },
      { label: 'Escola (fruteira)', setting: 'a miniature classroom inside a fruit bowl, a chalkboard made from a cutting board', situation: 'a public humiliation or a secret revealed in front of the class' },
      { label: 'Casamento', setting: 'a tiny wedding altar decorated with flowers and whipped cream on a dining table', situation: 'someone interrupts the wedding with a shocking revelation' },
      { label: 'Feira livre', setting: 'a busy Brazilian street-market fruit stand at morning, wooden crates and price signs', situation: 'two rivals meet face to face at the stand' },
      { label: 'Hospital', setting: 'a miniature hospital room made from a lunchbox, a cotton-ball bed', situation: 'a dramatic deathbed or amnesia confession' },
      { label: 'Reality show', setting: 'a tropical villa set on a fruit platter with tiny pool and neon "Love Island"-style lights', situation: 'elimination ceremony with tension' },
    ],
    lines: [
      '{A}: Você me traiu com a Uvanete?! | {B}: Não é nada disso que você tá pensando!',
      '{A}: Eu vi tudo, {B}! Na geladeira, na frente de todo mundo! | {B}: Me deixa explicar!',
      '{A}: Esse casamento não pode acontecer! | {B}: Por quê?! | {A}: Porque ele é o pai do meu caroço!',
      '{A}: Você nunca vai ser fruta suficiente pra ele. | {B}: Pelo menos eu não tô passada!',
    ],
    camera: 'cinematic close-ups alternating between characters, dramatic slow push-in on the final line, soap-opera style',
    hashtags: ['novela', 'noveladasfrutas', 'frutas', 'ia', 'drama'],
    sources: [SRC.cnnFrutas, SRC.emFrutas, SRC.perfectFrutas, SRC.tiktokTutorial],
  },
  {
    id: 'velhinhos',
    name: 'Velhinhos Virais',
    emoji: '👵',
    category: 'Pessoas realistas',
    mode: 'realistic',
    summary: 'Idosos realistas fazendo coisas inesperadas: vovó usando gíria da Gen Z, vovô reagindo a trend, casal de idosos com podcast, vovó influencer de skincare, conselhos ácidos de avó.',
    whyViral: [
      'Contraste: idade x comportamento jovem gera humor imediato',
      'Afeto: todo mundo lembra da própria avó → comentários e marcações',
      'Frases de "sabedoria ácida" viram áudio reutilizado',
    ],
    structure: [
      'Gancho: idoso olha pra câmera e solta frase inesperada',
      'Desenvolvimento: 1–2 frases com gíria atual ou conselho sincero',
      'Final: reação (risada, piscadinha, "tá bom, meu filho?")',
    ],
    tips: [
      'Detalhe a textura: rugas profundas, manchas de idade, cabelo branco ralo, dentadura aparente',
      'Cenários de casa de vó (crochê, sofá florido, santinhos, filtro de barro) aumentam o reconhecimento',
      'Sotaque regional (mineiro, nordestino) aumenta o carisma',
      'Crie um elenco fixo (Dona Cida, Seu Jorge…) para virar série',
    ],
    cast: [
      { name: 'Dona Cida', desc: 'an 82-year-old Brazilian grandmother with deep wrinkles, age spots, short curly white hair, thick round glasses, a floral house dress and a crochet shawl', voice: 'warm, slightly shaky elderly female voice with a Mineiro accent', personality: 'vó fofa e sem filtro' },
      { name: 'Seu Jorge', desc: 'a 79-year-old Brazilian grandpa with a bald head, white bushy eyebrows, a white mustache, a checked short-sleeve shirt and suspenders', voice: 'raspy, slow elderly male voice', personality: 'vô ranzinza e engraçado' },
      { name: 'Vó Zuleide', desc: 'an 88-year-old Afro-Brazilian grandmother with silver braids wrapped in a colorful headscarf, gold earrings and a big warm smile', voice: 'strong, cheerful elderly female voice with a Northeastern accent', personality: 'vó influencer animada' },
      { name: 'Dona Lurdes', desc: 'a 75-year-old grandmother with dyed purple short hair, cat-eye glasses, bright lipstick and a tracksuit', voice: 'fast-talking, gossipy elderly female voice', personality: 'fofoqueira do prédio' },
    ],
    scenarios: [
      { label: 'Sofá da vó', setting: 'a Brazilian grandma living room with a flowered sofa, crochet doilies, porcelain figurines and a wall clock', situation: 'talks directly to the phone camera' },
      { label: 'Cozinha com café', setting: 'a simple grandma kitchen with a clay water filter, a coffee strainer and a flowered tablecloth', situation: 'pours coffee while giving advice' },
      { label: 'Podcast de idosos', setting: 'a small podcast studio with two microphones on boom arms and neon sign', situation: 'two elderly hosts discuss a modern topic' },
      { label: 'Academia', setting: 'a modern gym', situation: 'lifts a dumbbell confidently and talks to camera' },
      { label: 'Portão de casa', setting: 'the front gate of a simple Brazilian house with plants in pots', situation: 'gossips about the neighbors' },
    ],
    lines: [
      '{A}: Meu filho, você tá de "red flag" e nem sabe. Larga esse menino!',
      '{A}: Na minha época não tinha "ghosting" não. Sumia porque o correio atrasava mesmo.',
      '{A}: Skincare? Eu passo é manteiga de cacau desde 1960. Olha essa pele!',
      '{A}: Esse tal de "tankar"… é o que eu faço com seu avô há 60 anos.',
    ],
    camera: 'handheld smartphone selfie framing held by the elderly person, slightly too close, natural shake',
    hashtags: ['vovo', 'idosos', 'humor', 'avó', 'ia'],
    sources: [SRC.godOfPrompt, SRC.buildFast],
  },
  {
    id: 'objetos-falantes',
    name: 'Objetos & Produtos Falantes',
    emoji: '📱',
    category: 'Personagens 3D',
    mode: 'character3d',
    summary: 'Objetos do dia a dia (celular, garrafa, tênis, cafeteira, carregador) com rosto 3D reclamando da vida do dono. Ótimo para nicho de produto/review sem parecer anúncio.',
    whyViral: [
      'Identificação: "meu celular falaria exatamente isso"',
      'Pode virar série de produto/marca de forma divertida',
      'Simples de produzir: 1 personagem, 1 fala',
    ],
    structure: ['Objeto acorda/reage ao dono', 'Reclama ou confessa algo engraçado', 'Punchline + olhar pra câmera'],
    tips: ['Mantenha o objeto reconhecível (formato e marca genérica)', 'Rosto integrado ao objeto, não colado', 'Voz bem caracterizada (cansada, dramática)'],
    cast: [
      { name: 'Celulete', desc: 'a tired smartphone character with a cracked screen face, droopy eyes and a 1% battery icon on its forehead', voice: 'exhausted, dramatic female voice', personality: 'exausto, bateria sempre no fim' },
      { name: 'Garrafildo', desc: 'a reusable water bottle character with stickers all over it and a sad face', voice: 'melancholic male voice', personality: 'esquecido no carro' },
      { name: 'Tenisvaldo', desc: 'a worn-out white sneaker character with a muddy sole and a grumpy face', voice: 'grumpy old male voice', personality: 'cansado de academia que não acontece' },
      { name: 'Cafeteira Neide', desc: 'a vintage stovetop coffee maker character with steam coming out like hair and sleepy eyes', voice: 'raspy, morning-grumpy female voice', personality: 'mãe de todos às 6h' },
    ],
    scenarios: [
      { label: 'Mesa de cabeceira', setting: 'a bedside table at night with a lamp and a phone charger', situation: 'complains about its owner' },
      { label: 'Pia da cozinha', setting: 'a kitchen sink counter in the morning light', situation: 'talks to another object' },
      { label: 'Banco do carro', setting: 'the back seat of a car, forgotten', situation: 'dramatic monologue about being abandoned' },
    ],
    lines: [
      '{A}: Ela me deixa com 1% e ainda quer que eu grave story em 4K.',
      '{A}: Tô aqui no carro há três dias. Três! Com água morna dentro de mim.',
      '{A}: Segunda-feira ele jura que vai pra academia. Eu nem tiro mais o pó.',
    ],
    camera: 'close-up at the object\'s eye level, shallow depth of field',
    hashtags: ['objetosfalando', 'humor', 'ia', 'pov'],
    sources: [SRC.tiktokProdutos, SRC.tiktokTutorial],
  },
  {
    id: 'bichos-falando',
    name: 'Bichos Falando',
    emoji: '🐱',
    category: 'Pessoas realistas',
    mode: 'realistic',
    summary: 'Pets realistas com boca sincronizada falando como gente: gato fazendo desabafo, cachorro em entrevista, papagaio fofoqueiro, capivara coach.',
    whyViral: ['Pets são o nicho mais compartilhado', 'Fala "humana" no animal realista causa estranhamento engraçado', 'Fácil de virar série com o mesmo bicho'],
    structure: ['Animal encara a câmera', 'Fala uma reclamação/opinião', 'Fecha com ação típica do bicho (lamber, derrubar algo)'],
    tips: ['Peça "realistic animal mouth movement synced to speech"', 'Raças brasileiras: vira-lata caramelo é ouro', 'Capivara performa muito bem'],
    cast: [
      { name: 'Caramelo', desc: 'a Brazilian caramel-colored mixed-breed street dog (vira-lata caramelo) with expressive eyebrows and a red collar', voice: 'friendly, laid-back male voice with Carioca accent', personality: 'malandro gente boa' },
      { name: 'Frajola', desc: 'a black and white tuxedo cat with judgmental half-closed eyes', voice: 'posh, sarcastic female voice', personality: 'julga tudo' },
      { name: 'Capi', desc: 'a calm capybara wearing tiny sunglasses, sitting in shallow water', voice: 'very calm, slow zen male voice', personality: 'coach da tranquilidade' },
      { name: 'Loro José', desc: 'a green Amazon parrot with a yellow head on a wooden perch', voice: 'loud, gossipy male voice', personality: 'fofoqueiro do bairro' },
    ],
    scenarios: [
      { label: 'Sofá', setting: 'a living room sofa', situation: 'sits like a human and talks to the camera' },
      { label: 'Entrevista', setting: 'a living room with a tiny microphone in front of the animal', situation: 'answers an interview question' },
      { label: 'Lago', setting: 'a calm lake shore at sunset', situation: 'gives life advice' },
    ],
    lines: [
      '{A}: Comprou ração nova e acha que eu vou comer? Me respeita.',
      '{A}: Eu derrubei o copo sim. E faria de novo.',
      '{A}: Respira. A segunda-feira não sabe que você existe.',
    ],
    camera: 'eye-level close-up, static phone camera, natural light',
    hashtags: ['pets', 'gato', 'cachorro', 'capivara', 'humor'],
    sources: [SRC.versely, SRC.buildFast],
  },
  {
    id: 'podcast-bebes',
    name: 'Podcast de Bebês',
    emoji: '👶',
    category: 'Humor & formatos',
    mode: 'realistic',
    summary: 'Bebês realistas num estúdio de podcast discutindo assuntos de adulto (boletos, relacionamento, trabalho) com seriedade.',
    whyViral: ['Contraste fofura x assunto adulto', 'Formato podcast reconhecível', 'Diálogo rápido entre 2 apresentadores'],
    structure: ['Pergunta do host-bebê', 'Resposta séria e absurda do convidado-bebê', 'Reação (risada, mamadeira)'],
    tips: ['Fones grandes e microfones profissionais vendem o formato', 'Falas curtas e secas'],
    cast: [
      { name: 'Theo', desc: 'a chubby 1-year-old baby with big headphones, a tiny hoodie, sitting in a high chair', voice: 'adult-sounding serious male podcaster voice', personality: 'host sério' },
      { name: 'Lulu', desc: 'a 1-year-old baby girl with a small bow on her head, oversized glasses, holding a baby bottle', voice: 'confident adult female voice', personality: 'convidada especialista' },
    ],
    scenarios: [{ label: 'Estúdio', setting: 'a professional podcast studio with acoustic foam, two microphones on boom arms and a neon "BABY TALK" sign', situation: 'two babies discuss an adult topic' }],
    lines: [
      '{A}: E aí, como tá a vida? | {B}: Difícil. Acordo de três em três horas e ninguém me paga.',
      '{A}: Qual seu maior medo? | {B}: Mamãe falando "vamos tirar a chupeta".',
    ],
    camera: 'podcast multicam: medium shots alternating between hosts, shallow depth of field',
    hashtags: ['podcast', 'bebes', 'humor', 'ia'],
    sources: [SRC.versely, SRC.godOfPrompt],
  },
  {
    id: 'entrevista-rua',
    name: 'Entrevista de Rua',
    emoji: '🎤',
    category: 'Humor & formatos',
    mode: 'realistic',
    summary: 'Repórter com microfone faz uma pergunta na rua; o entrevistado dá uma resposta inesperada. Formato "povo fala".',
    whyViral: ['Formato jornalístico confere credibilidade cômica', 'Pergunta pode ser do nicho (finanças, relacionamento)', 'Ótimo para séries com perguntas diferentes'],
    structure: ['Pergunta do repórter (fora de quadro)', 'Resposta absurda/sincera do entrevistado', 'Reação do repórter ou de quem passa'],
    tips: ['Microfone com cubo colorido sem logo real', 'Ambiente de rua brasileira (Av. Paulista, praia, feira)'],
    cast: [
      { name: 'Repórter', desc: 'a young reporter holding a handheld microphone with a colorful cube, mostly off-screen except the hand', voice: 'energetic reporter voice', personality: 'repórter animada' },
      { name: 'Entrevistado', desc: 'a random Brazilian passerby in casual clothes', voice: 'natural, spontaneous voice', personality: 'sincero demais' },
    ],
    scenarios: [
      { label: 'Avenida movimentada', setting: 'a busy Brazilian avenue sidewalk with people and traffic', situation: 'street interview' },
      { label: 'Praia', setting: 'a crowded Brazilian beach boardwalk with coconut stands', situation: 'street interview' },
    ],
    lines: ['{A}: Qual a sua maior red flag? | {B}: Eu respondo áudio de cinco minutos com "kkk".'],
    camera: 'handheld news-style camera, medium close-up on interviewee, microphone in frame',
    hashtags: ['entrevista', 'povofala', 'humor'],
    sources: [SRC.godOfPrompt, SRC.versely],
  },
  {
    id: 'criatura-vlog',
    name: 'Criatura Vlogueira',
    emoji: '🦶',
    category: 'Personagens 3D',
    mode: 'realistic',
    summary: 'Criaturas folclóricas fazendo vlog de celular: Saci, Curupira, Mula sem Cabeça, Pé Grande. Estilo selfie/handheld realista.',
    whyViral: ['Mistura folclore + formato de vlog atual', 'Série infinita de "um dia na vida"', 'Identidade brasileira forte'],
    structure: ['"Fala, galera!" segurando o celular', 'Mostra a rotina/situação absurda', 'Comentário final engraçado'],
    tips: ['Peça "selfie stick vlog footage, wide-angle lens"', 'Mantenha o figurino icônico (gorro vermelho do Saci etc.)'],
    cast: [
      { name: 'Saci', desc: 'a realistic one-legged young Afro-Brazilian folklore character with a red pointed cap and a small clay pipe, hopping', voice: 'mischievous, playful young male voice', personality: 'zoeiro' },
      { name: 'Curupira', desc: 'a forest guardian with bright red-orange fiery hair and backwards feet, wearing leaves', voice: 'wild, energetic voice', personality: 'protetor da mata, influencer eco' },
      { name: 'Pé Grande', desc: 'a big furry brown bigfoot creature holding a selfie stick', voice: 'deep goofy male voice', personality: 'vlogueiro carente' },
    ],
    scenarios: [
      { label: 'Floresta', setting: 'a dense Brazilian Atlantic forest with mist', situation: 'vlogging a day in the life' },
      { label: 'Cidade', setting: 'a Brazilian city bus stop', situation: 'tries to blend in with humans' },
    ],
    lines: ['{A}: Fala, galera! Hoje vou mostrar como é pegar ônibus com uma perna só.', '{A}: Os humanos derrubaram mais árvore. Comenta aí se é justo.'],
    camera: 'selfie-stick vlog footage, wide-angle lens, handheld bobbing motion',
    hashtags: ['folclore', 'vlog', 'saci', 'ia'],
    sources: [SRC.godOfPrompt, SRC.buildFast],
  },
  {
    id: 'asmr-vidro',
    name: 'ASMR Corte de Vidro/Cristal',
    emoji: '🔪',
    category: 'Satisfatório',
    mode: 'asmr',
    summary: 'Faca cortando frutas e objetos de vidro, cristal, lava ou gelatina em macro, com som crocante. Sem fala, retenção altíssima.',
    whyViral: ['Satisfatório = alta retenção e replay', 'Não depende de idioma (alcance global)', 'Neutro e seguro para qualquer nicho'],
    structure: ['Objeto brilhante sobre tábua', 'Corte lento em macro', 'Interior revelado + som crocante'],
    tips: ['Peça o som explicitamente: "crisp crunchy glass cracking ASMR sound"', 'Sem música, sem fala, 8s'],
    cast: [{ name: 'Objeto', desc: 'a translucent glass strawberry with glowing liquid inside', voice: '', personality: '—' }],
    scenarios: [
      { label: 'Tábua de madeira', setting: 'a dark wooden cutting board with dramatic studio lighting and a black background', situation: 'a sharp chef knife slowly slices through the object' },
      { label: 'Mármore', setting: 'a white marble kitchen counter with soft daylight', situation: 'a knife cuts the object in half revealing a sparkling interior' },
    ],
    lines: [],
    camera: 'extreme macro close-up, locked-off camera, slow motion',
    hashtags: ['asmr', 'satisfying', 'satisfatorio', 'oddlysatisfying'],
    sources: [SRC.buildFast, SRC.versely],
  },
  {
    id: 'vlog-historico',
    name: 'Vlog Histórico',
    emoji: '🏛️',
    category: 'Humor & formatos',
    mode: 'realistic',
    summary: '"E se existisse celular em…": personagens históricos genéricos fazendo vlog (navegador de 1500, soldado romano, dono de dinossauro, operário de 1920).',
    whyViral: ['Educação + humor', 'Fácil virar série por época', 'Comentários discutindo história'],
    structure: ['Selfie de época com fala moderna', 'Mostra o cenário histórico', 'Piada de anacronismo'],
    tips: ['Use personagens genéricos, não pessoas reais', 'Detalhe figurino e cenário de época'],
    cast: [
      { name: 'Navegador', desc: 'a 16th-century Portuguese sailor with a beard, a puffy shirt and a feathered hat, on a wooden caravel deck', voice: 'enthusiastic male voice with Portuguese (Portugal) accent', personality: 'deslumbrado' },
      { name: 'Legionário', desc: 'a Roman legionary soldier with a red-crested helmet and armor', voice: 'tired, sarcastic male voice', personality: 'cansado do chefe' },
    ],
    scenarios: [
      { label: 'Caravela', setting: 'the deck of a wooden caravel at sea, sails and ropes', situation: 'vlogs while sighting land' },
      { label: 'Roma antiga', setting: 'an ancient Roman street with columns and a crowd', situation: 'vlogs his workday' },
    ],
    lines: ['{A}: Dia quarenta e três no mar. Acabou o biscoito e o Wi-Fi nunca existiu.'],
    camera: 'handheld selfie vlog, wide-angle lens',
    hashtags: ['historia', 'vlog', 'humor', 'ia'],
    sources: [SRC.godOfPrompt, SRC.versely],
  },
];

/* ------------------------------------------------------------------ */
/*  Construtor de prompts                                               */
/* ------------------------------------------------------------------ */

export interface TrendInput {
  pack: TrendPack;
  cast: CastMember[];  // 1 ou 2
  scenario: Scenario;
  dialogue: { who: string; line: string }[];
  extra: string;
  aspect: string;
}

function castDesc(pack: TrendPack, c: CastMember) {
  return pack.mode === 'character3d' ? `${c.name}, ${c.desc}, ${FRUIT_STYLE}` : `${c.name}, ${c.desc}`;
}

function styleLine(pack: TrendPack) {
  if (pack.mode === 'character3d') return 'Style: high-quality Pixar/Disney-style 3D animation, vibrant saturated colors, soft cinematic lighting, subsurface scattering, highly detailed textures, exaggerated soap-opera emotions.';
  if (pack.mode === 'asmr') return 'Style: hyper-realistic macro product cinematography, crisp focus, glossy reflections, 4K detail.';
  return 'Style: photorealistic, looks like genuine smartphone footage, natural skin and fur textures, realistic micro-expressions.';
}

export function buildTrendImage(i: TrendInput) {
  const who = i.cast.map((c) => castDesc(i.pack, c)).join('; and ');
  return [
    `${i.cast.length > 1 ? 'Two characters' : 'A character'}: ${who}.`,
    `Setting: ${i.scenario.setting}.`,
    `Moment: ${i.scenario.situation}${i.extra ? ', ' + i.extra : ''}.`,
    styleLine(i.pack),
    i.cast.length > 1 ? 'Both characters clearly visible, facing each other with tension.' : 'Character centered, facing the camera.',
    `Aspect ratio ${i.aspect}. No text, no watermark, no logos.`,
  ].join('\n\n');
}

export function buildTrendVideo(i: TrendInput) {
  const lines: string[] = [];
  if (i.pack.mode === 'asmr') {
    lines.push(`Subject: ${i.cast[0]?.desc ?? 'a glossy glass fruit'}.`);
    lines.push(`Setting: ${i.scenario.setting}.`);
    lines.push(`Action: ${i.scenario.situation}${i.extra ? ', ' + i.extra : ''}, revealing a shimmering, detailed interior.`);
    lines.push(`Camera: ${i.pack.camera}.`);
    lines.push('Audio: crisp, crunchy glass-cracking ASMR sounds, knife slicing, no music, no voice.');
    lines.push(styleLine(i.pack));
    lines.push(`${i.aspect} vertical, 8 seconds. No text, no subtitles, no watermark.`);
    return lines.join('\n');
  }
  lines.push(`Characters: ${i.cast.map((c) => castDesc(i.pack, c)).join('; ')}.`);
  lines.push(`Setting: ${i.scenario.setting}.`);
  lines.push(`Situation: ${i.scenario.situation}${i.extra ? ', ' + i.extra : ''}.`);
  const valid = i.dialogue.filter((d) => d.line.trim());
  if (valid.length) {
    lines.push('Dialogue (Brazilian Portuguese, lips perfectly synced, each character speaks in turn):');
    for (const d of valid) {
      const c = i.cast.find((x) => x.name === d.who) ?? i.cast[0];
      lines.push(`- ${c.name} (${c.voice}) says: "${d.line.trim()}"`);
    }
  }
  lines.push(`Camera: ${i.pack.camera}.`);
  lines.push(i.pack.mode === 'character3d'
    ? 'Audio: dramatic soap-opera sting at the end, subtle ambient room tone, no background music under the dialogue.'
    : 'Audio: natural ambient sound matching the location, clear voices.');
  lines.push(styleLine(i.pack));
  lines.push(`${i.aspect} format, 8 seconds. No subtitles, no on-screen text, no watermark.`);
  return lines.join('\n');
}

/** Converte "{A}: fala | {B}: fala" em diálogo com nomes reais do elenco. */
export function parseLine(template: string, cast: CastMember[]) {
  const names: Record<string, string> = { A: cast[0]?.name ?? 'A', B: cast[1]?.name ?? cast[0]?.name ?? 'B' };
  return template.split('|').map((part) => {
    const filled = part.replace(/\{(A|B)\}/g, (_, k) => names[k]).trim();
    const m = /^([^:]+):\s*(.*)$/.exec(filled);
    return m ? { who: m[1].trim(), line: m[2].trim() } : { who: names.A, line: filled };
  });
}

/* ------------------------------------------------------------------ */
/*  Prompts para a IA (Gemini)                                          */
/* ------------------------------------------------------------------ */

export function seriesPrompt(pack: TrendPack, cast: CastMember[], premise: string, episodes: number) {
  return `Você é roteirista de micro-novelas virais de TikTok no formato "${pack.name}".
Elenco:
${cast.map((c) => `- ${c.name}: ${c.personality}. Visual: ${c.desc}`).join('\n')}
Premissa: ${premise || 'livre, com traição, segredo e reviravolta'}.

Escreva ${episodes} episódios. Cada episódio = 1 clipe de 8 segundos, no máximo 2 personagens falando,
falas curtas em português do Brasil (máx. 18 palavras no total por episódio), gancho forte e final em suspense.
Responda APENAS com JSON neste formato:
[{"title":"...","scenario":"cenário em inglês, curto","situation":"o que acontece, em inglês","dialogue":[{"who":"Nome","line":"fala"}],"caption":"legenda PT com emoji"}]`;
}

export function radarPrompt(focus: string) {
  return `Pesquise na internet (TikTok, Instagram Reels, YouTube Shorts, notícias e blogs) as trends de vídeos feitos com IA (Veo, Nano Banana, Sora, Kling) que estão viralizando AGORA${focus ? `, com foco em: ${focus}` : ''}, priorizando o Brasil.
Liste de 6 a 10 trends diferentes. Para cada uma, crie prompts prontos para usar.
Responda APENAS com JSON neste formato (prompts de imagem e vídeo em inglês, falas em português):
[{"name":"nome curto da trend","summary":"o que é, 1-2 frases","whyViral":"por que viraliza","format":"estrutura do vídeo (gancho, meio, fim)","hook":"exemplo de fala/gancho em PT-BR","imagePrompt":"prompt Nano Banana detalhado para o personagem/cena","videoPrompt":"prompt Veo 3 detalhado com câmera, ação, fala entre aspas, áudio, 9:16, 8s","hashtags":["sem #"]}]`;
}
