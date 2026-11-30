// Zukan — Wiki Completa de Itens & Crafting + Guias e Calculadoras (Cobblemon & Pixelmon)

import { STAT_META, TYPES, TYPE_LIST, getDefensiveMatchups, formatId } from './data.js';
import { fetchPokeApiItem, fetchPokemonDetail, fetchSpeciesAndEvolution, getArtworkUrl } from './api.js';
import { ICONS } from './icons.js';
import {
  EV_GUIDE,
  ITEM_CATEGORIES,
  MINECRAFT_BIOMES,
  NATURES,
  POKEBALLS_CALC,
  WIKI_ITEMS,
  calculateCatchChance,
  getItemIconUrl,
  getPokemonModGuide,
} from './mod_data.js';

// ---------- ESTADO INTERNO DAS ABAS WIKI ----------
export const wikiState = {
  modFocus: localStorage.getItem('zukan_mod_focus') || 'both', // 'both' | 'cobblemon' | 'pixelmon'
  cachedIndex: [],
  itemCategory: 'all',
  itemSearch: '',
  apiItemResult: null,
  apiItemLoading: false,
  guideSubtab: 'catch', // 'catch' | 'natures' | 'evs' | 'types' | 'biomes'
  // Calculadora de Captura
  catchTarget: null,
  catchSpecies: null,
  catchOpts: {
    hpPct: 1,
    status: 'sleep',
    turn: 1,
    isNightOrCave: false,
    isWater: false,
    alreadyCaught: false,
    targetLevel: 35,
    playerLevel: 60,
  },
  // Naturezas filtro
  natureUpFilter: 'all',
  // EV calc
  evCalc: { baseYield: 1, powerItem: true, pokerus: false },
  // Matriz de tipos (1 ou 2 tipos)
  typeDef1: 'dragon',
  typeDef2: 'ground',
};

function typeChip(typeName) {
  const t = TYPES[typeName] || TYPES.normal;
  return `<span class="type-stamp" style="--t-color:${t.color};--t-soft:${t.soft};--t-border:${t.border}">${t.pt}</span>`;
}

function itemIconImg(slugOrName, cls = 'item-px-icon', title = '') {
  const url = getItemIconUrl(slugOrName);
  if (!url) return '';
  const safeTitle = (title || String(slugOrName).replace(/-/g, ' ')).replace(/"/g, '&quot;');
  return `<img src="${url}" alt="${safeTitle}" title="${safeTitle}" class="${cls}" loading="lazy" />`;
}

// ==================== 1. ABA ITENS & CRAFTING ====================
let itemsShellMounted = false;

export function renderItemsView() {
  const host = document.getElementById('items-stage');
  if (!host) return;

  // Monta a barra de busca/filtros apenas uma vez (evita perder foco/acentos ao digitar!)
  if (!itemsShellMounted || !document.getElementById('wiki-item-search')) {
    itemsShellMounted = true;
    host.innerHTML = `
      <div class="filter-sheet">
        <div class="filter-row-main">
          <div class="search-field">
            <span class="field-ico">${ICONS.search}</span>
            <input
              type="text"
              id="wiki-item-search"
              value="${wikiState.itemSearch.replace(/"/g, '&quot;')}"
              placeholder="Buscar item, receita, Pokébola ou Pokémon (ex: Choice Scarf, Linking Cord, Dusk Ball)..."
              autocomplete="off"
            />
            <button class="field-clear ${wikiState.itemSearch ? '' : 'hidden'}" id="wiki-item-clear" title="Limpar busca" aria-label="Limpar busca">
              ${ICONS.close}
            </button>
          </div>
          <button class="tactile-btn primary" id="btn-search-pokeapi-item">Buscar na PokéAPI</button>
        </div>
        <div class="filter-row-gens">
          <span class="row-tag">CAT</span>
          <div class="gen-strip" id="wiki-item-cats"></div>
        </div>
      </div>
      <div id="wiki-api-slot"></div>
      <div id="wiki-items-results"></div>
    `;

    const input = document.getElementById('wiki-item-search');
    const clearBtn = document.getElementById('wiki-item-clear');
    input.addEventListener('input', e => {
      wikiState.itemSearch = e.target.value;
      clearBtn.classList.toggle('hidden', !wikiState.itemSearch.trim());
      updateItemsResultsOnly();
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') triggerPokeApiItemLookup();
    });
    clearBtn.addEventListener('click', () => {
      wikiState.itemSearch = '';
      wikiState.apiItemResult = null;
      input.value = '';
      clearBtn.classList.add('hidden');
      updateItemsResultsOnly();
      input.focus();
    });
    document.getElementById('btn-search-pokeapi-item').addEventListener('click', triggerPokeApiItemLookup);
  }

  // Atualiza pílulas de categoria
  const catsEl = document.getElementById('wiki-item-cats');
  if (catsEl) {
    catsEl.innerHTML = ITEM_CATEGORIES.map(c => `
      <button class="gen-btn ${wikiState.itemCategory === c.id ? 'active' : ''}" data-item-cat="${c.id}">
        ${c.label}
      </button>
    `).join('');
    catsEl.querySelectorAll('[data-item-cat]').forEach(btn => {
      btn.onclick = () => {
        wikiState.itemCategory = btn.dataset.itemCat;
        renderItemsView();
      };
    });
  }

  updateItemsResultsOnly();
}

function updateItemsResultsOnly() {
  const apiSlot = document.getElementById('wiki-api-slot');
  const resultsEl = document.getElementById('wiki-items-results');
  if (!apiSlot || !resultsEl) return;

  if (wikiState.apiItemLoading) {
    apiSlot.innerHTML = `<div class="wiki-api-result"><span class="mono-meta">Consultando item na PokéAPI...</span></div>`;
  } else if (wikiState.apiItemResult) {
    apiSlot.innerHTML = wikiState.apiItemResult.notFound
      ? `<div class="wiki-api-result"><span class="mono-meta">Nenhum item oficial encontrado com "${wikiState.apiItemResult.query}". Dica: use o nome em inglês (ex: rocky-helmet, leftovers, fire-stone).</span></div>`
      : `<div class="wiki-api-result found">
          ${wikiState.apiItemResult.sprite ? `<img src="${wikiState.apiItemResult.sprite}" alt="${wikiState.apiItemResult.name}" class="api-item-sprite" />` : ''}
          <div>
            <div class="mono-meta">POKEAPI · ${wikiState.apiItemResult.category.toUpperCase()} · CUSTO ${wikiState.apiItemResult.cost}</div>
            <h4>${wikiState.apiItemResult.name}</h4>
            <p>${wikiState.apiItemResult.effect}</p>
          </div>
        </div>`;
  } else {
    apiSlot.innerHTML = '';
  }

  const q = wikiState.itemSearch.trim().toLowerCase();
  const list = WIKI_ITEMS.filter(item => {
    if (wikiState.itemCategory !== 'all' && item.category !== wikiState.itemCategory) return false;
    if (wikiState.modFocus !== 'both' && item.mod !== 'both' && item.mod !== wikiState.modFocus) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.effect.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q) ||
      (item.cobblemon || '').toLowerCase().includes(q) ||
      (item.pixelmon || '').toLowerCase().includes(q) ||
      (item.bestOn || '').toLowerCase().includes(q)
    );
  });

  const modLabel = wikiState.modFocus === 'both' ? 'Cobblemon + Pixelmon' : wikiState.modFocus.toUpperCase();
  const cardsHtml = list.length === 0
    ? `<div class="empty-state"><h3>Nenhum item encontrado na guia local</h3><p>Clique em "Buscar na PokéAPI" para pesquisar entre mais de 2.000 itens oficiais.</p></div>`
    : `<div class="wiki-items-grid">${list.map(renderItemCard).join('')}</div>`;

  resultsEl.innerHTML = `
    <div class="mono-meta" style="margin:12px 0 10px;">${list.length} verbetes no catálogo · Modo: ${modLabel}</div>
    ${cardsHtml}
  `;
}

async function triggerPokeApiItemLookup() {
  const q = wikiState.itemSearch.trim();
  if (!q) return;
  wikiState.apiItemLoading = true;
  updateItemsResultsOnly();
  const res = await fetchPokeApiItem(q);
  wikiState.apiItemLoading = false;
  wikiState.apiItemResult = res || { notFound: true, query: q };
  updateItemsResultsOnly();
}

function renderItemCard(item) {
  const showCobble = wikiState.modFocus === 'both' || wikiState.modFocus === 'cobblemon';
  const showPixel = wikiState.modFocus === 'both' || wikiState.modFocus === 'pixelmon';

  const mainIcon = itemIconImg(item.icon || item.id, 'item-px-icon lg', item.name);
  const subStrip = item.subIcons && item.subIcons.length
    ? `<div class="sub-icons-strip">
        ${item.subIcons.map(sid => `
          <span class="sub-icon-slot" title="${sid.replace(/-/g, ' ')}">
            ${itemIconImg(sid, 'item-px-icon sm', sid.replace(/-/g, ' '))}
          </span>
        `).join('')}
      </div>`
    : '';

  const recipeHtml = item.recipe
    ? `<div class="craft-box">
        <div class="mono-meta" style="margin-bottom:6px;">${item.recipeLabel || 'Bancada 3x3'}</div>
        <div class="craft-grid">
          ${item.recipe.map(cell => {
            if (!cell) return `<div class="craft-cell"></div>`;
            const cIcon = itemIconImg(cell, 'item-px-icon craft', cell);
            return `<div class="craft-cell filled" title="${cell}">${cIcon}<span>${cell}</span></div>`;
          }).join('')}
        </div>
      </div>`
    : '';

  return `
    <article class="wiki-card">
      <div class="wiki-card-head">
        <div class="wiki-title-with-icon">
          ${mainIcon ? `<span class="item-icon-frame">${mainIcon}</span>` : ''}
          <div>
            <h3>${item.name}</h3>
            <span class="mod-pill">${item.tag}</span>
          </div>
        </div>
      </div>
      ${subStrip}
      <p class="wiki-effect">${item.effect}</p>
      ${item.bestOn ? `<div class="wiki-meta-line"><strong>Indicado para:</strong> ${item.bestOn}</div>` : ''}
      <div class="mod-compare-rows">
        ${showCobble ? `<div class="mod-row cobble"><strong>Cobblemon</strong><span>${item.cobblemon}</span></div>` : ''}
        ${showPixel ? `<div class="mod-row pixel"><strong>Pixelmon</strong><span>${item.pixelmon}</span></div>` : ''}
      </div>
      ${recipeHtml}
    </article>
  `;
}

// ==================== 2. ABA GUIAS & CALCULADORAS ====================
export async function openCatchCalculatorFor(pokemonId, switchTabFn) {
  try {
    const p = await fetchPokemonDetail(pokemonId);
    const { species } = await fetchSpeciesAndEvolution(p);
    wikiState.catchTarget = p;
    wikiState.catchSpecies = species;
    wikiState.guideSubtab = 'catch';
    if (switchTabFn) switchTabFn('guides');
    else await renderGuidesView(wikiState.cachedIndex);
  } catch (_) {}
}

export async function renderGuidesView(allIndex = []) {
  if (allIndex && allIndex.length) wikiState.cachedIndex = allIndex;
  const idxList = wikiState.cachedIndex;
  const host = document.getElementById('guides-stage');
  if (!host) return;

  const tabs = [
    { id: 'catch', label: 'Calculadora de Captura' },
    { id: 'natures', label: 'Naturezas & Mints' },
    { id: 'evs', label: 'Guia de EV Training' },
    { id: 'types', label: 'Matriz de Tipos' },
    { id: 'biomes', label: 'Biomas do Minecraft' },
  ];

  const subnav = `
    <div class="subtab-strip">
      ${tabs.map(t => `<button class="subtab-btn ${wikiState.guideSubtab === t.id ? 'active' : ''}" data-guide-tab="${t.id}">${t.label}</button>`).join('')}
    </div>
  `;

  let bodyHtml = '';
  if (wikiState.guideSubtab === 'catch') {
    if (!wikiState.catchTarget) {
      host.innerHTML = `${subnav}<div class="ledger-panel"><span class="mono-meta">Carregando calculadora de captura...</span></div>`;
      try {
        wikiState.catchTarget = await fetchPokemonDetail(376); // Metagross
        const { species } = await fetchSpeciesAndEvolution(wikiState.catchTarget);
        wikiState.catchSpecies = species;
      } catch (err) {
        host.innerHTML = `${subnav}<div class="empty-state"><h3>Erro ao carregar Pokémon alvo</h3><p>${err.message}</p></div>`;
        return;
      }
    }
    bodyHtml = renderCatchCalcHTML();
  } else if (wikiState.guideSubtab === 'natures') {
    bodyHtml = renderNaturesHTML();
  } else if (wikiState.guideSubtab === 'evs') {
    bodyHtml = renderEvGuideHTML();
  } else if (wikiState.guideSubtab === 'types') {
    bodyHtml = renderTypeMatrixHTML();
  } else {
    bodyHtml = renderBiomesHTML();
  }

  host.innerHTML = `${subnav}<div class="guide-body">${bodyHtml}</div>`;

  host.querySelectorAll('[data-guide-tab]').forEach(btn => {
    btn.onclick = () => {
      wikiState.guideSubtab = btn.dataset.guideTab;
      renderGuidesView(idxList);
    };
  });

  bindGuideEvents(idxList);
}

function buildCatchRankingHTML() {
  const p = wikiState.catchTarget;
  const sp = wikiState.catchSpecies;
  const o = wikiState.catchOpts;
  const capRate = sp?.captureRate || 45;
  const speed = p.stats.find(s => s.name === 'speed')?.value || 50;

  const results = POKEBALLS_CALC
    .filter(b => wikiState.modFocus === 'both' || b.mod === 'both' || b.mod === wikiState.modFocus)
    .map(b => {
      const calc = calculateCatchChance({
        captureRate: capRate,
        hpPct: o.hpPct,
        ballId: b.id,
        status: o.status,
        turn: o.turn,
        isNightOrCave: o.isNightOrCave,
        isWater: o.isWater,
        alreadyCaught: o.alreadyCaught,
        targetTypes: p.types,
        targetWeight: p.weight,
        targetSpeed: speed,
        targetLevel: o.targetLevel,
        playerLevel: o.playerLevel,
      });
      return { ...b, ...calc };
    })
    .sort((a, b) => (a.id === 'master-ball' ? 1 : b.id === 'master-ball' ? -1 : b.chance - a.chance));

  return results.map((b, idx) => `
    <div class="ball-row ${idx === 0 ? 'top-pick' : ''}">
      <div class="ball-info-flex">
        <span class="item-icon-frame sm">${itemIconImg(b.id, 'item-px-icon sm', b.name)}</span>
        <div class="ball-info">
          <strong>${b.name}</strong> <span class="mono-meta">(${b.mult}x)</span>
          <div class="ball-cond">${b.cond}</div>
        </div>
      </div>
      <div class="ball-bar-col">
        <div class="ball-bar-track"><div class="ball-bar-fill" style="width:${b.chance}%"></div></div>
        <div class="ball-nums"><strong>${b.chance}%</strong> · ~${b.avgBalls} bola${b.avgBalls > 1 ? 's' : ''}</div>
      </div>
    </div>
  `).join('');
}

function renderCatchCalcHTML() {
  const p = wikiState.catchTarget;
  const sp = wikiState.catchSpecies;
  const o = wikiState.catchOpts;
  const capRate = sp?.captureRate || 45;
  const speed = p.stats.find(s => s.name === 'speed')?.value || 50;

  return `
    <div class="calc-layout">
      <div class="ledger-panel">
        <div class="calc-target-head">
          <img src="${getArtworkUrl(p.id, false)}" alt="${p.name}" class="calc-art" />
          <div>
            <span class="mono-meta">${formatId(p.id)} · CATCH RATE ${capRate}/255</span>
            <h3>${p.name}</h3>
            <div style="display:flex;gap:6px;margin-top:4px;">${p.types.map(typeChip).join('')}</div>
            <div class="mono-meta" style="margin-top:5px;">Peso: ${p.weight}kg · Speed Base: ${speed}</div>
          </div>
        </div>

        <div class="calc-picker">
          <label class="field-label">Trocar Pokémon alvo</label>
          <div class="autocomplete-wrap">
            <span class="field-ico">${ICONS.search}</span>
            <input type="text" id="catch-poke-search" placeholder="Digite nome ou número (ex: Rayquaza, Beldum, 150)..." autocomplete="off" />
            <div class="autocomplete-dropdown hidden" id="catch-poke-dropdown"></div>
          </div>
        </div>

        <div class="calc-controls">
          <div class="ctrl-row">
            <label>HP Restante: <strong id="lbl-hp-pct">${o.hpPct}%</strong></label>
            <input type="range" id="ctrl-hp" min="1" max="100" value="${o.hpPct}" />
            <div class="quick-chips">
              <button class="mini-chip" data-set-hp="100">100%</button>
              <button class="mini-chip" data-set-hp="25">25%</button>
              <button class="mini-chip" data-set-hp="1">1 HP (False Swipe)</button>
            </div>
          </div>

          <div class="ctrl-row">
            <label>Status do Alvo</label>
            <select id="ctrl-status" class="select-field full">
              <option value="none" ${o.status === 'none' ? 'selected' : ''}>Nenhum (1.0x)</option>
              <option value="paralyze" ${o.status === 'paralyze' ? 'selected' : ''}>Paralisado / Queimado / Veneno (1.5x)</option>
              <option value="sleep" ${o.status === 'sleep' ? 'selected' : ''}>Dormindo / Congelado (2.5x)</option>
            </select>
          </div>

          <div class="ctrl-grid-two">
            <div class="ctrl-row">
              <label>Turno atual</label>
              <input type="number" id="ctrl-turn" class="select-field full" min="1" max="30" value="${o.turn}" />
            </div>
            <div class="ctrl-row">
              <label>Nível Alvo / Seu Nível</label>
              <div style="display:flex;gap:6px;">
                <input type="number" id="ctrl-tlvl" class="select-field full" min="1" max="100" value="${o.targetLevel}" />
                <input type="number" id="ctrl-plvl" class="select-field full" min="1" max="100" value="${o.playerLevel}" />
              </div>
            </div>
          </div>

          <div class="ctrl-checks">
            <label class="check-pill"><input type="checkbox" id="ctrl-night" ${o.isNightOrCave ? 'checked' : ''} /> Noite ou Caverna (Dusk/Moon)</label>
            <label class="check-pill"><input type="checkbox" id="ctrl-water" ${o.isWater ? 'checked' : ''} /> Na Água / Pesca (Dive)</label>
            <label class="check-pill"><input type="checkbox" id="ctrl-caught" ${o.alreadyCaught ? 'checked' : ''} /> Já Capturado (Repeat)</label>
          </div>
        </div>
      </div>

      <div class="ledger-panel">
        <div class="panel-head-row">
          <h3>Ranking de Pokébolas</h3>
          <span class="mono-meta">Chance por arremesso</span>
        </div>
        <div class="ball-ranking-list" id="catch-ball-ranking">
          ${buildCatchRankingHTML()}
        </div>
      </div>
    </div>
  `;
}

function renderNaturesHTML() {
  const stats = ['attack', 'defense', 'special-attack', 'special-defense', 'speed'];
  const f = wikiState.natureUpFilter;
  const filtered = NATURES.filter(n => f === 'all' || (f === 'neutral' ? !n.up : n.up === f));

  return `
    <div class="ledger-panel">
      <div class="panel-head-row">
        <div>
          <h3>Tabela Completa de Naturezas &amp; Mints</h3>
          <p class="mono-meta">Cada Natureza dá +10% em um atributo e -10% em outro · Use Mints no Cobblemon/Pixelmon para alterar</p>
        </div>
        <div class="gen-strip">
          <button class="gen-btn ${f === 'all' ? 'active' : ''}" data-nat-filter="all">Todas (25)</button>
          ${stats.map(s => `<button class="gen-btn ${f === s ? 'active' : ''}" data-nat-filter="${s}">+ ${STAT_META[s].short}</button>`).join('')}
          <button class="gen-btn ${f === 'neutral' ? 'active' : ''}" data-nat-filter="neutral">Neutras</button>
        </div>
      </div>

      <div class="table-wrap">
        <table class="wiki-table">
          <thead>
            <tr>
              <th>Natureza / Mint</th>
              <th>Aumenta (+10%)</th>
              <th>Reduz (-10%)</th>
              <th>Sabor de Berry (Gosta / Odeia)</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(n => `
              <tr>
                <td><strong>${n.name}</strong> <span class="mono-meta">(${n.pt})</span></td>
                <td>${n.up ? `<span class="stat-pill up">+10% ${STAT_META[n.up].label}</span>` : '<span class="mono-meta">Nenhum</span>'}</td>
                <td>${n.down ? `<span class="stat-pill down">-10% ${STAT_META[n.down].label}</span>` : '<span class="mono-meta">Nenhum</span>'}</td>
                <td class="mono-meta">${n.flavor}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderEvGuideHTML() {
  const ec = wikiState.evCalc;
  const perBattle = (ec.baseYield + (ec.powerItem ? 8 : 0)) * (ec.pokerus ? 2 : 1);
  const battles252 = Math.ceil(252 / perBattle);

  return `
    <div class="ledger-panel" style="margin-bottom:16px;">
      <div class="panel-head-row">
        <div>
          <h3>Calculadora de Treino de EVs (Meta: 252 EVs)</h3>
          <p class="mono-meta">Máximo 252 por stat · 510 EVs totais por Pokémon (4 EVs = +1 ponto no Nv. 100)</p>
        </div>
        <div class="ev-result-badge">
          <span>+${perBattle} EVs/batalha</span>
          <strong>${battles252} batalhas</strong>
        </div>
      </div>
      <div class="ctrl-checks" style="margin-top:10px;">
        <label class="check-pill">EV base do alvo:
          <select id="ev-base-yield" class="select-field" style="margin-left:6px;height:32px;">
            <option value="1" ${ec.baseYield === 1 ? 'selected' : ''}>+1 EV (Comum)</option>
            <option value="2" ${ec.baseYield === 2 ? 'selected' : ''}>+2 EVs (Evolução média)</option>
            <option value="3" ${ec.baseYield === 3 ? 'selected' : ''}>+3 EVs (Estágio final)</option>
          </select>
        </label>
        <label class="check-pill"><input type="checkbox" id="ev-power-item" ${ec.powerItem ? 'checked' : ''} /> Power Item (+8 EVs)</label>
        <label class="check-pill"><input type="checkbox" id="ev-pokerus" ${ec.pokerus ? 'checked' : ''} /> Pokérus (2x)</label>
      </div>
    </div>

    <div class="wiki-items-grid">
      ${EV_GUIDE.map(row => `
        <article class="wiki-card">
          <div class="wiki-card-head">
            <div class="wiki-title-with-icon">
              <span class="item-icon-frame sm">${itemIconImg(row.powerIcon, 'item-px-icon sm', row.powerItem)}</span>
              <div>
                <h3>${row.label}</h3>
                <span class="mod-pill">${row.powerItem}</span>
              </div>
            </div>
          </div>
          <div class="ev-items-row">
            <span class="ev-item-chip">${itemIconImg(row.vitaminIcon, 'item-px-icon xs', row.vitamin)} <span>${row.vitamin}</span></span>
            <span class="ev-item-chip">${itemIconImg(row.berryIcon, 'item-px-icon xs', row.berry)} <span>${row.berry}</span></span>
          </div>
          <div class="mod-compare-rows">
            ${wikiState.modFocus !== 'pixelmon' ? `<div class="mod-row cobble"><strong>Cobblemon</strong><span>${row.cobblemonTargets}</span></div>` : ''}
            ${wikiState.modFocus !== 'cobblemon' ? `<div class="mod-row pixel"><strong>Pixelmon</strong><span>${row.pixelmonTargets}</span></div>` : ''}
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

function renderTypeMatrixHTML() {
  const defs = wikiState.typeDef2 && wikiState.typeDef2 !== wikiState.typeDef1
    ? [wikiState.typeDef1, wikiState.typeDef2]
    : [wikiState.typeDef1];
  const m = getDefensiveMatchups(defs);

  return `
    <div class="ledger-panel">
      <div class="panel-head-row">
        <div>
          <h3>Simulador de Efetividade de Tipos (1 ou 2 Tipos)</h3>
          <p class="mono-meta">Selecione a combinação defensiva para ver todas as fraquezas, resistências e imunidades</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <select id="type-sim-1" class="select-field">
            ${TYPE_LIST.map(t => `<option value="${t}" ${wikiState.typeDef1 === t ? 'selected' : ''}>Tipo 1: ${TYPES[t].pt}</option>`).join('')}
          </select>
          <select id="type-sim-2" class="select-field">
            <option value="">Tipo 2: Nenhum (Puro)</option>
            ${TYPE_LIST.map(t => `<option value="${t}" ${wikiState.typeDef2 === t ? 'selected' : ''}>Tipo 2: ${TYPES[t].pt}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="matchup-grid-pro">
        <div class="matchup-box weak">
          <div class="mono-meta">FRAQUEZA 4x</div>
          <div class="type-pile">${m.x4.length ? m.x4.map(typeChip).join('') : '<span class="mono-meta">Nenhuma</span>'}</div>
        </div>
        <div class="matchup-box weak">
          <div class="mono-meta">FRAQUEZA 2x</div>
          <div class="type-pile">${m.x2.length ? m.x2.map(typeChip).join('') : '<span class="mono-meta">Nenhuma</span>'}</div>
        </div>
        <div class="matchup-box resist">
          <div class="mono-meta">RESISTE 0.5x</div>
          <div class="type-pile">${m.x05.length ? m.x05.map(typeChip).join('') : '<span class="mono-meta">Nenhuma</span>'}</div>
        </div>
        <div class="matchup-box resist">
          <div class="mono-meta">RESISTE 0.25x</div>
          <div class="type-pile">${m.x025.length ? m.x025.map(typeChip).join('') : '<span class="mono-meta">Nenhuma</span>'}</div>
        </div>
        <div class="matchup-box immune">
          <div class="mono-meta">IMUNE 0x</div>
          <div class="type-pile">${m.x0.length ? m.x0.map(typeChip).join('') : '<span class="mono-meta">Nenhuma</span>'}</div>
        </div>
      </div>
    </div>
  `;
}

function renderBiomesHTML() {
  return `
    <div class="wiki-items-grid">
      ${MINECRAFT_BIOMES.map(b => `
        <article class="wiki-card">
          <div class="wiki-card-head">
            <h3>${b.name}</h3>
          </div>
          <div class="type-pile" style="margin-bottom:4px;">${b.types.map(typeChip).join('')}</div>
          <div class="wiki-meta-line"><strong>Espécies em destaque:</strong> ${b.notable}</div>
          <div class="mod-compare-rows">
            ${wikiState.modFocus !== 'pixelmon' ? `<div class="mod-row cobble"><strong>Cobblemon</strong><span>${b.cobblemonNote}</span></div>` : ''}
            ${wikiState.modFocus !== 'cobblemon' ? `<div class="mod-row pixel"><strong>Pixelmon</strong><span>${b.pixelmonNote}</span></div>` : ''}
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

function updateCatchRankingLive() {
  const rankEl = document.getElementById('catch-ball-ranking');
  const lbl = document.getElementById('lbl-hp-pct');
  if (lbl) lbl.textContent = `${wikiState.catchOpts.hpPct}%`;
  if (rankEl) rankEl.innerHTML = buildCatchRankingHTML();
}

function bindGuideEvents(allIndex) {
  if (wikiState.guideSubtab === 'catch') {
    // Slider suave sem destruir o DOM!
    const hpEl = document.getElementById('ctrl-hp');
    if (hpEl) {
      hpEl.oninput = () => {
        wikiState.catchOpts.hpPct = Number(hpEl.value);
        updateCatchRankingLive();
      };
    }
    document.querySelectorAll('[data-set-hp]').forEach(btn => {
      btn.onclick = () => {
        wikiState.catchOpts.hpPct = Number(btn.dataset.setHp);
        if (hpEl) hpEl.value = String(wikiState.catchOpts.hpPct);
        updateCatchRankingLive();
      };
    });
    const statusEl = document.getElementById('ctrl-status');
    if (statusEl) statusEl.onchange = () => { wikiState.catchOpts.status = statusEl.value; updateCatchRankingLive(); };
    const turnEl = document.getElementById('ctrl-turn');
    if (turnEl) turnEl.oninput = () => { wikiState.catchOpts.turn = Math.max(1, Number(turnEl.value) || 1); updateCatchRankingLive(); };
    const tlvl = document.getElementById('ctrl-tlvl');
    if (tlvl) tlvl.oninput = () => { wikiState.catchOpts.targetLevel = Math.max(1, Number(tlvl.value) || 1); updateCatchRankingLive(); };
    const plvl = document.getElementById('ctrl-plvl');
    if (plvl) plvl.oninput = () => { wikiState.catchOpts.playerLevel = Math.max(1, Number(plvl.value) || 1); updateCatchRankingLive(); };
    const nightEl = document.getElementById('ctrl-night');
    if (nightEl) nightEl.onchange = () => { wikiState.catchOpts.isNightOrCave = nightEl.checked; updateCatchRankingLive(); };
    const waterEl = document.getElementById('ctrl-water');
    if (waterEl) waterEl.onchange = () => { wikiState.catchOpts.isWater = waterEl.checked; updateCatchRankingLive(); };
    const caughtEl = document.getElementById('ctrl-caught');
    if (caughtEl) caughtEl.onchange = () => { wikiState.catchOpts.alreadyCaught = caughtEl.checked; updateCatchRankingLive(); };

    // Autocomplete de Pokémon alvo (usando cachedIndex sempre disponível!)
    const input = document.getElementById('catch-poke-search');
    const dd = document.getElementById('catch-poke-dropdown');
    if (input && dd) {
      input.oninput = () => {
        const list = wikiState.cachedIndex;
        const q = input.value.trim().toLowerCase();
        if (!q || !list.length) { dd.classList.add('hidden'); return; }
        const hits = list.filter(x => x.name.toLowerCase().includes(q) || String(x.id) === q).slice(0, 7);
        if (!hits.length) { dd.classList.add('hidden'); return; }
        dd.innerHTML = hits.map(h => `
          <button class="autocomplete-item" type="button" data-pick-catch="${h.id}">
            <img src="${getArtworkUrl(h.id, false)}" alt="" width="28" height="28" />
            <span>${h.name}</span>
            <span class="mono-meta">${formatId(h.id)}</span>
          </button>
        `).join('');
        dd.classList.remove('hidden');
        dd.querySelectorAll('[data-pick-catch]').forEach(b => {
          b.onclick = () => {
            dd.classList.add('hidden');
            openCatchCalculatorFor(Number(b.dataset.pickCatch));
          };
        });
      };
      input.onblur = () => setTimeout(() => dd.classList.add('hidden'), 180);
    }
  } else if (wikiState.guideSubtab === 'natures') {
    document.querySelectorAll('[data-nat-filter]').forEach(btn => {
      btn.onclick = () => {
        wikiState.natureUpFilter = btn.dataset.natFilter;
        renderGuidesView(allIndex);
      };
    });
  } else if (wikiState.guideSubtab === 'evs') {
    const by = document.getElementById('ev-base-yield');
    const pi = document.getElementById('ev-power-item');
    const pk = document.getElementById('ev-pokerus');
    if (by) by.onchange = () => { wikiState.evCalc.baseYield = Number(by.value); renderGuidesView(allIndex); };
    if (pi) pi.onchange = () => { wikiState.evCalc.powerItem = pi.checked; renderGuidesView(allIndex); };
    if (pk) pk.onchange = () => { wikiState.evCalc.pokerus = pk.checked; renderGuidesView(allIndex); };
  } else if (wikiState.guideSubtab === 'types') {
    const s1 = document.getElementById('type-sim-1');
    const s2 = document.getElementById('type-sim-2');
    if (s1) s1.onchange = () => { wikiState.typeDef1 = s1.value; renderGuidesView(allIndex); };
    if (s2) s2.onchange = () => { wikiState.typeDef2 = s2.value; renderGuidesView(allIndex); };
  }
}

// ==================== 3. PAINEL COBBLEMON & PIXELMON NO MODAL DO POKÉMON ====================
export function renderPokemonModSectionHTML(pokemon, species) {
  const guide = getPokemonModGuide(pokemon, species);
  const evText = (pokemon.evYield && pokemon.evYield.length)
    ? pokemon.evYield.map(e => `+${e.effort} ${STAT_META[e.stat]?.short || e.stat}`).join(' / ')
    : '+1 Stat';

  return `
    <div class="mod-guide-sheet">
      <div class="mod-guide-head">
        <div>
          <span class="mono-meta">WIKI MINECRAFT · COBBLEMON &amp; PIXELMON</span>
          <h4>Guia de Spawn, Drops &amp; Build Competitiva</h4>
        </div>
        <button class="tactile-btn primary" id="btn-modal-catch-sim" data-catch-id="${pokemon.id}">
          Simular Captura
        </button>
      </div>

      <div class="mod-guide-grid">
        <div class="mod-guide-cell">
          <span class="cell-k">BIOMAS DE SPAWN</span>
          <strong>${guide.biomes}</strong>
        </div>
        <div class="mod-guide-cell">
          <span class="cell-k">HORÁRIO / RARIDADE</span>
          <strong>${guide.time} · ${guide.rarity}</strong>
        </div>
        <div class="mod-guide-cell">
          <span class="cell-k">EV YIELD (AO DERROTAR)</span>
          <strong>${evText}</strong>
        </div>
        <div class="mod-guide-cell">
          <span class="cell-k">DROPS NO MINECRAFT</span>
          <strong>${guide.drops}</strong>
        </div>
        <div class="mod-guide-cell wide">
          <span class="cell-k">MELHOR POKÉBOLA</span>
          <div class="inline-icon-row">
            ${itemIconImg(guide.bestBallIcon, 'item-px-icon xs', guide.bestBall)}
            <strong>${guide.bestBall}</strong>
          </div>
        </div>
      </div>

      <div class="build-rec-box">
        <div class="mono-meta">BUILD RECOMENDADA · ${guide.build.role.toUpperCase()}</div>
        <div class="build-rec-cols">
          <div><span>Natureza / Mint:</span> <strong>${guide.build.suggestedNature}</strong></div>
          <div><span>EVs:</span> <strong>${guide.build.suggestedEvs}</strong></div>
          <div>
            <span>Held Items:</span>
            <div class="inline-icon-row" style="flex-wrap:wrap;margin-top:2px;">
              ${(guide.build.suggestedItemIds || []).map(iid => itemIconImg(iid, 'item-px-icon xs', iid)).join('')}
              <strong>${guide.build.suggestedItems}</strong>
            </div>
          </div>
        </div>
        <p class="build-note">${guide.note}</p>
      </div>
    </div>
  `;
}
