// Cliente PokéAPI com cache em memória e carregamento rápido para todos os 1.025 Pokémon

import { getGenerationById, formatPokemonName } from './data.js';

const BASE = 'https://pokeapi.co/api/v2';

const pokemonCache = new Map();
const speciesCache = new Map();
const evoCache = new Map();
const typeIdCache = new Map();
const abilityCache = new Map();

let allIndexPromise = null;

export function getArtworkUrl(id, shiny = false) {
  if (shiny) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${id}.png`;
  }
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function getSpriteFallbackUrl(id, shiny = false) {
  if (shiny) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/${id}.png`;
  }
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function getCryUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`;
}

export async function fetchAllPokemonIndex() {
  if (!allIndexPromise) {
    allIndexPromise = fetch(`${BASE}/pokemon?limit=1025&offset=0`)
      .then(r => {
        if (!r.ok) throw new Error('Falha ao carregar lista da PokéAPI');
        return r.json();
      })
      .then(data =>
        data.results.map(item => {
          const id = Number(item.url.replace(/\/$/, '').split('/').pop());
          const gen = getGenerationById(id);
          return {
            id,
            rawName: item.name,
            name: formatPokemonName(item.name),
            genId: gen.id,
            region: gen.region,
          };
        })
      );
  }
  return allIndexPromise;
}

export async function fetchTypePokemonIds(typeName) {
  if (typeIdCache.has(typeName)) return typeIdCache.get(typeName);
  const res = await fetch(`${BASE}/type/${typeName}`);
  if (!res.ok) throw new Error(`Erro ao carregar tipo ${typeName}`);
  const data = await res.json();
  const ids = new Set();
  for (const entry of data.pokemon) {
    const id = Number(entry.pokemon.url.replace(/\/$/, '').split('/').pop());
    if (id >= 1 && id <= 1025) ids.add(id);
  }
  typeIdCache.set(typeName, ids);
  return ids;
}

export async function fetchPokemonDetail(idOrName) {
  const key = String(idOrName).toLowerCase();
  if (pokemonCache.has(key)) return pokemonCache.get(key);

  const res = await fetch(`${BASE}/pokemon/${key}`);
  if (!res.ok) throw new Error(`Pokémon ${key} não encontrado`);
  const d = await res.json();

  const stats = d.stats.map(s => ({
    name: s.stat.name,
    value: s.base_stat,
    effort: s.effort || 0,
  }));
  const bst = stats.reduce((sum, s) => sum + s.value, 0);
  const evYield = stats.filter(s => s.effort > 0).map(s => ({ stat: s.name, effort: s.effort }));

  const normalized = {
    id: d.id,
    rawName: d.name,
    name: formatPokemonName(d.name),
    gen: getGenerationById(d.id),
    types: d.types.sort((a, b) => a.slot - b.slot).map(t => t.type.name),
    height: d.height / 10, // metros
    weight: d.weight / 10, // kg
    baseExp: d.base_experience || 0,
    stats,
    evYield,
    bst,
    abilities: d.abilities.map(a => ({
      rawName: a.ability.name,
      name: formatPokemonName(a.ability.name),
      isHidden: a.is_hidden,
      url: a.ability.url,
    })),
    moves: d.moves.map(m => {
      const vg = m.version_group_details[m.version_group_details.length - 1] || {};
      return {
        rawName: m.move.name,
        name: formatPokemonName(m.move.name),
        method: vg.move_learn_method?.name || 'other',
        level: vg.level_learned_at || 0,
      };
    }),
    artwork: d.sprites?.other?.['official-artwork']?.front_default || getArtworkUrl(d.id, false),
    artworkShiny: d.sprites?.other?.['official-artwork']?.front_shiny || getArtworkUrl(d.id, true),
    sprite: d.sprites?.front_default || getSpriteFallbackUrl(d.id, false),
    spriteShiny: d.sprites?.front_shiny || getSpriteFallbackUrl(d.id, true),
    cryLatest: d.cries?.latest || getCryUrl(d.id),
    cryLegacy: d.cries?.legacy || null,
    speciesUrl: d.species?.url || `${BASE}/pokemon-species/${d.id}/`,
  };

  pokemonCache.set(String(d.id), normalized);
  pokemonCache.set(d.name.toLowerCase(), normalized);
  return normalized;
}

export async function fetchPokemonBatch(ids) {
  const results = await Promise.all(
    ids.map(id => fetchPokemonDetail(id).catch(() => null))
  );
  return results.filter(Boolean);
}

export async function fetchSpeciesAndEvolution(pokemon) {
  let species = speciesCache.get(pokemon.id);
  if (!species) {
    const res = await fetch(pokemon.speciesUrl);
    if (!res.ok) throw new Error('Erro ao carregar espécie');
    const s = await res.json();

    // Escolher melhor flavor text (prioriza PT se existir, senão EN mais recente)
    const flavors = s.flavor_text_entries || [];
    const pickFlavor =
      flavors.slice().reverse().find(f => f.language.name === 'pt-BR' || f.language.name === 'pt') ||
      flavors.slice().reverse().find(f => f.language.name === 'en');

    const description = pickFlavor
      ? pickFlavor.flavor_text.replace(/[\n\f\r]+/g, ' ').replace(/\s+/g, ' ').trim()
      : 'Sem descrição registrada na Pokédex.';

    const genusEntry =
      (s.genera || []).find(g => g.language.name === 'pt-BR' || g.language.name === 'pt') ||
      (s.genera || []).find(g => g.language.name === 'en');

    species = {
      description,
      genus: genusEntry?.genus || 'Pokémon',
      captureRate: s.capture_rate,
      baseHappiness: s.base_happiness,
      genderRate: s.gender_rate, // -1 sem gênero, 0..8 oitavos fêmea
      isLegendary: s.is_legendary,
      isMythical: s.is_mythical,
      isBaby: s.is_baby,
      habitat: s.habitat?.name ? formatPokemonName(s.habitat.name) : null,
      evoChainUrl: s.evolution_chain?.url || null,
    };
    speciesCache.set(pokemon.id, species);
  }

  let evolutionTree = null;
  if (species.evoChainUrl) {
    if (evoCache.has(species.evoChainUrl)) {
      evolutionTree = evoCache.get(species.evoChainUrl);
    } else {
      const r = await fetch(species.evoChainUrl);
      if (r.ok) {
        const evoData = await r.json();
        const parseNode = node => {
          const spId = Number(node.species.url.replace(/\/$/, '').split('/').pop());
          return {
            id: spId,
            rawName: node.species.name,
            name: formatPokemonName(node.species.name),
            artwork: getArtworkUrl(spId, false),
            details: node.evolution_details || [],
            evolvesTo: (node.evolves_to || []).map(parseNode),
          };
        };
        evolutionTree = parseNode(evoData.chain);
        evoCache.set(species.evoChainUrl, evolutionTree);
      }
    }
  }

  return { species, evolutionTree };
}

export async function fetchAbilityDescription(abilityUrl) {
  if (abilityCache.has(abilityUrl)) return abilityCache.get(abilityUrl);
  try {
    const res = await fetch(abilityUrl);
    if (!res.ok) return '';
    const d = await res.json();
    const eff =
      (d.effect_entries || []).find(e => e.language.name === 'en') ||
      (d.flavor_text_entries || []).slice().reverse().find(e => e.language.name === 'en');
    const txt = (eff?.short_effect || eff?.flavor_text || '').replace(/\s+/g, ' ').trim();
    abilityCache.set(abilityUrl, txt);
    return txt;
  } catch {
    return '';
  }
}

let activeAudio = null;

export function playPokemonCry(latestUrl, legacyUrl) {
  return new Promise(resolve => {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio = null;
    }
    const audio = new Audio(latestUrl);
    audio.volume = 0.55;
    activeAudio = audio;
    audio.onended = () => resolve(true);
    audio.onerror = () => {
      if (legacyUrl && legacyUrl !== latestUrl) {
        const fb = new Audio(legacyUrl);
        fb.volume = 0.55;
        activeAudio = fb;
        fb.onended = () => resolve(true);
        fb.onerror = () => resolve(false);
        fb.play().catch(() => resolve(false));
      } else {
        resolve(false);
      }
    };
    audio.play().catch(() => resolve(false));
  });
}

const itemApiCache = new Map();
export async function fetchPokeApiItem(query) {
  const slug = String(query || '').trim().toLowerCase().replace(/\s+/g, '-');
  if (!slug) return null;
  if (itemApiCache.has(slug)) return itemApiCache.get(slug);
  try {
    const res = await fetch(`${BASE}/item/${encodeURIComponent(slug)}`);
    if (!res.ok) return null;
    const d = await res.json();
    const eff =
      (d.effect_entries || []).find(e => e.language.name === 'en') ||
      (d.flavor_text_entries || []).slice().reverse().find(e => e.language.name === 'en');
    const item = {
      id: d.name,
      name: formatPokemonName(d.name),
      category: formatPokemonName(d.category?.name || 'item'),
      cost: d.cost || 0,
      sprite: d.sprites?.default || '',
      effect: (eff?.short_effect || eff?.effect || eff?.flavor_text || 'Sem descrição detalhada.').replace(/\s+/g, ' ').trim(),
    };
    itemApiCache.set(slug, item);
    return item;
  } catch {
    return null;
  }
}
