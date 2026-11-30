// Dados completos: Gerações (1-9), 18 Tipos em PT-BR (cores editoriais de alto contraste) e Matriz Oficial de Efetividade

export const GENERATIONS = [
  { id: 0, label: 'Todas', short: 'ALL', region: '1.025', start: 1, end: 1025 },
  { id: 1, label: 'I · Kanto', short: 'G1', region: 'Kanto', start: 1, end: 151 },
  { id: 2, label: 'II · Johto', short: 'G2', region: 'Johto', start: 152, end: 251 },
  { id: 3, label: 'III · Hoenn', short: 'G3', region: 'Hoenn', start: 252, end: 386 },
  { id: 4, label: 'IV · Sinnoh', short: 'G4', region: 'Sinnoh', start: 387, end: 493 },
  { id: 5, label: 'V · Unova', short: 'G5', region: 'Unova', start: 494, end: 649 },
  { id: 6, label: 'VI · Kalos', short: 'G6', region: 'Kalos', start: 650, end: 721 },
  { id: 7, label: 'VII · Alola', short: 'G7', region: 'Alola', start: 722, end: 809 },
  { id: 8, label: 'VIII · Galar', short: 'G8', region: 'Galar', start: 810, end: 905 },
  { id: 9, label: 'IX · Paldea', short: 'G9', region: 'Paldea', start: 906, end: 1025 },
];

export const TYPES = {
  normal:   { pt: 'Normal',    color: '#7A7972', soft: '#EFECE5', border: '#CBC5B8' },
  fire:     { pt: 'Fogo',      color: '#D94B27', soft: '#FAEBE6', border: '#EBB9AA' },
  water:    { pt: 'Água',      color: '#2569C2', soft: '#E8F0FA', border: '#B2CBEB' },
  grass:    { pt: 'Planta',    color: '#2E8B46', soft: '#E8F4EB', border: '#AED6B8' },
  electric: { pt: 'Elétrico',  color: '#B88200', soft: '#FBF3DD', border: '#E8CE8B' },
  ice:      { pt: 'Gelo',      color: '#298BA8', soft: '#E7F4F8', border: '#AED8E4' },
  fighting: { pt: 'Lutador',   color: '#B8292F', soft: '#F8E8E9', border: '#E6B2B5' },
  poison:   { pt: 'Venenoso',  color: '#82389E', soft: '#F3EAF7', border: '#D4B4E0' },
  ground:   { pt: 'Terrestre', color: '#A36629', soft: '#F5EFE7', border: '#DEC2A6' },
  flying:   { pt: 'Voador',    color: '#536FD1', soft: '#ECEFFA', border: '#BDC9EE' },
  psychic:  { pt: 'Psíquico',  color: '#C73873', soft: '#F9EAF0', border: '#E8B3C8' },
  bug:      { pt: 'Inseto',    color: '#6A8F17', soft: '#F0F5E6', border: '#C9DA9E' },
  rock:     { pt: 'Pedra',     color: '#8A733E', soft: '#F3EFE6', border: '#D5C9AC' },
  ghost:    { pt: 'Fantasma',  color: '#59429E', soft: '#EEEBF7', border: '#C5BBE0' },
  dragon:   { pt: 'Dragão',    color: '#4338B8', soft: '#ECEAFA', border: '#BCB6EA' },
  dark:     { pt: 'Sombrio',   color: '#3F3A36', soft: '#ECEAE7', border: '#C4BEB7' },
  steel:    { pt: 'Metálico',  color: '#546675', soft: '#EBF0F3', border: '#BDCAD4' },
  fairy:    { pt: 'Fada',      color: '#C95489', soft: '#F9ECF2', border: '#E8BBD0' },
};

export const TYPE_LIST = Object.keys(TYPES);

export const STAT_META = {
  hp:                { short: 'HP',  label: 'HP',         color: '#2E8B46' },
  attack:            { short: 'ATK', label: 'Ataque',     color: '#D94B27' },
  defense:           { short: 'DEF', label: 'Defesa',     color: '#C48A00' },
  'special-attack':  { short: 'SpA', label: 'Atq. Esp.',  color: '#2569C2' },
  'special-defense': { short: 'SpD', label: 'Def. Esp.',  color: '#6B48B8' },
  speed:             { short: 'SPE', label: 'Velocidade', color: '#C73873' },
};

export const TYPE_CHART = {
  normal:   { rock: 0.5, ghost: 0, steel: 0.5 },
  fire:     { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water:    { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  grass:    { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  ice:      { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison:   { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground:   { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying:   { electric: 0.5, grass: 2, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic:  { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug:      { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock:     { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost:    { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon:   { dragon: 2, steel: 0.5, fairy: 0 },
  dark:     { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel:    { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy:    { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 },
};

export function getGenerationById(id) {
  for (let i = 1; i < GENERATIONS.length; i++) {
    if (id >= GENERATIONS[i].start && id <= GENERATIONS[i].end) {
      return GENERATIONS[i];
    }
  }
  return GENERATIONS[1];
}

export function getMultiplier(attackType, defenseTypes) {
  const row = TYPE_CHART[attackType] || {};
  return defenseTypes.reduce((acc, def) => {
    const val = row[def] !== undefined ? row[def] : 1;
    return acc * val;
  }, 1);
}

export function getDefensiveMatchups(defenseTypes) {
  const groups = { x4: [], x2: [], x05: [], x025: [], x0: [] };
  for (const atk of TYPE_LIST) {
    const mult = getMultiplier(atk, defenseTypes);
    if (mult === 4) groups.x4.push(atk);
    else if (mult === 2) groups.x2.push(atk);
    else if (mult === 0.5) groups.x05.push(atk);
    else if (mult === 0.25) groups.x025.push(atk);
    else if (mult === 0) groups.x0.push(atk);
  }
  return groups;
}

export function getTeamAnalysis(teamPokemon) {
  const defense = {};
  const offenseCoverage = {};
  for (const t of TYPE_LIST) {
    defense[t] = { weak: 0, resist: 0, immune: 0 };
    offenseCoverage[t] = 0;
  }

  for (const p of teamPokemon) {
    const pTypes = p.types;
    for (const atk of TYPE_LIST) {
      const m = getMultiplier(atk, pTypes);
      if (m > 1) defense[atk].weak++;
      else if (m === 0) defense[atk].immune++;
      else if (m < 1) defense[atk].resist++;
    }
    for (const def of TYPE_LIST) {
      const best = Math.max(...pTypes.map(pt => getMultiplier(pt, [def])));
      if (best > 1) offenseCoverage[def]++;
    }
  }

  const criticalWeaknesses = TYPE_LIST.filter(
    t => defense[t].weak >= 2 && defense[t].weak > defense[t].resist + defense[t].immune
  ).sort((a, b) => defense[b].weak - defense[a].weak);

  const uncoveredTypes = TYPE_LIST.filter(t => offenseCoverage[t] === 0);
  const coveredCount = TYPE_LIST.length - uncoveredTypes.length;

  const statAvg = {
    hp: 0, attack: 0, defense: 0,
    'special-attack': 0, 'special-defense': 0, speed: 0, total: 0,
  };
  if (teamPokemon.length > 0) {
    for (const p of teamPokemon) {
      for (const s of p.stats) {
        statAvg[s.name] = (statAvg[s.name] || 0) + s.value;
      }
      statAvg.total += p.bst;
    }
    for (const k of Object.keys(statAvg)) {
      statAvg[k] = Math.round(statAvg[k] / teamPokemon.length);
    }
  }

  return { defense, offenseCoverage, criticalWeaknesses, uncoveredTypes, coveredCount, statAvg };
}

export function getHeadToHead(pokeA, pokeB) {
  const aBest = Math.max(...pokeA.types.map(t => getMultiplier(t, pokeB.types)));
  const bBest = Math.max(...pokeB.types.map(t => getMultiplier(t, pokeA.types)));
  return { aBest, bBest };
}

export function formatPokemonName(raw) {
  if (!raw) return '';
  const special = {
    'nidoran-f': 'Nidoran ♀',
    'nidoran-m': 'Nidoran ♂',
    'mr-mime': 'Mr. Mime',
    'mr-rime': 'Mr. Rime',
    'mime-jr': 'Mime Jr.',
    'ho-oh': 'Ho-Oh',
    'porygon-z': 'Porygon-Z',
    'type-null': 'Type: Null',
    'jangmo-o': 'Jangmo-o',
    'hakamo-o': 'Hakamo-o',
    'kommo-o': 'Kommo-o',
    'tapu-koko': 'Tapu Koko',
    'tapu-lele': 'Tapu Lele',
    'tapu-bulu': 'Tapu Bulu',
    'tapu-fini': 'Tapu Fini',
    'wo-chien': 'Wo-Chien',
    'chien-pao': 'Chien-Pao',
    'ting-lu': 'Ting-Lu',
    'chi-yu': 'Chi-Yu',
    'farfetchd': "Farfetch'd",
    'sirfetchd': "Sirfetch'd",
    'flabebe': 'Flabébé',
  };
  if (special[raw]) return special[raw];
  return raw
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function formatId(id) {
  return `No.${String(id).padStart(4, '0')}`;
}

export function formatEvoTrigger(details) {
  if (!details || details.length === 0) return '';
  const d = details[0];
  const parts = [];
  if (d.min_level) parts.push(`Nv. ${d.min_level}`);
  if (d.item) parts.push(formatPokemonName(d.item.name));
  if (d.held_item) parts.push(`Item: ${formatPokemonName(d.held_item.name)}`);
  if (d.min_happiness) parts.push(`Amizade ${d.min_happiness}+`);
  if (d.min_affection) parts.push('Afeto');
  if (d.time_of_day) parts.push(d.time_of_day === 'day' ? 'Dia' : 'Noite');
  if (d.known_move) parts.push(formatPokemonName(d.known_move.name));
  if (d.known_move_type) parts.push(`Golpe ${TYPES[d.known_move_type.name]?.pt || d.known_move_type.name}`);
  if (d.trigger?.name === 'trade') parts.unshift('Troca');
  if (d.needs_overworld_rain) parts.push('Chuva');
  if (parts.length === 0) {
    if (d.trigger?.name === 'use-item') return 'Usar item';
    if (d.trigger?.name === 'level-up') return 'Subir nível';
    return 'Especial';
  }
  return parts.join(' / ');
}
