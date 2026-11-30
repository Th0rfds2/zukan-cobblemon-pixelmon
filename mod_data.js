// Base enciclopédica completa de Cobblemon & Pixelmon para o Zukan
// Inclui ícones locais oficiais (./assets/items/*.png), receitas 3x3, Pokébolas,
// Held Items, Evolução, EV/IV/Mints, Berries/Apricorns, Blocos, Naturezas, Biomas e Templates.

export const ITEM_CATEGORIES = [
  { id: 'all', label: 'Todos os Itens' },
  { id: 'pokeball', label: 'Pokébolas' },
  { id: 'held', label: 'Held Items (Combate)' },
  { id: 'evolution', label: 'Evolução & Formas' },
  { id: 'training', label: 'EVs, IVs & Mints' },
  { id: 'berry', label: 'Berries & Apricorns' },
  { id: 'utility', label: 'Blocos & Utilitários' },
];

// Mapa direto nome/slug -> arquivo PNG local em ./assets/items/
export const ITEM_ICON_MAP = {
  // Pokébolas
  'poke-ball': 'poke-ball', 'poke ball': 'poke-ball', 'poké ball': 'poke-ball',
  'great-ball': 'great-ball', 'great ball': 'great-ball',
  'ultra-ball': 'ultra-ball', 'ultra ball': 'ultra-ball',
  'master-ball': 'master-ball', 'master ball': 'master-ball',
  'quick-ball': 'quick-ball', 'quick ball': 'quick-ball',
  'dusk-ball': 'dusk-ball', 'dusk ball': 'dusk-ball',
  'timer-ball': 'timer-ball', 'timer ball': 'timer-ball',
  'repeat-ball': 'repeat-ball', 'repeat ball': 'repeat-ball',
  'net-ball': 'net-ball', 'net ball': 'net-ball',
  'dive-ball': 'dive-ball', 'dive ball': 'dive-ball',
  'nest-ball': 'nest-ball', 'nest ball': 'nest-ball',
  'level-ball': 'level-ball', 'level ball': 'level-ball',
  'heavy-ball': 'heavy-ball', 'heavy ball': 'heavy-ball',
  'fast-ball': 'fast-ball', 'fast ball': 'fast-ball',
  'dream-ball': 'dream-ball', 'dream ball': 'dream-ball',
  'moon-ball': 'moon-ball', 'moon ball': 'moon-ball',
  'luxury-ball': 'luxury-ball', 'luxury ball': 'luxury-ball',
  'premier-ball': 'premier-ball', 'premier ball': 'premier-ball',
  'heal-ball': 'heal-ball', 'heal ball': 'heal-ball',
  'love-ball': 'love-ball', 'love ball': 'love-ball',
  'friend-ball': 'friend-ball', 'friend ball': 'friend-ball',
  'lure-ball': 'lure-ball', 'lure ball': 'lure-ball',
  'beast-ball': 'beast-ball', 'beast ball': 'beast-ball',
  'gigaton-ball': 'ancient-gigaton-ball', 'ancient-gigaton-ball': 'ancient-gigaton-ball',
  'ancient-feather-ball': 'ancient-feather-ball', 'ancient-wing-ball': 'ancient-wing-ball',
  'ancient-jet-ball': 'ancient-jet-ball', 'ancient-origin-ball': 'ancient-origin-ball',

  // Held Items
  'leftovers': 'leftovers',
  'choice-band': 'choice-band', 'choice band': 'choice-band',
  'choice-specs': 'choice-specs', 'choice specs': 'choice-specs',
  'choice-scarf': 'choice-scarf', 'choice scarf': 'choice-scarf',
  'life-orb': 'life-orb', 'life orb': 'life-orb',
  'focus-sash': 'focus-sash', 'focus sash': 'focus-sash',
  'heavy-duty-boots': 'heavy-duty-boots', 'heavy-duty boots': 'heavy-duty-boots',
  'assault-vest': 'assault-vest', 'assault vest': 'assault-vest',
  'eviolite': 'eviolite',
  'rocky-helmet': 'rocky-helmet', 'rocky helmet': 'rocky-helmet',
  'weakness-policy': 'weakness-policy', 'weakness policy': 'weakness-policy',
  'loaded-dice': 'loaded-dice', 'loaded dice': 'loaded-dice',
  'flame-orb': 'flame-orb', 'flame orb': 'flame-orb',
  'toxic-orb': 'toxic-orb', 'toxic orb': 'toxic-orb',
  'expert-belt': 'expert-belt', 'expert belt': 'expert-belt',
  'light-clay': 'light-clay', 'light clay': 'light-clay',
  'air-balloon': 'air-balloon', 'air balloon': 'air-balloon',
  'covert-cloak': 'covert-cloak', 'covert cloak': 'covert-cloak',
  'clear-amulet': 'clear-amulet', 'clear amulet': 'clear-amulet',
  'black-glasses': 'black-glasses', 'black glasses': 'black-glasses',
  'black-sludge': 'black-sludge', 'black sludge': 'black-sludge',
  'shell-bell': 'shell-bell', 'shell bell': 'shell-bell',
  'damp-rock': 'damp-rock', 'damp rock': 'damp-rock',
  'heat-rock': 'heat-rock', 'heat rock': 'heat-rock',
  'metronome': 'metronome',
  'booster-energy': 'booster-energy', 'booster energy': 'booster-energy',
  'mirror-herb': 'mirror-herb', 'mirror herb': 'mirror-herb',
  'white-herb': 'white-herb', 'white herb': 'white-herb',
  'power-herb': 'power-herb', 'power herb': 'power-herb',
  'safety-goggles': 'safety-goggles', 'safety goggles': 'safety-goggles',
  'throat-spray': 'throat-spray', 'throat spray': 'throat-spray',
  'scope-lens': 'scope-lens', 'scope lens': 'scope-lens',
  'kings-rock': 'kings-rock', "king's rock": 'kings-rock',
  'muscle-band': 'muscle-band', 'muscle band': 'muscle-band',
  'wise-glasses': 'wise-glasses', 'wise glasses': 'wise-glasses',

  // Evolução
  'fire-stone': 'fire-stone', 'water-stone': 'water-stone', 'thunder-stone': 'thunder-stone',
  'leaf-stone': 'leaf-stone', 'moon-stone': 'moon-stone', 'sun-stone': 'sun-stone',
  'shiny-stone': 'shiny-stone', 'dusk-stone': 'dusk-stone', 'dawn-stone': 'dawn-stone', 'ice-stone': 'ice-stone',
  'linking-cord': 'linking-cord', 'linking cord': 'linking-cord',
  'metal-coat': 'metal-coat', 'metal coat': 'metal-coat',
  'razor-claw': 'razor-claw', 'razor claw': 'razor-claw',
  'razor-fang': 'razor-fang', 'razor fang': 'razor-fang',
  'auspicious-armor': 'auspicious-armor', 'malicious-armor': 'malicious-armor',
  'peat-block': 'peat-block', 'black-augurite': 'black-augurite',
  'tart-apple': 'tart-apple', 'sweet-apple': 'sweet-apple', 'syrupy-apple': 'syrupy-apple',
  'electirizer': 'electirizer', 'magmarizer': 'magmarizer', 'protector': 'protector',
  'reaper-cloth': 'reaper-cloth', 'dragon-scale': 'dragon-scale', 'prism-scale': 'prism-scale',
  'metal-alloy': 'metal-alloy', 'upgrade': 'upgrade', 'dubious-disc': 'dubious-disc',

  // EVs, IVs & Mints
  'power-weight': 'power-weight', 'power weight': 'power-weight',
  'power-bracer': 'power-bracer', 'power bracer': 'power-bracer',
  'power-belt': 'power-belt', 'power belt': 'power-belt',
  'power-lens': 'power-lens', 'power lens': 'power-lens',
  'power-band': 'power-band', 'power band': 'power-band',
  'power-anklet': 'power-anklet', 'power anklet': 'power-anklet',
  'destiny-knot': 'destiny-knot', 'destiny knot': 'destiny-knot',
  'everstone': 'everstone',
  'adamant-mint': 'adamant-mint', 'modest-mint': 'modest-mint', 'jolly-mint': 'jolly-mint', 'timid-mint': 'timid-mint',
  'bottle-cap': 'bottle-cap', 'gold-bottle-cap': 'gold-bottle-cap',
  'ability-capsule': 'ability-capsule', 'ability-patch': 'ability-patch',
  'hp-up': 'hp-up', 'hp up': 'hp-up', 'protein': 'protein', 'iron': 'iron',
  'calcium': 'calcium', 'zinc': 'zinc', 'carbos': 'carbos',
  'rare-candy': 'rare-candy', 'exp-candy-xl': 'exp-candy-xl', 'exp-share': 'exp-share',

  // Apricorns & Berries
  'red apricorn': 'red-apricorn', 'red-apricorn': 'red-apricorn',
  'yellow apricorn': 'yellow-apricorn', 'yellow-apricorn': 'yellow-apricorn',
  'blue apricorn': 'blue-apricorn', 'blue-apricorn': 'blue-apricorn',
  'green apricorn': 'green-apricorn', 'green-apricorn': 'green-apricorn',
  'pink apricorn': 'pink-apricorn', 'pink-apricorn': 'pink-apricorn',
  'white apricorn': 'white-apricorn', 'white-apricorn': 'white-apricorn',
  'black apricorn': 'black-apricorn', 'black-apricorn': 'black-apricorn',
  'pomeg-berry': 'pomeg-berry', 'pomeg berry': 'pomeg-berry',
  'kelpsy-berry': 'kelpsy-berry', 'kelpsy berry': 'kelpsy-berry',
  'qualot-berry': 'qualot-berry', 'qualot berry': 'qualot-berry',
  'hondew-berry': 'hondew-berry', 'hondew berry': 'hondew-berry',
  'grepa-berry': 'grepa-berry', 'grepa berry': 'grepa-berry',
  'tamato-berry': 'tamato-berry', 'tamato berry': 'tamato-berry',
  'sitrus-berry': 'sitrus-berry', 'sitrus berry': 'sitrus-berry',
  'lum-berry': 'lum-berry', 'lum berry': 'lum-berry',
  'yache-berry': 'yache-berry', 'shuca-berry': 'shuca-berry', 'occa-berry': 'occa-berry', 'chople-berry': 'chople-berry',

  // Blocos, Utilitários & Ingredientes Minecraft
  'max revive': 'max-revive', 'max-revive': 'max-revive',
  'dome-fossil': 'dome-fossil', 'helix-fossil': 'helix-fossil',
  'poke-rod': 'poke-rod', 'poke-bait': 'poke-bait', 'pixelmon-lure': 'pixelmon-lure',
  'healing-machine': 'healing-machine', 'pc-block': 'pc-block', 'pasture-block': 'pasture-block',
  'copper ingot': 'mc-copper-ingot', 'iron ingot': 'mc-iron-ingot',
  'gold ingot': 'mc-gold-ingot', 'diamond': 'mc-diamond',
  'ghast tear': 'mc-ghast-tear', 'redstone dust': 'mc-redstone', 'redstone': 'mc-redstone',
  'glass pane': 'mc-glass-pane', 'redstone lamp': 'mc-redstone-lamp',
};

export function getItemIconUrl(nameOrSlug) {
  if (!nameOrSlug) return null;
  const clean = String(nameOrSlug).trim().toLowerCase();
  if (ITEM_ICON_MAP[clean]) return `./assets/items/${ITEM_ICON_MAP[clean]}.png`;
  const slug = clean.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (ITEM_ICON_MAP[slug]) return `./assets/items/${ITEM_ICON_MAP[slug]}.png`;
  return null;
}

export const NATURES = [
  { name: 'Adamant',  pt: 'Firme',      up: 'attack',          down: 'special-attack',  flavor: 'Spicy / Dry' },
  { name: 'Bashful',  pt: 'Tímida',     up: null,              down: null,              flavor: 'Neutra' },
  { name: 'Bold',     pt: 'Ousada',     up: 'defense',         down: 'attack',          flavor: 'Sour / Spicy' },
  { name: 'Brave',    pt: 'Valente',    up: 'attack',          down: 'speed',           flavor: 'Spicy / Sweet' },
  { name: 'Calm',     pt: 'Calma',      up: 'special-defense', down: 'attack',          flavor: 'Bitter / Spicy' },
  { name: 'Careful',  pt: 'Cuidadosa',  up: 'special-defense', down: 'special-attack',  flavor: 'Bitter / Dry' },
  { name: 'Docile',   pt: 'Dócil',      up: null,              down: null,              flavor: 'Neutra' },
  { name: 'Gentle',   pt: 'Gentil',     up: 'special-defense', down: 'defense',         flavor: 'Bitter / Sour' },
  { name: 'Hardy',    pt: 'Resistente', up: null,              down: null,              flavor: 'Neutra' },
  { name: 'Hasty',    pt: 'Apressada',  up: 'speed',           down: 'defense',         flavor: 'Sweet / Sour' },
  { name: 'Impish',   pt: 'Travessa',   up: 'defense',         down: 'special-attack',  flavor: 'Sour / Dry' },
  { name: 'Jolly',    pt: 'Alegre',     up: 'speed',           down: 'special-attack',  flavor: 'Sweet / Dry' },
  { name: 'Lax',      pt: 'Relaxada',   up: 'defense',         down: 'special-defense', flavor: 'Sour / Bitter' },
  { name: 'Lonely',   pt: 'Solitária',  up: 'attack',          down: 'defense',         flavor: 'Spicy / Sour' },
  { name: 'Mild',     pt: 'Branda',     up: 'special-attack',  down: 'defense',         flavor: 'Dry / Sour' },
  { name: 'Modest',   pt: 'Modesta',    up: 'special-attack',  down: 'attack',          flavor: 'Dry / Spicy' },
  { name: 'Naive',    pt: 'Ingênua',    up: 'speed',           down: 'special-defense', flavor: 'Sweet / Bitter' },
  { name: 'Naughty',  pt: 'Levada',     up: 'attack',          down: 'special-defense', flavor: 'Spicy / Bitter' },
  { name: 'Quiet',    pt: 'Quieta',     up: 'special-attack',  down: 'speed',           flavor: 'Dry / Sweet' },
  { name: 'Quirky',   pt: 'Excêntrica', up: null,              down: null,              flavor: 'Neutra' },
  { name: 'Rash',     pt: 'Impetuosa',  up: 'special-attack',  down: 'special-defense', flavor: 'Dry / Bitter' },
  { name: 'Relaxed',  pt: 'Tranquila',  up: 'defense',         down: 'speed',           flavor: 'Sour / Sweet' },
  { name: 'Sassy',    pt: 'Atrevida',   up: 'special-defense', down: 'speed',           flavor: 'Bitter / Sweet' },
  { name: 'Serious',  pt: 'Séria',      up: null,              down: null,              flavor: 'Neutra' },
  { name: 'Timid',    pt: 'Medrosa',    up: 'speed',           down: 'attack',          flavor: 'Sweet / Spicy' },
];

export const POKEBALLS_CALC = [
  { id: 'poke-ball',     name: 'Poké Ball',     base: 1,   cond: 'Taxa padrão (1x).', mod: 'both' },
  { id: 'great-ball',    name: 'Great Ball',    base: 1.5, cond: '1.5x constante.', mod: 'both' },
  { id: 'ultra-ball',    name: 'Ultra Ball',    base: 2,   cond: '2x constante.', mod: 'both' },
  { id: 'quick-ball',    name: 'Quick Ball',    base: 5,   cond: '5x no 1º turno da batalha (1x depois).', mod: 'both' },
  { id: 'dusk-ball',     name: 'Dusk Ball',     base: 3,   cond: '3x à noite ou em cavernas / escuridão.', mod: 'both' },
  { id: 'timer-ball',    name: 'Timer Ball',    base: 4,   cond: 'Sobe a cada turno até 4x (turno 10+).', mod: 'both' },
  { id: 'net-ball',      name: 'Net Ball',      base: 3.5, cond: '3.5x em Pokémon do tipo Água ou Inseto.', mod: 'both' },
  { id: 'dive-ball',     name: 'Dive Ball',     base: 3.5, cond: '3.5x quando o alvo está na água / pescando.', mod: 'both' },
  { id: 'repeat-ball',   name: 'Repeat Ball',   base: 3.5, cond: '3.5x se você já capturou essa espécie.', mod: 'both' },
  { id: 'nest-ball',     name: 'Nest Ball',     base: 4,   cond: 'Até 4x em Pokémon de nível baixo (< 30).', mod: 'both' },
  { id: 'level-ball',    name: 'Level Ball',    base: 8,   cond: '2x / 4x / 8x se seu Pokémon tiver nível bem maior.', mod: 'both' },
  { id: 'heavy-ball',    name: 'Heavy Ball',    base: 1,   cond: 'Bônus fixo (+20/+30) em Pokémon muito pesados (200kg+).', mod: 'both' },
  { id: 'fast-ball',     name: 'Fast Ball',     base: 4,   cond: '4x em Pokémon com Speed base >= 100.', mod: 'both' },
  { id: 'dream-ball',    name: 'Dream Ball',    base: 4,   cond: '4x quando o alvo está Dormindo.', mod: 'both' },
  { id: 'moon-ball',     name: 'Moon Ball',     base: 4,   cond: '4x em linhas que evoluem com Moon Stone (ou à noite no Cobblemon).', mod: 'both' },
  { id: 'gigaton-ball',  name: 'Ancient Gigaton Ball', base: 2.5, cond: 'Cobblemon: até 2.5x/4x em captura furtiva fora de batalha (pesada).', mod: 'cobblemon' },
  { id: 'master-ball',   name: 'Master Ball',   base: 255, cond: '100% garantido sem falhar.', mod: 'both' },
];

// Enciclopédia completa de itens com ícones locais mesclados (Cobblemon + Pixelmon + Minecraft)
export const WIKI_ITEMS = [
  // ---------- POKÉBOLAS ----------
  {
    id: 'poke-ball',
    name: 'Poké Ball',
    icon: 'poke-ball',
    category: 'pokeball',
    mod: 'both',
    tag: '1.0x Captura',
    effect: 'Pokébola padrão de captura (1x). Essencial no início do mundo para os primeiros Pokémon.',
    cobblemon: 'Craft direto na bancada: 4 Apricorns Vermelhas ao redor de 1 Copper Ingot.',
    pixelmon: 'Assar 3 Red Apricorns -> Red Poké Ball Disc -> bater na Anvil -> juntar com Iron Base + Stone Button.',
    recipe: ['', 'Red Apricorn', '', 'Red Apricorn', 'Copper Ingot', 'Red Apricorn', '', 'Red Apricorn', ''],
    recipeLabel: 'Receita Cobblemon (rende 4x)',
  },
  {
    id: 'great-ball',
    name: 'Great Ball',
    icon: 'great-ball',
    category: 'pokeball',
    mod: 'both',
    tag: '1.5x Captura',
    effect: 'Taxa 1.5x superior à Poké Ball comum. Ótimo custo-benefício no começo e meio do jogo.',
    cobblemon: '2 Red Apricorns + 2 Blue Apricorns ao redor de 1 Iron Ingot.',
    pixelmon: 'Great Ball Lid (2 Blue + 1 Red Apricorn) martelado na Anvil + Iron Base + Stone Button.',
    recipe: ['', 'Blue Apricorn', '', 'Red Apricorn', 'Iron Ingot', 'Red Apricorn', '', 'Blue Apricorn', ''],
    recipeLabel: 'Receita Cobblemon (rende 4x)',
  },
  {
    id: 'ultra-ball',
    name: 'Ultra Ball',
    icon: 'ultra-ball',
    category: 'pokeball',
    mod: 'both',
    tag: '2.0x Captura',
    effect: 'Taxa 2x em qualquer situação. Padrão versátil quando nenhuma bola condicional se aplica.',
    cobblemon: '2 Black Apricorns + 2 Yellow Apricorns ao redor de 1 Iron Ingot (ou Gold/Diamond em packs).',
    pixelmon: 'Ultra Ball Lid (2 Black + 1 Yellow Apricorn) na Anvil + Iron Base + Stone Button.',
    recipe: ['', 'Black Apricorn', '', 'Yellow Apricorn', 'Iron Ingot', 'Yellow Apricorn', '', 'Black Apricorn', ''],
    recipeLabel: 'Receita Cobblemon (rende 4x)',
  },
  {
    id: 'quick-ball',
    name: 'Quick Ball',
    icon: 'quick-ball',
    category: 'pokeball',
    mod: 'both',
    tag: '5.0x Turno 1',
    effect: '5x de captura se arremessada no 1º turno da batalha. A melhor bola para captura rápida sem gastar tempo.',
    cobblemon: '2 Blue Apricorns + 2 Yellow Apricorns ao redor de 1 Iron Ingot.',
    pixelmon: 'Quick Ball Lid (2 Blue + 1 Yellow Apricorn) na Anvil + Iron/Aluminum Base + Button.',
    recipe: ['', 'Blue Apricorn', '', 'Yellow Apricorn', 'Iron Ingot', 'Yellow Apricorn', '', 'Blue Apricorn', ''],
    recipeLabel: 'Receita Cobblemon (rende 4x)',
  },
  {
    id: 'dusk-ball',
    name: 'Dusk Ball',
    icon: 'dusk-ball',
    category: 'pokeball',
    mod: 'both',
    tag: '3.0x Noite/Caverna',
    effect: '3x de captura à noite ou em locais escuros (cavernas, Deep Dark, Nether). Excelente para lendários noturnos.',
    cobblemon: '2 Black Apricorns + 2 Green Apricorns ao redor de 1 Iron Ingot.',
    pixelmon: 'Dusk Ball Lid (2 Green + 1 Black Apricorn) na Anvil + Base + Button.',
    recipe: ['', 'Green Apricorn', '', 'Black Apricorn', 'Iron Ingot', 'Black Apricorn', '', 'Green Apricorn', ''],
    recipeLabel: 'Receita Cobblemon (rende 4x)',
  },
  {
    id: 'timer-ball',
    name: 'Timer Ball',
    icon: 'timer-ball',
    category: 'pokeball',
    mod: 'both',
    tag: 'Até 4.0x (10+ turnos)',
    effect: 'Aumenta a cada turno até atingir 4x no turno 10. Melhor escolha absoluta para Lendários difíceis junto com False Swipe + Sono.',
    cobblemon: '2 White + 1 Red + 1 Black Apricorn ao redor de 1 Iron Ingot.',
    pixelmon: 'Timer Ball Lid (1 Red + 1 Black + 1 White Apricorn) na Anvil + Base + Button.',
    recipe: ['', 'Red Apricorn', '', 'White Apricorn', 'Iron Ingot', 'White Apricorn', '', 'Black Apricorn', ''],
    recipeLabel: 'Receita Cobblemon (rende 4x)',
  },
  {
    id: 'repeat-ball',
    name: 'Repeat Ball',
    icon: 'repeat-ball',
    category: 'pokeball',
    mod: 'both',
    tag: '3.5x Já Capturado',
    effect: '3.5x em espécies que você já registrou. Perfeita para farmar IVs, Hidden Abilities ou Shinies repetidos.',
    cobblemon: '2 Red + 2 Black/Yellow Apricorns ao redor de 1 Iron Ingot.',
    pixelmon: 'Repeat Ball Lid (1 Red + 1 Black + 1 Yellow Apricorn) na Anvil + Base + Button.',
  },
  {
    id: 'net-ball',
    name: 'Net Ball',
    icon: 'net-ball',
    category: 'pokeball',
    mod: 'both',
    tag: '3.5x Água/Inseto',
    effect: '3.5x em qualquer Pokémon do tipo Água ou Inseto, em qualquer turno e horário.',
    cobblemon: '2 Blue + 2 Black Apricorns ao redor de 1 Iron Ingot.',
    pixelmon: 'Net Ball Lid (2 Black + 1 Blue Apricorn) + Base + Button.',
  },
  {
    id: 'dive-ball',
    name: 'Dive Ball',
    icon: 'dive-ball',
    category: 'pokeball',
    mod: 'both',
    tag: '3.5x Na Água',
    effect: '3.5x quando o Pokémon selvagem está submerso ou pescando.',
    cobblemon: '2 Blue + 2 White Apricorns ao redor de 1 Iron Ingot.',
    pixelmon: 'Dive Ball Lid (2 Blue + 1 Pink Apricorn) + Base + Button.',
  },
  {
    id: 'luxury-ball',
    name: 'Luxury Ball',
    icon: 'luxury-ball',
    category: 'pokeball',
    mod: 'both',
    tag: '2x Amizade',
    effect: 'Taxa 1x, mas dobra todo ganho de Amizade/Felicidade. Indispensável para evoluir Eevee, Riolu, Togepi e Crobat rápido.',
    cobblemon: '2 Black + 1 Red + 1 White Apricorn com Gold Ingot no centro.',
    pixelmon: 'Luxury Ball Lid (1 Black + 1 Red + 1 White) + Gold/Iron Base + Button.',
    recipe: ['', 'Red Apricorn', '', 'Black Apricorn', 'Gold Ingot', 'Black Apricorn', '', 'White Apricorn', ''],
    recipeLabel: 'Receita Cobblemon',
  },
  {
    id: 'heavy-ball',
    name: 'Heavy Ball',
    icon: 'heavy-ball',
    category: 'pokeball',
    mod: 'both',
    tag: 'Peso 200kg+',
    effect: 'Adiciona +20 a +30 diretamente à taxa base contra gigantes pesados (Snorlax, Metagross, Groudon, Steelix, Wailord).',
    cobblemon: 'Craft com Blue/Black Apricorns + Iron Ingot (ou Ancient Gigaton Ball para captura furtiva).',
    pixelmon: 'Heavy Ball Lid (3 Blue Apricorns) na Anvil + Base + Button.',
  },
  {
    id: 'apricorn-special-balls',
    name: 'Fast, Level, Moon, Dream, Friend, Love, Lure & Nest Balls',
    icon: 'moon-ball',
    subIcons: ['fast-ball', 'level-ball', 'moon-ball', 'dream-ball', 'friend-ball', 'love-ball', 'lure-ball', 'nest-ball'],
    category: 'pokeball',
    mod: 'both',
    tag: 'Bolas Condicionais (3x–8x)',
    effect: 'Fast (4x Speed >=100), Level (até 8x diferença de nível), Dream (4x Dormindo), Friend (inicia com 150 Amizade!), Love (8x gênero oposto), Lure (4x pesca), Nest (nível baixo).',
    cobblemon: 'Todas craftáveis na bancada combinando as cores de Apricorn certas + Copper/Iron Ingot.',
    pixelmon: 'Craftadas via Apricorn Lids na Anvil + Iron/Silver Base + Stone Button.',
  },
  {
    id: 'premier-heal-beast-balls',
    name: 'Premier, Heal & Beast Balls',
    icon: 'beast-ball',
    subIcons: ['premier-ball', 'heal-ball', 'beast-ball'],
    category: 'pokeball',
    mod: 'both',
    tag: 'Especiais & Ultra Beasts',
    effect: 'Premier Ball (estética branca clássica), Heal Ball (cura HP e status ao capturar) e Beast Ball (5x em Ultra Beasts, 0.1x nos demais).',
    cobblemon: 'Premier (White Apricorns), Heal (Pink + White), Beast Ball (raríssima / End / estruturas).',
    pixelmon: 'Premier (bônus ao comprar 10 Poké Balls), Heal (Pink/White/Yellow Lid), Beast Ball (Ultra Space/Bosses).',
  },
  {
    id: 'ancient-jet-ball',
    name: 'Ancient Balls de Hisui (Feather, Wing, Jet, Gigaton & Origin)',
    icon: 'ancient-jet-ball',
    subIcons: ['ancient-feather-ball', 'ancient-wing-ball', 'ancient-jet-ball', 'ancient-gigaton-ball', 'ancient-origin-ball'],
    category: 'pokeball',
    mod: 'cobblemon',
    tag: 'Exclusiva Cobblemon',
    effect: 'Feather/Wing/Jet voam super longe em linha reta para alvos aéreos ou ariscos; Gigaton acerta pesado com bônus furtivo fora de batalha!',
    cobblemon: 'Apricorns + Tumblestone / Sky Tumblestone / Black Tumblestone encontrados em geodes subterrâneos.',
    pixelmon: 'Não existe no Pixelmon padrão (use Ultra/Quick/Fast Ball).',
  },
  {
    id: 'master-ball',
    name: 'Master Ball',
    icon: 'master-ball',
    category: 'pokeball',
    mod: 'both',
    tag: '100% Garantido',
    effect: 'Captura garantida sem nunca falhar. Guarde para Shinies que conhecem Explosion/Teleport ou Lendários raríssimos.',
    cobblemon: 'Craft raríssimo (Nether Star + Shulker/Diamond em pacotes) ou loot raríssimo em estruturas/raids.',
    pixelmon: 'Drop raro de Bosses Ultimate/Legendary, Raid Dens 5 estrelas ou Master PokéLoot.',
  },

  // ---------- HELD ITEMS COMPETITIVOS ----------
  {
    id: 'leftovers',
    name: 'Leftovers',
    icon: 'leftovers',
    category: 'held',
    mod: 'both',
    tag: 'Recupera 1/16 HP',
    effect: 'Recupera 6.25% do HP máximo ao final de cada turno. O item defensivo mais versátil de todo Pokémon.',
    cobblemon: 'Drop de Snorlax/Munchlax, Pickup (Lv 81+) ou crafting com Apple/Compost em receitas do mod.',
    pixelmon: 'Drop de Snorlax/Munchlax, PokéLoot (Ultra/Master), Pickup ou Foraging.',
    bestOn: 'Tanks e Bulky Sweepers (Snorlax, Corviknight, Toxapex, Garchomp defensivo, Garganacl)',
  },
  {
    id: 'choice-band',
    name: 'Choice Band',
    icon: 'choice-band',
    category: 'held',
    mod: 'both',
    tag: '+50% Ataque',
    effect: 'Multiplica o Ataque Físico por 1.5x, mas prende o Pokémon no primeiro golpe escolhido até trocar.',
    cobblemon: 'Crafting com tecido/materiais vermelhos ou drop de Machamp/Conkeldurr/estruturas.',
    pixelmon: 'PokéLoot, Bosses, Battle Tower / Shopkeepers ou Raid Dens.',
    bestOn: 'Scizor, Dragonite, Urshifu, Weavile, Tyranitar, Barraskewda',
  },
  {
    id: 'choice-specs',
    name: 'Choice Specs',
    icon: 'choice-specs',
    category: 'held',
    mod: 'both',
    tag: '+50% Atq. Esp.',
    effect: 'Multiplica o Ataque Especial por 1.5x, travando o usuário em um único golpe até sair de campo.',
    cobblemon: 'Loot de estruturas, drops especiais ou crafting com Glass/Amethyst.',
    pixelmon: 'Bosses, Ultra PokéLoot, Shopkeepers e Raid Dens.',
    bestOn: 'Dragapult, Gholdengo, Flutter Mane, Gardevoir, Kyogre',
  },
  {
    id: 'choice-scarf',
    name: 'Choice Scarf',
    icon: 'choice-scarf',
    category: 'held',
    mod: 'both',
    tag: '+50% Speed',
    effect: 'Multiplica a Velocidade por 1.5x, travando em um golpe. Transforma atacantes médios nos mais rápidos da partida.',
    cobblemon: 'Crafting com Wool/String ou loot de estruturas/aldeões.',
    pixelmon: 'Bosses, PokéLoot e Raid Dens.',
    bestOn: 'Garchomp, Gholdengo, Kartana, Landorus-T, Gardevoir, Ditto',
  },
  {
    id: 'life-orb',
    name: 'Life Orb',
    icon: 'life-orb',
    category: 'held',
    mod: 'both',
    tag: '+30% Dano (-10% HP)',
    effect: 'Aumenta todos os golpes em 1.3x sem travar golpes, ao custo de 10% do HP por ataque (anulado por Magic Guard e Sheer Force!).',
    cobblemon: 'Drop raro de Absol/Zoroark/Clefable ou loot de ruínas/Nether.',
    pixelmon: 'Drop de Absol, Bosses e PokéLoot.',
    bestOn: 'Nidoking, Feraligatr, Landorus (Sheer Force) · Alakazam, Clefable (Magic Guard)',
  },
  {
    id: 'focus-sash',
    name: 'Focus Sash',
    icon: 'focus-sash',
    category: 'held',
    mod: 'both',
    tag: 'Sobrevive com 1 HP',
    effect: 'Com HP cheio, sobrevive a qualquer golpe fatal com 1 HP (devolvido após batalhas PvP competitivas).',
    cobblemon: 'Crafting com Red Wool/String ou drop de Pokémon Lutadores.',
    pixelmon: 'PokéLoot, drops de Lutadores e Shopkeepers.',
    bestOn: 'Breloom, Ceruledge, Alakazam, Gengar, Smeargle',
  },
  {
    id: 'heavy-duty-boots',
    name: 'Heavy-Duty Boots',
    icon: 'heavy-duty-boots',
    category: 'held',
    mod: 'both',
    tag: 'Imune a Hazards',
    effect: 'Anula 100% do dano de Stealth Rock, Spikes, Toxic Spikes e Sticky Web ao entrar em campo.',
    cobblemon: 'Crafting com Leather/Iron Boots ou loot de vilas.',
    pixelmon: 'Bosses, Ultra PokéLoot e Shopkeepers.',
    bestOn: 'Volcarona, Charizard, Talonflame, Dragonite Multiscale, Ho-Oh, Zapdos',
  },
  {
    id: 'assault-vest',
    name: 'Assault Vest',
    icon: 'assault-vest',
    category: 'held',
    mod: 'both',
    tag: '+50% Def. Esp.',
    effect: 'Multiplica Defesa Especial por 1.5x, mas impede golpes de Status (só permite ataques que causam dano).',
    cobblemon: 'Crafting com Iron Chestplate/Leather ou loot de estruturas.',
    pixelmon: 'Bosses, PokéLoot e Raid Dens.',
    bestOn: 'Tyranitar, Goodra, Rillaboom, Iron Hands, Metagross, Slowking-Galar',
  },
  {
    id: 'eviolite',
    name: 'Eviolite',
    icon: 'eviolite',
    category: 'held',
    mod: 'both',
    tag: '+50% Def & SpD',
    effect: 'Se o Pokémon ainda puder evoluir, aumenta Defesa e Defesa Especial em 1.5x! Torna pré-evoluções muralhas.',
    cobblemon: 'Loot de ruínas/estruturas ou drop raro de Chansey/Porygon2.',
    pixelmon: 'PokéLoot e Bosses.',
    bestOn: 'Chansey, Porygon2, Dusclops, Bisharp, Scyther, Gligar, Duraludon',
  },
  {
    id: 'rocky-helmet',
    name: 'Rocky Helmet',
    icon: 'rocky-helmet',
    category: 'held',
    mod: 'both',
    tag: '1/6 Dano de Contato',
    effect: 'Sempre que o oponente acerta um golpe físico de contato, perde 16.7% do próprio HP máximo.',
    cobblemon: 'Crafting com Helmet + Cobblestone/Pointed Dripstone ou drop de Ferrothorn/Garchomp.',
    pixelmon: 'PokéLoot, drops de Pedra/Aço e Bosses.',
    bestOn: 'Ferrothorn, Garchomp Rough Skin, Corviknight, Skarmory, Toxapex',
  },
  {
    id: 'weakness-policy',
    name: 'Weakness Policy',
    icon: 'weakness-policy',
    category: 'held',
    mod: 'both',
    tag: '+2 Atk & +2 SpA',
    effect: 'Ao sobreviver a um golpe Super Efetivo, dobra Ataque e Ataque Especial (+2 estágios em ambos)!',
    cobblemon: 'Loot raro de estruturas/ruínas ou trocas de servidor.',
    pixelmon: 'Bosses, Ultra PokéLoot e Raid Dens.',
    bestOn: 'Dragonite, Tyranitar, Metagross, Rhyperior, Armarouge',
  },
  {
    id: 'loaded-dice',
    name: 'Loaded Dice',
    icon: 'loaded-dice',
    category: 'held',
    mod: 'both',
    tag: 'Multi-Hit 4–5x',
    effect: 'Garante que ataques de 2 a 5 acertos (Bullet Seed, Icicle Spear, Scale Shot, Rock Blast) acertem sempre 4 ou 5 vezes!',
    cobblemon: 'Loot de estruturas ou drops de Pokémon de Gen 9.',
    pixelmon: 'Raid Dens e Bosses (versões 9.2+).',
    bestOn: 'Baxcalibur, Breloom, Dragonite (Scale Shot), Cinccino, Heracross',
  },
  {
    id: 'flame-toxic-orb',
    name: 'Flame Orb & Toxic Orb',
    icon: 'flame-orb',
    subIcons: ['flame-orb', 'toxic-orb'],
    category: 'held',
    mod: 'both',
    tag: 'Ativa Guts / Poison Heal',
    effect: 'Causa Queimadura (Flame Orb) ou Envenenamento Grave (Toxic Orb) no próprio usuário ao fim do turno.',
    cobblemon: 'Crafting com Blaze Powder / Spider Eye + Glass/Ender Pearl ou drops.',
    pixelmon: 'PokéLoot, Bosses e drops de Fogo/Veneno.',
    bestOn: 'Ursaluna, Conkeldurr (Guts + Flame Orb) · Gliscor, Breloom (Poison Heal + Toxic Orb)',
  },
  {
    id: 'expert-belt',
    name: 'Expert Belt, Muscle Band & Wise Glasses',
    icon: 'expert-belt',
    subIcons: ['expert-belt', 'muscle-band', 'wise-glasses'],
    category: 'held',
    mod: 'both',
    tag: '+10% a +20% Dano Livre',
    effect: 'Expert Belt dá +20% em golpes Super Efetivos; Muscle Band dá +10% em Físicos; Wise Glasses dá +10% em Especiais — sem perder HP nem travar golpes.',
    cobblemon: 'Drops de Lutadores/Psíquicos ou crafting leve.',
    pixelmon: 'PokéLoot, Shopkeepers e drops temáticos.',
    bestOn: 'Greninja, Electivire, Lucario, Mewtwo, Alakazam',
  },
  {
    id: 'light-clay',
    name: 'Light Clay, Damp Rock & Heat Rock',
    icon: 'light-clay',
    subIcons: ['light-clay', 'damp-rock', 'heat-rock'],
    category: 'held',
    mod: 'both',
    tag: 'Estende Telas / Clima (8T)',
    effect: 'Light Clay estende Reflect/Light Screen/Aurora Veil para 8 turnos; Damp Rock estende Chuva e Heat Rock estende Sol de 5 para 8 turnos.',
    cobblemon: 'Drop de Baltoy, Claydol, Golett, Golurk, Pelipper e Torkoal.',
    pixelmon: 'Drop de Baltoy/Claydol/Golurk e mineração/Foraging.',
    bestOn: 'Grimmsnarl, Alolan Ninetales (Light Clay) · Pelipper (Damp Rock) · Torkoal (Heat Rock)',
  },
  {
    id: 'air-balloon',
    name: 'Air Balloon & Black Sludge',
    icon: 'air-balloon',
    subIcons: ['air-balloon', 'black-sludge'],
    category: 'held',
    mod: 'both',
    tag: 'Imunidade / Cura Veneno',
    effect: 'Air Balloon dá imunidade total a Terrestre até levar dano; Black Sludge cura 1/16 HP em tipos Venenoso e fere outros tipos (ótimo contra Trick!).',
    cobblemon: 'Drop de Drifloon/Drifblim (Balloon) e Grimer/Trubbish/Croagunk (Black Sludge).',
    pixelmon: 'Drops das mesmas espécies e PokéLoot.',
    bestOn: 'Heatran, Gholdengo, Kingambit (Balloon) · Toxapex, Amoonguss, Clodsire (Black Sludge)',
  },
  {
    id: 'covert-cloak',
    name: 'Covert Cloak, Clear Amulet & Safety Goggles',
    icon: 'covert-cloak',
    subIcons: ['covert-cloak', 'clear-amulet', 'safety-goggles'],
    category: 'held',
    mod: 'both',
    tag: 'Proteção Tática / VGC',
    effect: 'Covert Cloak bloqueia efeitos extras (Fake Out/Salt Cure); Clear Amulet bloqueia Intimidate/quedas de stat; Safety Goggles dá imunidade a Spore/Sleep Powder/clima!',
    cobblemon: 'Loot de estruturas e receitas competitivas.',
    pixelmon: 'Raid Dens, Bosses e Shopkeepers.',
    bestOn: 'Suportes Trick Room, Sweepers contra Intimidate e anti-Amoonguss/Breloom',
  },
  {
    id: 'booster-shell-herbs',
    name: 'Booster Energy, Shell Bell, Throat Spray & Herbs',
    icon: 'booster-energy',
    subIcons: ['booster-energy', 'shell-bell', 'throat-spray', 'white-herb', 'power-herb', 'mirror-herb', 'metronome', 'scope-lens', 'kings-rock'],
    category: 'held',
    mod: 'both',
    tag: 'Sinergias Especiais / Raids',
    effect: 'Booster Energy ativa Protosynthesis/Quark Drive; Shell Bell cura 1/8 do dano causado (rei das Raids!); Throat Spray dá +1 SpA com golpes de som; White/Power/Mirror Herb ativam combos.',
    cobblemon: 'Drops temáticos, estruturas e loot raro de biomas avançados.',
    pixelmon: 'Raid Dens 4–5 estrelas, Bosses e Ultra PokéLoot.',
    bestOn: 'Iron Hands / Annihilape / Gholdengo (Shell Bell em Raids) · Paradoxos (Booster Energy)',
  },

  // ---------- ITENS DE EVOLUÇÃO & FORMAS ----------
  {
    id: 'evolution-stones',
    name: 'Pedras Elementais (Todas as 10 Pedras)',
    icon: 'fire-stone',
    subIcons: ['fire-stone', 'water-stone', 'thunder-stone', 'leaf-stone', 'moon-stone', 'sun-stone', 'shiny-stone', 'dusk-stone', 'dawn-stone', 'ice-stone'],
    category: 'evolution',
    mod: 'both',
    tag: 'Mineração / Drops',
    effect: 'Evoluem dezenas de espécies instantaneamente (clique direito no Pokémon com a pedra na mão!).',
    cobblemon: 'Minérios próprios gerados por bioma! Fire Stone no Nether/Deserto, Water em Oceanos, Dawn/Dusk/Moon em altitudes e cavernas, Ice em biomas nevados.',
    pixelmon: 'Minere shards de cada pedra (9 Shards = 1 Stone), PokéLoot ou drops de Pokémon do mesmo tipo.',
    bestOn: 'Eeveelutions, Arcanine, Starmie, Raichu, Roserade, Gallade, Froslass, Chandelure, Togekiss, Honchkrow, Nidoking',
  },
  {
    id: 'linking-cord',
    name: 'Linking Cord (Link Cable)',
    icon: 'linking-cord',
    category: 'evolution',
    mod: 'cobblemon',
    tag: 'Sem Precisar Trocar!',
    effect: 'Substitui a evolução por troca no singleplayer! Basta usar direto no Pokémon (ou segurar o item de troca + clicar com Linking Cord).',
    cobblemon: 'Encontrado em estruturas (Ruins/Mineshafts/End Cities) ou craftável dependendo do datapack. Evolui Haunter, Kadabra, Machoke, Graveler, Phantump, Pumpkaboo, Boldore e Gurdurr!',
    pixelmon: 'No Pixelmon você usa a Trade Machine (ou comando /tradesim em servidores).',
    bestOn: 'Gengar, Alakazam, Machamp, Golem, Scizor, Steelix, Kingdra, Milotic, Electivire, Magmortar',
  },
  {
    id: 'metal-coat',
    name: 'Metal Coat & Metal Alloy',
    icon: 'metal-coat',
    subIcons: ['metal-coat', 'metal-alloy'],
    category: 'evolution',
    mod: 'both',
    tag: 'Evoluções Metálicas',
    effect: 'Metal Coat (+20% Metálico) evolui Onix -> Steelix e Scyther -> Scizor. Metal Alloy evolui Duraludon -> Archaludon!',
    cobblemon: 'Drop de Magnemite, Steelix, Beldum, Bronzor, Duraludon ou crafting com Iron.',
    pixelmon: 'Drop de Magnemite, Magneton, Beldum, Bronzor e PokéLoot.',
  },
  {
    id: 'razor-claw-fang',
    name: 'Razor Claw & Razor Fang',
    icon: 'razor-claw',
    subIcons: ['razor-claw', 'razor-fang'],
    category: 'evolution',
    mod: 'both',
    tag: 'Evolução à Noite',
    effect: 'Razor Claw (+1 Crítico) evolui Sneasel -> Weavile à noite. Razor Fang (10% Flinch) evolui Gligar -> Gliscor à noite.',
    cobblemon: 'Drop de Sneasel/Gligar/Bruxish ou loot de estruturas; suba de nível segurando o item à noite.',
    pixelmon: 'Drop de Sneasel, Gligar, Bosses e Ultra PokéLoot.',
  },
  {
    id: 'auspicious-malicious-armor',
    name: 'Auspicious & Malicious Armor',
    icon: 'auspicious-armor',
    subIcons: ['auspicious-armor', 'malicious-armor'],
    category: 'evolution',
    mod: 'both',
    tag: 'Armarouge / Ceruledge',
    effect: 'Auspicious Armor evolui Charcadet em Armarouge (Fogo/Psíquico). Malicious Armor evolui em Ceruledge (Fogo/Fantasma).',
    cobblemon: 'Drops de Bronzor/Sinistea ou estruturas do Nether/Bastions (use direto no Charcadet).',
    pixelmon: 'Drops temáticos / estruturas ou PokéLoot nas versões Gen 9.',
  },
  {
    id: 'peat-block-augurite',
    name: 'Peat Block & Black Augurite',
    icon: 'peat-block',
    subIcons: ['peat-block', 'black-augurite'],
    category: 'evolution',
    mod: 'both',
    tag: 'Evoluções de Hisui',
    effect: 'Peat Block evolui Ursaring -> Ursaluna durante a Lua Cheia. Black Augurite evolui Scyther -> Kleavor.',
    cobblemon: 'Peat Block em Pântanos/Lama (Mud) e drop de Ursaring; Black Augurite em cavernas/Basalt e drop de Scyther/Geodude.',
    pixelmon: 'Foraging em Swamp/Mountains, Bosses e Raid Dens.',
  },
  {
    id: 'sweet-tart-syrupy-apple',
    name: 'Tart, Sweet & Syrupy Apple',
    icon: 'tart-apple',
    subIcons: ['tart-apple', 'sweet-apple', 'syrupy-apple'],
    category: 'evolution',
    mod: 'both',
    tag: 'Linha Applin',
    effect: 'Evolui Applin para Flapple (Tart), Appletun (Sweet) ou Dipplin (Syrupy — depois aprende Dragon Cheer para virar Hydrapple!).',
    cobblemon: 'Drops de Applin em Florestas/Plains ou loot de aldeias.',
    pixelmon: 'Foraging em florestas de carvalho, drops de Applin e PokéLoot.',
  },
  {
    id: 'electirizer-magmarizer',
    name: 'Itens de Evolução por Troca (Electirizer, Magmarizer, Protector, Reaper Cloth, Scales, Discs)',
    icon: 'electirizer',
    subIcons: ['electirizer', 'magmarizer', 'protector', 'reaper-cloth', 'dragon-scale', 'prism-scale', 'upgrade', 'dubious-disc'],
    category: 'evolution',
    mod: 'both',
    tag: 'Evolução de Troca',
    effect: 'Evoluem Electabuzz (Electivire), Magmar (Magmortar), Rhydon (Rhyperior), Dusclops (Dusknoir), Seadra (Kingdra), Feebas (Milotic) e Porygon (Porygon2 / Porygon-Z).',
    cobblemon: 'Drops raros da própria linha evolutiva ou estruturas. No Cobblemon funciona com troca ou Linking Cord!',
    pixelmon: 'Drops da própria espécie, PokéLoot e Raid Dens (troca na Trade Machine).',
  },

  // ---------- EVs, IVs & MINTS ----------
  {
    id: 'power-items',
    name: 'Power Items (Weight, Bracer, Belt, Lens, Band, Anklet)',
    icon: 'power-bracer',
    subIcons: ['power-weight', 'power-bracer', 'power-belt', 'power-lens', 'power-band', 'power-anklet'],
    category: 'training',
    mod: 'both',
    tag: '+8 EVs por Batalha',
    effect: 'Adiciona +8 EVs fixos no stat correspondente após derrotar QUALQUER Pokémon (e passa o IV exato no Breeding!).',
    cobblemon: 'Craftável com Iron/Gold + materiais do stat ou obtido em estruturas/lojas. 28 batalhas contra alvo +1 EV = 252 EVs!',
    pixelmon: 'Comprado em PokéMarts/Shopkeepers, Bosses e PokéLoot. Com Pokérus cai para apenas 14 batalhas!',
    bestOn: 'Weight=HP · Bracer=Atk · Belt=Def · Lens=SpA · Band=SpD · Anklet=Speed',
  },
  {
    id: 'destiny-knot',
    name: 'Destiny Knot',
    icon: 'destiny-knot',
    category: 'training',
    mod: 'both',
    tag: 'Passa 5 IVs no Breed',
    effect: 'Na criação (Breeding), faz o filhote herdar 5 IVs aleatórios combinados dos pais (em vez de apenas 3). Base de todo Pokémon 5IV/6IV!',
    cobblemon: 'Usado com addons de Breeding (Cobbreeding) no Pasture Block — obtido em loot/crafting.',
    pixelmon: 'Usado no Day Care / Ranch Block — obtido em PokéLoot, Pickup e Bosses.',
  },
  {
    id: 'everstone',
    name: 'Everstone',
    icon: 'everstone',
    category: 'training',
    mod: 'both',
    tag: 'Passa Natureza 100%',
    effect: 'Impede evolução ao subir de nível e garante 100% que o filhote herde a Natureza (e Forma Regional) do pai/mãe que segura a pedra.',
    cobblemon: 'Drop comum de Geodude, Graveler, Roggenrola e Boldore em cavernas.',
    pixelmon: 'Drop de Geodude, Roggenrola, Mineração e PokéLoot.',
  },
  {
    id: 'mints',
    name: 'Nature Mints (Adamant, Modest, Jolly, Timid...)',
    icon: 'adamant-mint',
    subIcons: ['adamant-mint', 'modest-mint', 'jolly-mint', 'timid-mint'],
    category: 'training',
    mod: 'both',
    tag: 'Muda Efeito da Natureza',
    effect: 'Altera o bônus +10% / -10% de stats do Pokémon para a Natureza da Mint escolhida (sem precisar capturar outro!).',
    cobblemon: 'Cultive Mint Seeds encontradas em montanhas/biomas altos! Colha folhas e combine 4 Mint Leaves da cor certa na bancada.',
    pixelmon: 'Colheita de Mint Bushes no mundo selvagem, Raid Dens, Bosses e Shopkeepers.',
  },
  {
    id: 'bottle-caps',
    name: 'Bottle Cap & Gold Bottle Cap',
    icon: 'gold-bottle-cap',
    subIcons: ['bottle-cap', 'gold-bottle-cap'],
    category: 'training',
    mod: 'both',
    tag: 'IV 31 (Hyper Training)',
    effect: 'Bottle Cap eleva 1 IV para 31; Gold Bottle Cap coloca TODOS os 6 IVs em 31 instantaneamente (geralmente a partir do nível 50 ou 100).',
    cobblemon: 'Usado via NPCs/datapacks de Hyper Training ou servidores (loot raro de pesca e estruturas).',
    pixelmon: 'NPC Hyper Trainer em vilas/cidades — obtido pescando, em Raid Dens e Bosses.',
  },
  {
    id: 'ability-patch',
    name: 'Ability Capsule & Ability Patch',
    icon: 'ability-patch',
    subIcons: ['ability-capsule', 'ability-patch'],
    category: 'training',
    mod: 'both',
    tag: 'Troca Habilidade / Hidden',
    effect: 'Ability Capsule alterna entre habilidades normais. Ability Patch desbloqueia a Hidden Ability (Protean, Multiscale, Speed Boost, Regenerator)!',
    cobblemon: 'Drop raríssimo de estruturas, raids ou recompensas de servidores.',
    pixelmon: 'Drop de Bosses Ultimate/Legendary e Raid Dens 5 estrelas.',
  },
  {
    id: 'vitamins',
    name: 'Vitaminas (HP Up, Protein, Iron, Calcium, Zinc, Carbos)',
    icon: 'protein',
    subIcons: ['hp-up', 'protein', 'iron', 'calcium', 'zinc', 'carbos'],
    category: 'training',
    mod: 'both',
    tag: '+10 EVs Instantâneo',
    effect: 'Concede +10 EVs imediatamente no atributo correspondente (até 252 EVs máximos no stat — 26 vitaminas fecham um stat!).',
    cobblemon: 'Craftável na Brewing Stand / Medicinal Brew + ingredientes específicos de cada vitamina.',
    pixelmon: 'Comprado em Shopkeepers/PokéMart ou ganho em Raid Dens e Bosses.',
  },
  {
    id: 'candies-exp',
    name: 'Rare Candy, Exp. Candy XL & Exp. Share',
    icon: 'rare-candy',
    subIcons: ['rare-candy', 'exp-candy-xl', 'exp-share'],
    category: 'training',
    mod: 'both',
    tag: 'Upar Nível Rápido',
    effect: 'Rare Candy sobe +1 nível direto (evolui mesmo sem batalhar!); Exp. Candy XL dá +30.000 EXP; Exp. Share divide EXP e EVs com outros membros.',
    cobblemon: 'Rare Candy / Exp. Candies em estruturas, pesca e drops raros; Exp. Share craftável.',
    pixelmon: 'Raid Dens despejam dezenas de Exp. Candies L/XL; Exp. All upa o time inteiro simultaneamente.',
  },

  // ---------- BERRIES & APRICORNS ----------
  {
    id: 'apricorns',
    name: 'Apricorns (Todas as 7 Cores)',
    icon: 'red-apricorn',
    subIcons: ['red-apricorn', 'yellow-apricorn', 'blue-apricorn', 'green-apricorn', 'pink-apricorn', 'white-apricorn', 'black-apricorn'],
    category: 'berry',
    mod: 'both',
    tag: 'Base das Pokébolas',
    effect: 'A matéria-prima de praticamente todas as Pokébolas! Plante mudas de cada uma das 7 cores perto da sua base desde o dia 1.',
    cobblemon: 'Crescem em árvores próprias de Apricorn espalhadas por florestas e planícies. Botão direito colhe sem quebrar o broto; Bone Meal acelera!',
    pixelmon: 'Crescem em arbustos de Apricorn. Precisam ser assadas na fornalha antes de virar Discs de Pokébola.',
  },
  {
    id: 'ev-berries',
    name: 'EV Berries (Pomeg, Kelpsy, Qualot, Hondew, Grepa, Tamato)',
    icon: 'pomeg-berry',
    subIcons: ['pomeg-berry', 'kelpsy-berry', 'qualot-berry', 'hondew-berry', 'grepa-berry', 'tamato-berry'],
    category: 'berry',
    mod: 'both',
    tag: '-10 EVs / +Amizade',
    effect: 'Removem 10 EVs indesejados do stat correspondente E aumentam drasticamente a Amizade! Essenciais para limpar EVs errados e evoluir por amizade em segundos.',
    cobblemon: 'Criadas via mutação de Berries plantadas lado a lado! (Pomeg=HP, Kelpsy=Atk, Qualot=Def, Hondew=SpA, Grepa=SpD, Tamato=Speed).',
    pixelmon: 'Encontradas em árvores silvestres de Berries, Foraging e drops de Raid Dens.',
  },
  {
    id: 'sitrus-lum-berry',
    name: 'Sitrus Berry & Lum Berry',
    icon: 'sitrus-berry',
    subIcons: ['sitrus-berry', 'lum-berry'],
    category: 'berry',
    mod: 'both',
    tag: 'Cura HP / Cura Status',
    effect: 'Sitrus Berry cura 25% do HP automaticamente ao cair abaixo de 50%. Lum Berry cura instantaneamente qualquer status (Sono, Paralisia, Queimadura, Veneno).',
    cobblemon: 'Encontradas na natureza e cultivadas por mutação (Oran + Pecha/Cheri etc.).',
    pixelmon: 'Árvores de Berry pelo mapa, drops selvagens e PokéLoot.',
    bestOn: 'Azumarill, Snorlax, Iron Hands (Belly Drum + Sitrus) · Dragonite, Haxorus (Lum)',
  },
  {
    id: 'resist-berries',
    name: 'Berries de Resistência (Yache, Shuca, Occa, Chople)',
    icon: 'yache-berry',
    subIcons: ['yache-berry', 'shuca-berry', 'occa-berry', 'chople-berry'],
    category: 'berry',
    mod: 'both',
    tag: '-50% Dano Super Efetivo',
    effect: 'Reduz pela metade um golpe Super Efetivo daquele tipo! Yache (Gelo, salva Garchomp/Dragonite), Shuca (Terrestre), Occa (Fogo), Chople (Lutador).',
    cobblemon: 'Obtidas por mutação cruzada de Berries na fazenda do Cobblemon.',
    pixelmon: 'Drops de Pokémon do respectivo tipo, Foraging e Raid Dens.',
  },

  // ---------- BLOCOS & UTILITÁRIOS ----------
  {
    id: 'healing-machine',
    name: 'Healing Machine',
    icon: 'healing-machine',
    category: 'utility',
    mod: 'both',
    tag: 'Cura Instantânea',
    effect: 'Cura 100% do HP, PP e Status de toda a sua equipe. Primeiro bloco obrigatório da sua base!',
    cobblemon: '3 Copper Ingots + 4 Iron Ingots + 1 Max Revive + 1 Redstone Dust — recarrega sozinha com o tempo!',
    pixelmon: '6 Aluminum Plates + 2 Iron Plates + 1 Diamond (ou Redstone/Glass conforme versão).',
    recipe: ['Copper Ingot', 'Copper Ingot', 'Copper Ingot', 'Iron Ingot', 'Max Revive', 'Iron Ingot', 'Iron Ingot', 'Redstone Dust', 'Iron Ingot'],
    recipeLabel: 'Receita Oficial Cobblemon',
  },
  {
    id: 'pc-block',
    name: 'PC (Armazenamento de Boxes)',
    icon: 'pc-block',
    category: 'utility',
    mod: 'both',
    tag: 'Boxes Infinitas',
    effect: 'Armazena e organiza centenas de Pokémon capturados em Boxes, além de permitir trocar seu time a qualquer momento.',
    cobblemon: '6 Iron Ingots + 2 Glass Panes + 1 Redstone Lamp (ou Glowstone).',
    pixelmon: '6 Aluminum Plates + 1 Glass Pane + 1 Redstone Lamp + 1 Redstone.',
    recipe: ['Iron Ingot', 'Glass Pane', 'Iron Ingot', 'Iron Ingot', 'Redstone Lamp', 'Iron Ingot', 'Iron Ingot', 'Iron Ingot', 'Iron Ingot'],
    recipeLabel: 'Receita Cobblemon',
  },
  {
    id: 'pasture-ranch',
    name: 'Pasture Block (Cobblemon) / Day Care & Ranch (Pixelmon)',
    icon: 'pasture-block',
    category: 'utility',
    mod: 'both',
    tag: 'Deixar Solto / Breeding',
    effect: 'Permite soltar Pokémon do PC andando livremente na sua base e realizar Breeding (criação de ovos).',
    cobblemon: 'Pasture Block: Planks + Iron Ingot + PC/Hay Bale. Com o addon Cobbreeding, gera ovos direto no bloco!',
    pixelmon: 'Day Care Block / Ranch Block: permite cruzar Pokémon compatíveis (Egg Group) para gerar ovos com IVs/Naturezas.',
  },
  {
    id: 'fossil-machine',
    name: 'Fossil Analyzer & Restoration Tank',
    icon: 'helix-fossil',
    subIcons: ['helix-fossil', 'dome-fossil'],
    category: 'utility',
    mod: 'both',
    tag: 'Reviver Fósseis',
    effect: 'Revive Pokémon Fósseis (Aerodactyl, Kabuto, Omanyte, Cranidos, Tyrunt, Dracovish, etc.) encontrados em mineração/arqueologia.',
    cobblemon: 'Monte a máquina multibloco: Fossil Analyzer + Monitor + Restoration Tank alimentada com matéria orgânica + Fóssil!',
    pixelmon: 'Limpe o Covered Fossil na Fossil Cleaner -> coloque na Fossil Machine -> insira uma Pokébola quando atingir 100%!',
  },
  {
    id: 'cobblemon-rod',
    name: 'Poké Rod + Iscas de Berry',
    icon: 'poke-rod',
    subIcons: ['poke-rod', 'poke-bait'],
    category: 'utility',
    mod: 'cobblemon',
    tag: 'Exclusivo Cobblemon',
    effect: 'Vara de pesca feita com qualquer Pokébola! Você pode colocar Berries/itens como isca para aumentar chance de Shiny, IVs altos, Hidden Ability ou gênero específico!',
    cobblemon: 'Craft com Sticks + String + qualquer Pokébola. Clique direito com uma Berry na vara no inventário para equipar a isca!',
    pixelmon: 'No Pixelmon existem Old Rod, Good Rod, Super Rod e Oasis Rod.',
  },
  {
    id: 'pixelmon-lures',
    name: 'Lures (Shiny, HA, Type, Strong) & Raid Dens',
    icon: 'pixelmon-lure',
    category: 'utility',
    mod: 'pixelmon',
    tag: 'Exclusivo Pixelmon',
    effect: 'Equipados no slot de Lure do inventário para aumentar drasticamente o spawn de Shinies, Hidden Abilities ou tipos específicos.',
    cobblemon: 'No Cobblemon use iscas de pesca na Poké Rod ou datapacks de Shiny Charm.',
    pixelmon: 'Craft de Lure Casing + Berries/itens do tipo desejado. Shiny Lure Strong aumenta muito a chance de Shiny!',
  },
];

// ---------- GUIA DE EV TRAINING ----------
export const EV_GUIDE = [
  {
    stat: 'hp',
    label: 'HP (Vida)',
    powerItem: 'Power Weight (+8 HP)',
    powerIcon: 'power-weight',
    berry: 'Pomeg Berry (-10 HP)',
    berryIcon: 'pomeg-berry',
    vitamin: 'HP Up (+10 HP)',
    vitaminIcon: 'hp-up',
    cobblemonTargets: 'Wooloo (+1, Plains), Bidoof (+1, River), Lechonk (+1, Forest), Chansey (+2, Plains/Rare), Azumarill (+3, River)',
    pixelmonTargets: 'Caterpie (+1, Forest), Marill (+2, River), Audino (+2, Plains), Blissey (+3, Boss/Plains)',
  },
  {
    stat: 'attack',
    label: 'Ataque (ATK)',
    powerItem: 'Power Bracer (+8 ATK)',
    powerIcon: 'power-bracer',
    berry: 'Kelpsy Berry (-10 ATK)',
    berryIcon: 'kelpsy-berry',
    vitamin: 'Protein (+10 ATK)',
    vitaminIcon: 'protein',
    cobblemonTargets: 'Shinx (+1, Savanna), Machop (+1, Mountains), Mankey (+1, Jungle), Gyarados (+2, Ocean), Machoke (+2, Mountains)',
    pixelmonTargets: 'Sentret (+1, Plains), Krabby (+1, Beach), Machoke (+2, Mountains), Goldeen (+1, River)',
  },
  {
    stat: 'defense',
    label: 'Defesa (DEF)',
    powerItem: 'Power Belt (+8 DEF)',
    powerIcon: 'power-belt',
    berry: 'Qualot Berry (-10 DEF)',
    berryIcon: 'qualot-berry',
    vitamin: 'Iron (+10 DEF)',
    vitaminIcon: 'iron',
    cobblemonTargets: 'Geodude (+1, Caves), Roggenrola (+1, Caves), Sandshrew (+1, Desert), Graveler (+2, Caves), Onix (+1, Caves)',
    pixelmonTargets: 'Geodude (+1, Caves/Mesa), Tangela (+1, Swamp/Forest), Graveler (+2, Mountains), Pelipper (+2, Ocean)',
  },
  {
    stat: 'special-attack',
    label: 'Atq. Especial (SpA)',
    powerItem: 'Power Lens (+8 SpA)',
    powerIcon: 'power-lens',
    berry: 'Hondew Berry (-10 SpA)',
    berryIcon: 'hondew-berry',
    vitamin: 'Calcium (+10 SpA)',
    vitaminIcon: 'calcium',
    cobblemonTargets: 'Gastly (+1, Noite/Caves), Oddish (+1, Forest), Psyduck (+1, River), Haunter (+2, Noite), Litwick (+1, Nether/Mansions)',
    pixelmonTargets: 'Gastly (+1, Swamp/Noite), Oddish (+1, Forest), Golduck (+2, River), Magnemite (+1, Plains)',
  },
  {
    stat: 'special-defense',
    label: 'Def. Especial (SpD)',
    powerItem: 'Power Band (+8 SpD)',
    powerIcon: 'power-band',
    berry: 'Grepa Berry (-10 SpD)',
    berryIcon: 'grepa-berry',
    vitamin: 'Zinc (+10 SpD)',
    vitaminIcon: 'zinc',
    cobblemonTargets: 'Tentacool (+1, Ocean), Spoink (+1, Plains), Swablu (+1, Mountains), Tentacruel (+2, Ocean), Claydol (+2, Desert)',
    pixelmonTargets: 'Tentacool (+1, Ocean), Hoppip (+1, Plains), Tentacruel (+2, Ocean), Mantine (+2, Ocean)',
  },
  {
    stat: 'speed',
    label: 'Velocidade (SPE)',
    powerItem: 'Power Anklet (+8 SPE)',
    powerIcon: 'power-anklet',
    berry: 'Tamato Berry (-10 SPE)',
    berryIcon: 'tamato-berry',
    vitamin: 'Carbos (+10 SPE)',
    vitaminIcon: 'carbos',
    cobblemonTargets: 'Rookidee (+1, Plains), Magikarp (+1, Água), Zubat (+1, Caves), Pidgey (+1, Forest), Jolteon/Talonflame (+2/+3)',
    pixelmonTargets: 'Magikarp (+1, Água), Rattata (+1, Plains), Zubat (+1, Caves), Diglett (+1, Desert), Staravia (+2, Forest)',
  },
];

// ---------- GUIA DE BIOMAS DO MINECRAFT ----------
export const MINECRAFT_BIOMES = [
  {
    id: 'plains',
    name: 'Plains / Sunflower Plains',
    types: ['normal', 'grass', 'electric', 'flying', 'fairy'],
    notable: 'Eevee, Pikachu, Snorlax, Chansey, Buneary, Rookidee, Starly, Tauros, Rapidash, Milcery',
    cobblemonNote: 'Ótimo para achar Apricorns, Eevee (Ultra-Rare) e iniciar fazenda de Berries.',
    pixelmonNote: 'Alto spawn de vilas com PokéCenter, PokéMart e Raids 1–3 estrelas.',
  },
  {
    id: 'forest',
    name: 'Forest / Birch / Dark Forest',
    types: ['grass', 'bug', 'poison', 'ghost', 'dark'],
    notable: 'Bulbasaur, Scyther, Zorua, Ralts, Grimmsnarl, Applin, Phantump, Mimikyu, Celebi (raro)',
    cobblemonNote: 'Dark Forest à noite concentra Pokémon Fantasma/Sombrio e cogumelos medicinais.',
    pixelmonNote: 'Dark Forest e Flower Forest têm spawns exclusivos de Fadas e Lendários de floresta.',
  },
  {
    id: 'mountains',
    name: 'Mountains / Stony Peaks / Windswept',
    types: ['rock', 'fighting', 'dragon', 'steel', 'flying'],
    notable: 'Bagon, Larvitar, Beldum, Riolu, Machop, Aerodactyl, Skarmory, Gligar, Rayquaza (alta altitude)',
    cobblemonNote: 'Picos altos (Y > 110) concentram Mint Seeds e Pseudo-Lendários raros.',
    pixelmonNote: 'Extreme Hills / Peaks são a casa de Beldum, Larvitar, Bagon e shrines de aves lendárias.',
  },
  {
    id: 'desert',
    name: 'Desert / Badlands (Mesa)',
    types: ['ground', 'fire', 'rock', 'dragon'],
    notable: 'Gible, Trapinch, Larvesta, Sandile, Hippowdon, Charmander, Cinderace, Groudon (Badlands)',
    cobblemonNote: 'Badlands/Mesa é excelente para Gible (cavernas/superfície) e Fire Stone Ore.',
    pixelmonNote: 'Desert Temple e Mesa são os melhores biomas para achar fósseis e Garchomp/Volcarona.',
  },
  {
    id: 'jungle',
    name: 'Jungle / Bamboo Jungle',
    types: ['grass', 'bug', 'fighting', 'poison', 'dragon'],
    notable: 'Treecko, Grookey, Heracross, Aipom, Pancham, Venusaur, Tropius, Mew (raríssimo)',
    cobblemonNote: 'Bamboo Jungle concentra Pancham/Pangoro e linhas tropicais raras.',
    pixelmonNote: 'Jungle Temples são o local clássico de spawn do Mew!',
  },
  {
    id: 'swamp',
    name: 'Swamp / Mangrove Swamp',
    types: ['water', 'poison', 'ground', 'ghost', 'grass'],
    notable: 'Mudkip, Froakie, Wooper, Goomy (chuva!), Croagunk, Gastly, Ursaring, Toxapex',
    cobblemonNote: 'Chuva no Swamp/Mangrove ativa spawn de Goomy e evolução de Sliggoo -> Goodra!',
    pixelmonNote: 'Excelente para farmar EVs de SpA à noite (Gastly) e achar Mudkip/Froakie.',
  },
  {
    id: 'ocean',
    name: 'Ocean / Deep Ocean / Beach / River',
    types: ['water', 'ice', 'electric', 'dragon'],
    notable: 'Dratini, Magikarp, Lapras, Feebas, Squirtle, Greninja, Staryu, Horsea, Kyogre (Deep Ocean)',
    cobblemonNote: 'Use a Poké Rod com iscas de Berry no Deep Ocean para pescar Dratini, Feebas e Lapras!',
    pixelmonNote: 'Deep Ocean concentra Monumentos Oceânicos e spawns de Kyogre/Lugia.',
  },
  {
    id: 'snowy',
    name: 'Snowy Taiga / Frozen Peaks / Ice Spikes',
    types: ['ice', 'steel', 'ghost', 'dragon'],
    notable: 'Sneasel, Swinub, Frigibax, Snorunt, Alolan Vulpix, Spheal, Glaceon, Articuno, Kyurem',
    cobblemonNote: 'Ice Stone Ore aparece com abundância e Frigibax spawna em picos gelados.',
    pixelmonNote: 'Ice Spikes e Frozen Plains abrigam o Ice Shrine (Articuno) e Pokémon de Gelo competitivos.',
  },
  {
    id: 'caves',
    name: 'Caves / Dripstone / Lush Caves / Deep Dark',
    types: ['rock', 'ground', 'steel', 'dark', 'ghost', 'dragon'],
    notable: 'Deino, Gible, Axew, Aron, Sableye, Carbink, Glimmet, Noibat, Dreepy, Tinkatink',
    cobblemonNote: 'Camadas Deepslate (Y < 0) têm altíssima concentração de Deino, Gible, Glimmet e Evolution Stone Ores!',
    pixelmonNote: 'Lush Caves e Dripstone concentram spawns subterrâneos raros de Aço e Dragão.',
  },
  {
    id: 'nether',
    name: 'The Nether (Wastes, Crimson, Basalt)',
    types: ['fire', 'ghost', 'dark', 'steel', 'dragon'],
    notable: 'Charcadet, Litwick, Houndour, Magmar, Impidimp, Larvesta, Heatran, Giratina/Yveltal',
    cobblemonNote: 'Melhor dimensão para achar Charcadet, Litwick, Blaze drops e Fire/Dusk Stones.',
    pixelmonNote: 'Nether Fortresses e Basalt Deltas geram Bosses de Fogo/Fantasma com ótimos drops.',
  },
  {
    id: 'end',
    name: 'The End',
    types: ['psychic', 'ghost', 'dragon', 'dark', 'steel'],
    notable: 'Beldum, Abra, Elgyem, Dreepy, Espurr, Unown, Deoxys, Eternatus, Rayquaza, Ultra Beasts',
    cobblemonNote: 'End Cities e ilhas externas abrigam Psíquicos/Dragões raros e loot de alto nível.',
    pixelmonNote: 'Acesso a Ultra Space / Ultra Beasts e spawns raros de Psíquicos e Dragões.',
  },
];

// ---------- TEMPLATES PRONTOS DE TIMES (COBBLEMON & PIXELMON) ----------
export const TEAM_TEMPLATES = [
  {
    id: 'catcher',
    name: 'Esquadrão de Captura & Caça Shiny',
    tag: 'Sobrevivência / Captura',
    desc: 'O melhor time do Minecraft para capturar qualquer Lendário ou Shiny sem risco: False Swipe + Spore, cobertura contra Fantasmas, Soak, Synchronize e Flame Body para ovos.',
    members: [
      { id: 286, item: 'Toxic Orb', nature: 'Jolly', ability: 'Technician', evs: { hp: 4, attack: 252, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 252 }, moves: ['False Swipe', 'Spore', 'Bullet Seed', 'Mach Punch'] },
      { id: 475, item: 'Leftovers', nature: 'Jolly', ability: 'Sharpness', evs: { hp: 252, attack: 4, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 252 }, moves: ['False Swipe', 'Hypnosis', 'Mean Look', 'Thunder Wave'] },
      { id: 235, item: 'Focus Sash', nature: 'Jolly', ability: 'Own Tempo', evs: { hp: 252, attack: 0, defense: 4, 'special-attack': 0, 'special-defense': 0, speed: 252 }, moves: ['Soak', 'Spore', 'False Swipe', 'Taunt'] },
      { id: 1000, item: 'Leftovers', nature: 'Modest', ability: 'Good As Gold', evs: { hp: 252, attack: 0, defense: 0, 'special-attack': 252, 'special-defense': 4, speed: 0 }, moves: ['Thunder Wave', 'Make It Rain', 'Shadow Ball', 'Recover'] },
      { id: 637, item: 'Heavy-Duty Boots', nature: 'Timid', ability: 'Flame Body', evs: { hp: 252, attack: 0, defense: 4, 'special-attack': 0, 'special-defense': 0, speed: 252 }, moves: ['Fiery Dance', 'Quiver Dance', 'Bug Buzz', 'Roost'] },
      { id: 282, item: 'Choice Scarf', nature: 'Timid', ability: 'Synchronize', evs: { hp: 4, attack: 0, defense: 0, 'special-attack': 252, 'special-defense': 0, speed: 252 }, moves: ['Moonblast', 'Psychic', 'Hypnosis', 'Trick'] },
    ],
  },
  {
    id: 'ou_balance',
    name: 'Competitivo OU Balanceado',
    tag: 'PvP / Servidores',
    desc: 'Núcleo defensivo sólido (Corviknight + Rotom + Gholdengo), controle de hazards, Revenge Killer e Sweepers físico/especial com excelente sinergia.',
    members: [
      { id: 445, item: 'Rocky Helmet', nature: 'Jolly', ability: 'Rough Skin', evs: { hp: 4, attack: 252, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 252 }, moves: ['Earthquake', 'Scale Shot', 'Swords Dance', 'Stealth Rock'] },
      { id: 823, item: 'Leftovers', nature: 'Impish', ability: 'Pressure', evs: { hp: 252, attack: 0, defense: 252, 'special-attack': 0, 'special-defense': 4, speed: 0 }, moves: ['Brave Bird', 'Defog', 'Roost', 'U-turn'] },
      { id: 1000, item: 'Choice Scarf', nature: 'Timid', ability: 'Good As Gold', evs: { hp: 4, attack: 0, defense: 0, 'special-attack': 252, 'special-defense': 0, speed: 252 }, moves: ['Make It Rain', 'Shadow Ball', 'Trick', 'Focus Blast'] },
      { id: 637, item: 'Heavy-Duty Boots', nature: 'Timid', ability: 'Flame Body', evs: { hp: 4, attack: 0, defense: 0, 'special-attack': 252, 'special-defense': 0, speed: 252 }, moves: ['Quiver Dance', 'Fiery Dance', 'Bug Buzz', 'Giga Drain'] },
      { id: 479, item: 'Leftovers', nature: 'Calm', ability: 'Levitate', evs: { hp: 252, attack: 0, defense: 4, 'special-attack': 0, 'special-defense': 252, speed: 0 }, moves: ['Volt Switch', 'Hydro Pump', 'Will-O-Wisp', 'Pain Split'] },
      { id: 983, item: 'Black Glasses', nature: 'Adamant', ability: 'Supreme Overlord', evs: { hp: 112, attack: 252, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 144 }, moves: ['Kowtow Cleave', 'Sucker Punch', 'Iron Head', 'Swords Dance'] },
    ],
  },
  {
    id: 'rain_team',
    name: 'Time de Chuva (Rain Offense)',
    tag: 'Clima / PvP',
    desc: 'Pelipper invoca chuva (Drizzle) para dobrar a velocidade de Barraskewda, ativar 100% de precisão em Hurricane/Thunder e proteger Ferrothorn do Fogo.',
    members: [
      { id: 279, item: 'Damp Rock', nature: 'Bold', ability: 'Drizzle', evs: { hp: 248, attack: 0, defense: 252, 'special-attack': 0, 'special-defense': 8, speed: 0 }, moves: ['Hurricane', 'Weather Ball', 'U-turn', 'Roost'] },
      { id: 847, item: 'Choice Band', nature: 'Adamant', ability: 'Swift Swim', evs: { hp: 4, attack: 252, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 252 }, moves: ['Liquidation', 'Close Combat', 'Aqua Jet', 'Flip Turn'] },
      { id: 598, item: 'Leftovers', nature: 'Relaxed', ability: 'Iron Barbs', evs: { hp: 252, attack: 0, defense: 252, 'special-attack': 0, 'special-defense': 4, speed: 0 }, moves: ['Stealth Rock', 'Leech Seed', 'Power Whip', 'Knock Off'] },
      { id: 145, item: 'Heavy-Duty Boots', nature: 'Timid', ability: 'Static', evs: { hp: 4, attack: 0, defense: 0, 'special-attack': 252, 'special-defense': 0, speed: 252 }, moves: ['Thunder', 'Hurricane', 'Volt Switch', 'Roost'] },
      { id: 260, item: 'Leftovers', nature: 'Adamant', ability: 'Torrent', evs: { hp: 252, attack: 252, defense: 4, 'special-attack': 0, 'special-defense': 0, speed: 0 }, moves: ['Waterfall', 'Earthquake', 'Flip Turn', 'Ice Punch'] },
      { id: 212, item: 'Choice Band', nature: 'Adamant', ability: 'Technician', evs: { hp: 120, attack: 252, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 136 }, moves: ['Bullet Punch', 'U-turn', 'Close Combat', 'Knock Off'] },
    ],
  },
  {
    id: 'survival_explorer',
    name: 'Sobrevivência & Exploração Total',
    tag: 'Aventura / Biomas',
    desc: 'Equipe versátil e fácil de montar no survival de Cobblemon/Pixelmon com cobertura para todos os biomas, montarias aéreas/aquáticas e ótimo desempenho em Bosses.',
    members: [
      { id: 6, item: 'Heavy-Duty Boots', nature: 'Timid', ability: 'Blaze', evs: { hp: 4, attack: 0, defense: 0, 'special-attack': 252, 'special-defense': 0, speed: 252 }, moves: ['Flamethrower', 'Air Slash', 'Solar Beam', 'Roost'] },
      { id: 130, item: 'Leftovers', nature: 'Jolly', ability: 'Intimidate', evs: { hp: 4, attack: 252, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 252 }, moves: ['Waterfall', 'Dragon Dance', 'Earthquake', 'Ice Fang'] },
      { id: 448, item: 'Life Orb', nature: 'Jolly', ability: 'Inner Focus', evs: { hp: 4, attack: 252, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 252 }, moves: ['Close Combat', 'Meteor Mash', 'Extreme Speed', 'Swords Dance'] },
      { id: 94, item: 'Focus Sash', nature: 'Timid', ability: 'Cursed Body', evs: { hp: 4, attack: 0, defense: 0, 'special-attack': 252, 'special-defense': 0, speed: 252 }, moves: ['Shadow Ball', 'Sludge Bomb', 'Focus Blast', 'Nasty Plot'] },
      { id: 445, item: 'Life Orb', nature: 'Jolly', ability: 'Rough Skin', evs: { hp: 4, attack: 252, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 252 }, moves: ['Earthquake', 'Dragon Claw', 'Iron Head', 'Swords Dance'] },
      { id: 282, item: 'Choice Specs', nature: 'Timid', ability: 'Trace', evs: { hp: 4, attack: 0, defense: 0, 'special-attack': 252, 'special-defense': 0, speed: 252 }, moves: ['Moonblast', 'Psychic', 'Thunderbolt', 'Shadow Ball'] },
    ],
  },
  {
    id: 'boss_raider',
    name: 'Caçador de Bosses & Raids',
    tag: 'Pixelmon Raids / Bosses',
    desc: 'Setup explosivo com Belly Drum, Swords Dance, Nasty Plot e Drain Punch/Recover para derrubar Bosses Ultimate e Raids 5 estrelas no Minecraft.',
    members: [
      { id: 992, item: 'Booster Energy', nature: 'Adamant', ability: 'Quark Drive', evs: { hp: 252, attack: 252, defense: 4, 'special-attack': 0, 'special-defense': 0, speed: 0 }, moves: ['Belly Drum', 'Drain Punch', 'Wild Charge', 'Ice Punch'] },
      { id: 184, item: 'Sitrus Berry', nature: 'Adamant', ability: 'Huge Power', evs: { hp: 252, attack: 252, defense: 4, 'special-attack': 0, 'special-defense': 0, speed: 0 }, moves: ['Belly Drum', 'Play Rough', 'Liquidation', 'Aqua Jet'] },
      { id: 979, item: 'Shell Bell', nature: 'Adamant', ability: 'Defiant', evs: { hp: 252, attack: 252, defense: 4, 'special-attack': 0, 'special-defense': 0, speed: 0 }, moves: ['Rage Fist', 'Drain Punch', 'Bulk Up', 'Taunt'] },
      { id: 937, item: 'Metronome', nature: 'Adamant', ability: 'Flash Fire', evs: { hp: 252, attack: 252, defense: 4, 'special-attack': 0, 'special-defense': 0, speed: 0 }, moves: ['Bitter Blade', 'Swords Dance', 'Shadow Claw', 'Close Combat'] },
      { id: 1000, item: 'Shell Bell', nature: 'Modest', ability: 'Good As Gold', evs: { hp: 252, attack: 0, defense: 0, 'special-attack': 252, 'special-defense': 4, speed: 0 }, moves: ['Nasty Plot', 'Make It Rain', 'Shadow Ball', 'Recover'] },
      { id: 197, item: 'Leftovers', nature: 'Calm', ability: 'Synchronize', evs: { hp: 252, attack: 0, defense: 128, 'special-attack': 0, 'special-defense': 128, speed: 0 }, moves: ['Foul Play', 'Taunt', 'Helping Hand', 'Moonlight'] },
    ],
  },
];

// ---------- CURADORIA DE SPAWNS ESPECÍFICOS + MOTOR INTELIGENTE PARA OS 1.025 POKÉMON ----------
const CURATED_SPAWNS = {
  1: { biomes: 'Jungle / Forest / Plains', time: 'Dia', rarity: 'Ultra-Rare', drops: 'Melon Seeds, Miracle Seed', note: 'Iniciais nascem com raridade Ultra-Rare em biomas de floresta/selva.' },
  4: { biomes: 'Badlands / Mountain / Nether', time: 'Dia', rarity: 'Ultra-Rare', drops: 'Blaze Powder, Charcoal', note: 'Procure em biomas quentes, Mesa ou encostas vulcânicas.' },
  7: { biomes: 'Beach / River / Ocean', time: 'Dia', rarity: 'Ultra-Rare', drops: 'Turtle Scute, Mystic Water', note: 'Costuma aparecer em praias e margens de rio.' },
  25: { biomes: 'Forest / Plains', time: 'Dia / Chuva', rarity: 'Uncommon', drops: 'Light Ball (raro), Thunder Stone', note: 'Chance aumentada durante tempestades; dropar Light Ball dobra o ataque do Pikachu!' },
  94: { biomes: 'Dark Forest / Caves / Nether', time: 'Noite', rarity: 'Rare', drops: 'Ender Pearl, Spell Tag', note: 'No Cobblemon, Haunter evolui com Linking Cord sem precisar trocar!' },
  131: { biomes: 'Frozen Ocean / Deep Ocean', time: 'Qualquer', rarity: 'Rare', drops: 'Prismarine Shard, Mystic Water', note: 'Excelente montaria aquática tanto no Cobblemon quanto no Pixelmon.' },
  133: { biomes: 'Plains / Forest / Villages', time: 'Dia', rarity: 'Ultra-Rare', drops: 'Silk Scarf, Evolution Stones (raro)', note: 'Capture com Luxury Ball para facilitar Espeon (Dia), Umbreon (Noite) e Sylveon (Golpe Fada).' },
  147: { biomes: 'Deep Ocean / River (Pesca)', time: 'Qualquer', rarity: 'Ultra-Rare', drops: 'Dragon Scale, Dragon Fang', note: 'No Cobblemon, pescar com Poké Rod em Deep Ocean é o método mais confiável.' },
  149: { biomes: 'Deep Ocean / High Sky', time: 'Qualquer', rarity: 'Ultra-Rare', drops: 'Dragon Scale', note: 'Uma das melhores montarias voadoras + sweeper com Multiscale + Heavy-Duty Boots.' },
  150: { biomes: 'End / Mansão / Clonagem', time: 'Qualquer', rarity: 'Lendário', drops: 'Master/Psychic loot', note: 'Pixelmon: clonado a partir do Mew na Cloning Machine. Cobblemon: datapacks de lendários / estruturas.' },
  151: { biomes: 'Jungle / Jungle Temple', time: 'Dia', rarity: 'Mítico', drops: 'Psychic Seed', note: 'No Pixelmon nasce especificamente dentro/perto de Jungle Temples.' },
  246: { biomes: 'Mountains / Caves / Badlands', time: 'Qualquer', rarity: 'Rare', drops: 'Hard Stone, Iron Ore', note: 'Procure em camadas de pedra/cavernas sob montanhas.' },
  280: { biomes: 'Plains / Forest / Villages', time: 'Qualquer', rarity: 'Rare', drops: 'Ender Pearl, Dawn Stone (raro)', note: 'Ralts com Synchronize é indispensável para caçar Pokémon com a Natureza exata!' },
  374: { biomes: 'Mountains / Stony Peaks / End', time: 'Qualquer', rarity: 'Ultra-Rare', drops: 'Iron Ingot, Metal Coat', note: 'Taxa de captura baixíssima (3)! Use False Swipe + Sono + Timer Ball/Dusk Ball.' },
  384: { biomes: 'Mountains / Sky (Y > 150) / End', time: 'Dia', rarity: 'Lendário', drops: 'Dragon Fang', note: 'Spawna em altitudes muito elevadas em biomas montanhosos.' },
  443: { biomes: 'Caves (Deepslate) / Badlands / Desert', time: 'Qualquer', rarity: 'Rare', drops: 'Dragon Fang, Soft Sand', note: 'No Cobblemon, cavernas profundas sob Deserto/Badlands são o melhor ponto para Gible.' },
  447: { biomes: 'Mountains / Meadow / Cherry Grove', time: 'Dia', rarity: 'Ultra-Rare', drops: 'Black Belt', note: 'Evolui para Lucario com Amizade alta SOMENTE durante o Dia!' },
  636: { biomes: 'Desert / Jungle / Nether', time: 'Dia', rarity: 'Rare', drops: 'Blaze Powder, String', note: 'Volcarona com Flame Body corta pela metade o tempo de chocar ovos!' },
  885: { biomes: 'Swamp / Caves / End', time: 'Noite', rarity: 'Rare', drops: 'Ender Pearl, Dragon Fang', note: 'Dreepy spawna principalmente à noite perto de água, pântanos ou no End.' },
  935: { biomes: 'Nether / Basalt Deltas / Mesa', time: 'Qualquer', rarity: 'Rare', drops: 'Charcoal, Blaze Powder', note: 'Use Auspicious Armor (Armarouge) ou Malicious Armor (Ceruledge) direto no Charcadet.' },
  996: { biomes: 'Frozen Peaks / Snowy Slopes / Ice Spikes', time: 'Qualquer', rarity: 'Rare', drops: 'Snowball, Dragon Fang', note: 'Frigibax nasce em biomas frios/montanhas nevadas e vira o temido Baxcalibur.' },
};

const TYPE_TO_MINECRAFT = {
  fire:     { biomes: 'Badlands, Desert, Savanna, Nether', time: 'Dia / Sol', drops: 'Blaze Powder, Charcoal, Magma Cream' },
  water:    { biomes: 'Ocean, River, Beach, Swamp', time: 'Qualquer / Chuva', drops: 'Prismarine Shard, Fish, Clay' },
  grass:    { biomes: 'Forest, Jungle, Plains, Meadow', time: 'Dia', drops: 'Seeds, Saplings, Berries' },
  electric: { biomes: 'Plains, Savanna, Badlands', time: 'Qualquer (bônus Tempestade)', drops: 'Redstone, Glowstone Dust' },
  ice:      { biomes: 'Snowy Taiga, Frozen Peaks, Ice Spikes', time: 'Qualquer / Neve', drops: 'Snowball, Packed Ice, Never-Melt Ice' },
  fighting: { biomes: 'Mountains, Windswept Hills, Bamboo Jungle', time: 'Dia', drops: 'Leather, Black Belt (raro)' },
  poison:   { biomes: 'Swamp, Mangrove, Dark Forest, Caves', time: 'Noite / Qualquer', drops: 'Slimeball, Spider Eye, Black Sludge' },
  ground:   { biomes: 'Desert, Badlands, Caves, Dripstone', time: 'Qualquer', drops: 'Sand, Clay, Soft Sand, Iron Ore' },
  flying:   { biomes: 'Plains, Mountains, Forest, Sky', time: 'Dia', drops: 'Feather, Sharp Beak (raro)' },
  psychic:  { biomes: 'End, Dark Forest, Villages, Mountains', time: 'Noite / Crepúsculo', drops: 'Ender Pearl, Amethyst Shard' },
  bug:      { biomes: 'Forest, Jungle, Plains, Swamp', time: 'Dia', drops: 'String, Honey, Silver Powder' },
  rock:     { biomes: 'Caves, Mountains, Dripstone, Badlands', time: 'Subterrâneo / Qualquer', drops: 'Cobblestone, Coal, Hard Stone, Everstone' },
  ghost:    { biomes: 'Dark Forest, Swamp, Soul Sand Valley, Caves', time: 'Noite (ou Escuridão)', drops: 'Phantom Membrane, Ender Pearl, Spell Tag' },
  dragon:   { biomes: 'Mountains, Deep Dark, Caves, End', time: 'Crepúsculo / Qualquer', drops: 'Dragon Fang, Dragon Scale (raro)' },
  dark:     { biomes: 'Dark Forest, Savanna, Caves, Nether', time: 'Noite', drops: 'Coal, Bone, Black Glasses (raro)' },
  steel:    { biomes: 'Mountains, Caves (Deepslate), Stony Peaks', time: 'Subterrâneo / Qualquer', drops: 'Raw Iron, Metal Coat (raro)' },
  fairy:    { biomes: 'Flower Forest, Cherry Grove, Meadow', time: 'Dia', drops: 'Glowstone Dust, Amethyst, Pixie Plate' },
  normal:   { biomes: 'Plains, Forest, Savanna, Villages', time: 'Dia', drops: 'Wool, Leather, Silk Scarf' },
};

export function getPokemonModGuide(pokemon, species) {
  const curated = CURATED_SPAWNS[pokemon.id];
  const primary = pokemon.types[0] || 'normal';
  const secondary = pokemon.types[1] || null;
  const baseInfo = TYPE_TO_MINECRAFT[primary] || TYPE_TO_MINECRAFT.normal;
  const secInfo = secondary ? TYPE_TO_MINECRAFT[secondary] : null;

  let rarity = 'Common / Uncommon';
  if (species?.isMythical) rarity = 'Mítico (Ultra-Rare / Evento)';
  else if (species?.isLegendary) rarity = 'Lendário (Ultra-Rare / Shrine)';
  else if (pokemon.bst >= 580) rarity = 'Ultra-Rare (Pseudo-Lendário / Forte)';
  else if (pokemon.bst >= 480) rarity = 'Rare';

  const biomes = curated
    ? curated.biomes
    : secInfo
    ? `${baseInfo.biomes.split(',')[0]}, ${secInfo.biomes.split(',')[0]}, ${baseInfo.biomes.split(',')[1] || 'Plains'}`
    : baseInfo.biomes;

  const time = curated ? curated.time : baseInfo.time;
  const drops = curated ? curated.drops : baseInfo.drops;
  const finalRarity = curated ? curated.rarity : rarity;

  const speed = pokemon.stats.find(s => s.name === 'speed')?.value || 50;
  let bestBall = 'Quick Ball (Turno 1) -> Ultra Ball';
  let bestBallIcon = 'quick-ball';
  if ((species?.captureRate || 45) <= 15) {
    bestBall = 'Quick Ball (T1) -> False Swipe + Sono -> Timer Ball / Dusk Ball';
    bestBallIcon = 'timer-ball';
  } else if (pokemon.types.includes('water') || pokemon.types.includes('bug')) {
    bestBall = 'Net Ball (3.5x sempre) ou Quick Ball (T1)';
    bestBallIcon = 'net-ball';
  } else if (pokemon.weight >= 200) {
    bestBall = 'Heavy Ball (bônus de peso) ou Dusk/Timer Ball';
    bestBallIcon = 'heavy-ball';
  } else if (speed >= 100) {
    bestBall = 'Fast Ball (4x!) ou Quick Ball (T1)';
    bestBallIcon = 'fast-ball';
  } else if (pokemon.types.includes('ghost') || pokemon.types.includes('dark') || pokemon.types.includes('rock')) {
    bestBall = 'Dusk Ball (3x em caverna/noite) ou Quick Ball (T1)';
    bestBallIcon = 'dusk-ball';
  }

  const atk = pokemon.stats.find(s => s.name === 'attack')?.value || 50;
  const spa = pokemon.stats.find(s => s.name === 'special-attack')?.value || 50;
  const def = pokemon.stats.find(s => s.name === 'defense')?.value || 50;
  const spd = pokemon.stats.find(s => s.name === 'special-defense')?.value || 50;
  const hp = pokemon.stats.find(s => s.name === 'hp')?.value || 50;

  let role = 'Atacante Versátil';
  let suggestedNature = 'Jolly (+SPE / -SpA)';
  let suggestedEvs = '252 Atk / 4 Def / 252 Spe';
  let suggestedItemIds = ['life-orb', 'choice-band', 'focus-sash'];

  const bulk = hp + def + spd;
  const offense = Math.max(atk, spa) + speed;

  if (bulk > offense + 45 && Math.max(atk, spa) < 105) {
    role = def >= spd ? 'Muralha Física / Suporte' : 'Muralha Especial / Suporte';
    suggestedNature = def >= spd ? 'Impish (+DEF / -SpA) ou Bold' : 'Calm (+SpD / -ATK) ou Careful';
    suggestedEvs = def >= spd ? '252 HP / 252 Def / 4 SpD' : '252 HP / 4 Def / 252 SpD';
    suggestedItemIds = ['leftovers', 'rocky-helmet', 'heavy-duty-boots'];
  } else if (atk >= spa + 10) {
    role = speed >= 80 ? 'Sweeper Físico' : 'Bulky Attacker Físico';
    suggestedNature = speed >= 80 ? 'Jolly (+SPE / -SpA) ou Adamant' : 'Adamant (+ATK / -SpA)';
    suggestedEvs = speed >= 80 ? '4 HP / 252 Atk / 252 Spe' : '252 HP / 252 Atk / 4 Def';
    suggestedItemIds = speed >= 80 ? ['choice-band', 'life-orb', 'focus-sash'] : ['leftovers', 'assault-vest', 'choice-band'];
  } else if (spa > atk + 10) {
    role = speed >= 80 ? 'Sweeper Especial' : 'Bulky Attacker Especial';
    suggestedNature = speed >= 80 ? 'Timid (+SPE / -ATK) ou Modest' : 'Modest (+SpA / -ATK)';
    suggestedEvs = speed >= 80 ? '4 HP / 252 SpA / 252 Spe' : '252 HP / 252 SpA / 4 SpD';
    suggestedItemIds = speed >= 80 ? ['choice-specs', 'choice-scarf', 'life-orb'] : ['leftovers', 'assault-vest', 'choice-specs'];
  } else {
    role = 'Atacante Misto';
    suggestedNature = 'Naive (+SPE / -SpD) ou Hasty';
    suggestedEvs = '4 Atk / 252 SpA / 252 Spe';
    suggestedItemIds = ['life-orb', 'expert-belt', 'heavy-duty-boots'];
  }

  if (
    (pokemon.types.includes('fire') && pokemon.types.includes('flying')) ||
    (pokemon.types.includes('bug') && pokemon.types.includes('fire')) ||
    (pokemon.types.includes('ice') && pokemon.types.includes('flying'))
  ) {
    suggestedItemIds = ['heavy-duty-boots', ...suggestedItemIds.filter(x => x !== 'heavy-duty-boots')];
  }

  const niceNames = {
    'leftovers': 'Leftovers', 'rocky-helmet': 'Rocky Helmet', 'heavy-duty-boots': 'Heavy-Duty Boots',
    'choice-band': 'Choice Band', 'choice-specs': 'Choice Specs', 'choice-scarf': 'Choice Scarf',
    'life-orb': 'Life Orb', 'focus-sash': 'Focus Sash', 'assault-vest': 'Assault Vest', 'expert-belt': 'Expert Belt',
  };

  return {
    biomes,
    time,
    rarity: finalRarity,
    drops,
    bestBall,
    bestBallIcon,
    note: curated?.note || 'Use a aba Guias & Calculadoras para simular a chance exata de captura por Pokébola e ver rotas de EV.',
    build: {
      role,
      suggestedNature,
      suggestedEvs,
      suggestedItemIds,
      suggestedItems: suggestedItemIds.map(id => niceNames[id] || id).join(', '),
    },
  };
}

export function calculateRealStat(statName, base, iv = 31, ev = 0, level = 50, natureName = 'Serious') {
  const nat = NATURES.find(n => n.name === natureName) || NATURES[0];
  if (statName === 'hp') {
    if (base === 1) return 1;
    return Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100) + level + 10;
  }
  let val = Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100) + 5;
  if (nat.up === statName) val = Math.floor(val * 1.1);
  if (nat.down === statName) val = Math.floor(val * 0.9);
  return val;
}

export function calculateCatchChance({
  captureRate = 45,
  hpPct = 100,
  ballId = 'ultra-ball',
  status = 'none',
  turn = 1,
  isNightOrCave = false,
  isWater = false,
  alreadyCaught = false,
  targetTypes = [],
  targetWeight = 50,
  targetSpeed = 70,
  targetLevel = 30,
  playerLevel = 50,
}) {
  if (ballId === 'master-ball') return { chance: 100, mult: 255, avgBalls: 1 };

  let rate = captureRate;
  let mult = 1;

  switch (ballId) {
    case 'poke-ball': mult = 1; break;
    case 'great-ball': mult = 1.5; break;
    case 'ultra-ball': mult = 2; break;
    case 'quick-ball': mult = turn === 1 ? 5 : 1; break;
    case 'dusk-ball': mult = isNightOrCave ? 3 : 1; break;
    case 'timer-ball': mult = Math.min(4, 1 + (turn - 1) * 0.3); break;
    case 'net-ball': mult = (targetTypes.includes('water') || targetTypes.includes('bug')) ? 3.5 : 1; break;
    case 'dive-ball': mult = isWater ? 3.5 : 1; break;
    case 'repeat-ball': mult = alreadyCaught ? 3.5 : 1; break;
    case 'nest-ball': mult = targetLevel < 30 ? Math.max(1, (41 - targetLevel) / 10) : 1; break;
    case 'level-ball':
      if (playerLevel >= targetLevel * 4) mult = 8;
      else if (playerLevel >= targetLevel * 2) mult = 4;
      else if (playerLevel > targetLevel) mult = 2;
      else mult = 1;
      break;
    case 'heavy-ball':
      if (targetWeight >= 300) rate = Math.min(255, rate + 30);
      else if (targetWeight >= 200) rate = Math.min(255, rate + 20);
      else if (targetWeight < 100) rate = Math.max(1, rate - 20);
      mult = 1;
      break;
    case 'fast-ball': mult = targetSpeed >= 100 ? 4 : 1; break;
    case 'dream-ball': mult = status === 'sleep' ? 4 : 1; break;
    case 'moon-ball': mult = isNightOrCave ? 4 : 1; break;
    case 'gigaton-ball': mult = 2.5; break;
    default: mult = 1;
  }

  const statusBonus = status === 'sleep' ? 2.5 : status === 'paralyze' ? 1.5 : 1;
  const hpFactor = (3 * 100 - 2 * Math.max(1, hpPct)) / (3 * 100);
  const a = hpFactor * rate * mult * statusBonus;

  if (a >= 255) return { chance: 100, mult: Number(mult.toFixed(1)), avgBalls: 1 };
  const shakeProb = Math.pow(a / 255, 0.1875);
  const p = Math.min(1, Math.max(0.001, Math.pow(shakeProb, 4)));
  const pct = Math.min(99.9, p * 100);
  const avgBalls = Math.max(1, Math.ceil(1 / p));
  return { chance: Number(pct.toFixed(1)), mult: Number(mult.toFixed(1)), avgBalls };
}
