import {
  GENERATIONS,
  TYPES,
  TYPE_LIST,
  STAT_META,
  getDefensiveMatchups,
  getTeamAnalysis,
  getHeadToHead,
  formatId,
  formatEvoTrigger,
} from './data.js';

import {
  fetchAllPokemonIndex,
  fetchTypePokemonIds,
  fetchPokemonDetail,
  fetchPokemonBatch,
  fetchSpeciesAndEvolution,
  fetchAbilityDescription,
  getArtworkUrl,
  getSpriteFallbackUrl,
  playPokemonCry,
} from './api.js';

import { ICONS } from './icons.js';
import {
  wikiState,
  renderItemsView,
  renderGuidesView,
  renderPokemonModSectionHTML,
  openCatchCalculatorFor,
} from './wiki_tools.js';
import {
  teamPro,
  getActiveTeam,
  getActiveTeamIds,
  saveTeamsStore,
  togglePokemonInActiveTeam,
  renderTeamProView,
} from './team_pro.js';

// ==================== ESTADO GLOBAL ====================
const STORAGE_FAVS = 'pokeportal_favs_v1';
const STORAGE_TEAM = 'pokeportal_team_v1';
const STORAGE_QUIZ_BEST = 'pokeportal_quiz_best_v1';

const PAGE_SIZE = 24;

const state = {
  tab: 'pokedex',
  viewMode: 'grid', // 'grid' | 'list'
  allIndex: [],
  filteredIndex: [],
  page: 1,
  search: '',
  gen: 0,
  type: null,
  sort: 'id-asc',
  shinyGlobal: false,
  favsOnly: false,
  favorites: new Set(loadJSON(STORAGE_FAVS, [])),
  team: getActiveTeamIds().map(id => ({ id, shiny: false })),
  compareA: 6,
  compareB: 9,
  compareShinyA: false,
  compareShinyB: false,
  modalPokemonId: null,
  modalShiny: false,
  quiz: {
    gen: 0,
    score: 0,
    streak: 0,
    best: Number(localStorage.getItem(STORAGE_QUIZ_BEST) || 0),
    current: null,
    options: [],
    answered: false,
    chosenId: null,
    hints: { gen: false, types: false, cry: false },
  },
};

let renderSeq = 0;

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function hydrateStaticIcons() {
  document.querySelectorAll('[data-icon]').forEach(el => {
    const key = el.dataset.icon;
    if (ICONS[key]) el.innerHTML = ICONS[key];
  });
}

function saveFavorites() {
  localStorage.setItem(STORAGE_FAVS, JSON.stringify([...state.favorites]));
  document.getElementById('fav-count-pill').textContent = String(state.favorites.size);
}

function saveTeam() {
  state.team = getActiveTeamIds().map(id => ({ id, shiny: false }));
  document.getElementById('nav-team-count').textContent = `${state.team.length}/6`;
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.18s ease';
    setTimeout(() => el.remove(), 200);
  }, 2200);
}

function typeStampHTML(typeName, outline = false) {
  const t = TYPES[typeName] || TYPES.normal;
  return `<span class="type-stamp ${outline ? 'outline' : ''}" style="--t-color:${t.color};--t-soft:${t.soft};--t-border:${t.border}">${t.pt}</span>`;
}

function imgWithFallback(id, shiny, alt, cls = '') {
  const src = getArtworkUrl(id, shiny);
  const fb = getSpriteFallbackUrl(id, shiny);
  return `<img src="${src}" alt="${alt}" class="${cls}" loading="lazy" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='${fb}';}" />`;
}

// ==================== INICIALIZAÇÃO ====================
async function init() {
  hydrateStaticIcons();
  saveFavorites();
  saveTeam();
  teamPro.onSyncCallback = ids => {
    state.team = ids.map(id => ({ id, shiny: false }));
  };
  initModSwitcher();
  renderGenFilters();
  renderTypeFilters();
  bindGlobalEvents();
  updateQuizScoreboard();
  renderSkeletonGrid();
  renderItemsView();

  try {
    state.allIndex = await fetchAllPokemonIndex();
    wikiState.cachedIndex = state.allIndex;
    await applyFiltersAndRender(true);
    setupAutocompletes();
    renderTeamView();
    renderCompareView();
    startNewQuizRound();
  } catch (err) {
    document.getElementById('pokedex-grid').innerHTML = `
      <div class="empty-state">
        <h3>Falha na conexão com a PokéAPI</h3>
        <p>${err.message}</p>
        <button class="tactile-btn primary" style="margin-top:14px;" onclick="location.reload()">Tentar novamente</button>
      </div>
    `;
  }
}

function initModSwitcher() {
  const btns = document.querySelectorAll('[data-mod-focus]');
  const sync = () => {
    btns.forEach(b => b.classList.toggle('active', b.dataset.modFocus === wikiState.modFocus));
  };
  sync();
  btns.forEach(b => {
    b.addEventListener('click', () => {
      wikiState.modFocus = b.dataset.modFocus;
      localStorage.setItem('zukan_mod_focus', wikiState.modFocus);
      sync();
      if (state.tab === 'items') renderItemsView();
      if (state.tab === 'guides') renderGuidesView(state.allIndex);
      showToast(
        wikiState.modFocus === 'both'
          ? 'Modo: Cobblemon + Pixelmon'
          : wikiState.modFocus === 'cobblemon'
          ? 'Modo focado em Cobblemon'
          : 'Modo focado em Pixelmon'
      );
    });
  });
}

// ==================== NAVEGAÇÃO ====================
function switchTab(tabName) {
  state.tab = tabName;
  document.querySelectorAll('.nav-link').forEach(btn => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.view').forEach(sec => {
    sec.classList.toggle('active', sec.id === `view-${tabName}`);
  });
  if (tabName === 'items') renderItemsView();
  if (tabName === 'guides') renderGuidesView(state.allIndex);
  if (tabName === 'team') renderTeamView();
  if (tabName === 'compare') renderCompareView();
  if (tabName === 'quiz' && !state.quiz.current && state.allIndex.length) {
    startNewQuizRound();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function bindGlobalEvents() {
  document.querySelectorAll('.nav-link').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('brand-home').addEventListener('click', e => {
    e.preventDefault();
    switchTab('pokedex');
  });

  document.getElementById('btn-random-hero').addEventListener('click', () => {
    const randId = Math.floor(Math.random() * 1025) + 1;
    openDetailModal(randId);
  });

  // Alternar Grade / Tabela
  const btnGrid = document.getElementById('view-mode-grid');
  const btnList = document.getElementById('view-mode-list');
  const setViewMode = mode => {
    state.viewMode = mode;
    btnGrid.classList.toggle('active', mode === 'grid');
    btnGrid.setAttribute('aria-pressed', String(mode === 'grid'));
    btnList.classList.toggle('active', mode === 'list');
    btnList.setAttribute('aria-pressed', String(mode === 'list'));
    renderCurrentPokedexPage();
  };
  btnGrid.addEventListener('click', () => setViewMode('grid'));
  btnList.addEventListener('click', () => setViewMode('list'));

  // Busca Pokédex + atalho "/"
  const searchInput = document.getElementById('pokedex-search');
  const clearBtn = document.getElementById('search-clear');
  const kbdHint = document.getElementById('search-kbd');
  let searchTimer = null;

  const syncSearchControls = () => {
    const hasVal = Boolean(searchInput.value.trim());
    clearBtn.classList.toggle('hidden', !hasVal);
    kbdHint.classList.toggle('hidden', hasVal);
  };

  searchInput.addEventListener('input', () => {
    state.search = searchInput.value.trim();
    syncSearchControls();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => applyFiltersAndRender(true), 130);
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.search = '';
    syncSearchControls();
    applyFiltersAndRender(true);
    searchInput.focus();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeDetailModal();
      return;
    }
    if (
      e.key === '/' &&
      state.tab === 'pokedex' &&
      document.activeElement.tagName !== 'INPUT' &&
      document.activeElement.tagName !== 'TEXTAREA'
    ) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  document.getElementById('sort-select').addEventListener('change', e => {
    state.sort = e.target.value;
    applyFiltersAndRender(true);
  });

  document.getElementById('toggle-shiny-global').addEventListener('click', e => {
    state.shinyGlobal = !state.shinyGlobal;
    e.currentTarget.setAttribute('aria-pressed', String(state.shinyGlobal));
    renderCurrentPokedexPage();
  });

  document.getElementById('toggle-favs-only').addEventListener('click', e => {
    state.favsOnly = !state.favsOnly;
    e.currentTarget.setAttribute('aria-pressed', String(state.favsOnly));
    applyFiltersAndRender(true);
  });

  document.getElementById('btn-clear-type').addEventListener('click', () => {
    state.type = null;
    updateTypeFilterUI();
    applyFiltersAndRender(true);
  });

  document.getElementById('btn-reset-all-filters').addEventListener('click', () => {
    state.search = '';
    state.gen = 0;
    state.type = null;
    state.favsOnly = false;
    state.sort = 'id-asc';
    searchInput.value = '';
    syncSearchControls();
    document.getElementById('sort-select').value = 'id-asc';
    document.getElementById('toggle-favs-only').setAttribute('aria-pressed', 'false');
    updateGenFilterUI();
    updateTypeFilterUI();
    applyFiltersAndRender(true);
  });

  // Modal fechar
  document.getElementById('modal-close-btn').addEventListener('click', closeDetailModal);
  document.getElementById('detail-modal').addEventListener('click', e => {
    if (e.target.id === 'detail-modal') closeDetailModal();
  });

  // Time
  document.getElementById('btn-random-team').addEventListener('click', async () => {
    const picked = new Set();
    while (picked.size < 6) picked.add(Math.floor(Math.random() * 1025) + 1);
    const active = getActiveTeam();
    active.members = [...picked].map(id => ({
      id,
      level: 50,
      item: 'Leftovers',
      nature: 'Jolly',
      ability: '',
      evs: { hp: 0, attack: 0, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 0 },
      moves: ['', '', '', ''],
    }));
    saveTeamsStore();
    saveTeam();
    await renderTeamView();
    showToast('Time sorteado (6/6)');
  });

  document.getElementById('btn-clear-team').addEventListener('click', () => {
    const active = getActiveTeam();
    if (!active.members.length) return;
    active.members = [];
    teamPro.editingIndex = null;
    saveTeamsStore();
    saveTeam();
    renderTeamView();
    showToast('Time ativo zerado');
  });

  // Comparador
  document.getElementById('btn-random-compare').addEventListener('click', () => {
    let a = Math.floor(Math.random() * 1025) + 1;
    let b = Math.floor(Math.random() * 1025) + 1;
    while (b === a) b = Math.floor(Math.random() * 1025) + 1;
    state.compareA = a;
    state.compareB = b;
    state.compareShinyA = false;
    state.compareShinyB = false;
    renderCompareView();
  });

  document.getElementById('btn-swap-compare').addEventListener('click', () => {
    [state.compareA, state.compareB] = [state.compareB, state.compareA];
    [state.compareShinyA, state.compareShinyB] = [state.compareShinyB, state.compareShinyA];
    renderCompareView();
  });

  // Quiz
  document.getElementById('quiz-gen-select').addEventListener('change', e => {
    state.quiz.gen = Number(e.target.value);
    startNewQuizRound();
  });
}

// ==================== FILTROS POKÉDEX ====================
function renderGenFilters() {
  const el = document.getElementById('gen-filters');
  el.innerHTML = GENERATIONS.map(g => `
    <button class="gen-tab ${g.id === state.gen ? 'active' : ''}" data-gen="${g.id}">
      ${g.label}
    </button>
  `).join('');

  el.querySelectorAll('.gen-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      state.gen = Number(btn.dataset.gen);
      updateGenFilterUI();
      applyFiltersAndRender(true);
    });
  });
}

function updateGenFilterUI() {
  document.querySelectorAll('.gen-tab').forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.gen) === state.gen);
  });
}

function renderTypeFilters() {
  const el = document.getElementById('type-filters');
  el.innerHTML = TYPE_LIST.map(tKey => {
    const t = TYPES[tKey];
    return `
      <button class="type-chip-btn" data-type="${tKey}" style="--t-color:${t.color}">
        <span class="type-swatch"></span>
        <span>${t.pt}</span>
      </button>
    `;
  }).join('');

  el.querySelectorAll('.type-chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const clicked = btn.dataset.type;
      state.type = state.type === clicked ? null : clicked;
      updateTypeFilterUI();
      applyFiltersAndRender(true);
    });
  });
}

function updateTypeFilterUI() {
  document.querySelectorAll('.type-chip-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.type === state.type);
  });
  document.getElementById('btn-clear-type').classList.toggle('hidden', !state.type);
}

async function applyFiltersAndRender(resetPage = false) {
  if (resetPage) state.page = 1;
  let list = state.allIndex;

  if (state.gen > 0) {
    const g = GENERATIONS.find(x => x.id === state.gen);
    if (g) list = list.filter(p => p.id >= g.start && p.id <= g.end);
  }

  if (state.favsOnly) {
    list = list.filter(p => state.favorites.has(p.id));
  }

  if (state.type) {
    document.getElementById('results-summary').textContent = `Carregando tipo ${TYPES[state.type].pt}...`;
    const typeIds = await fetchTypePokemonIds(state.type);
    list = list.filter(p => typeIds.has(p.id));
  }

  if (state.search) {
    const q = state.search.toLowerCase().replace(/^#|no\./i, '');
    list = list.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.rawName.includes(q) ||
        String(p.id) === q ||
        String(p.id).padStart(4, '0').includes(q)
    );
  }

  list = [...list];
  if (state.sort === 'id-asc') list.sort((a, b) => a.id - b.id);
  else if (state.sort === 'id-desc') list.sort((a, b) => b.id - a.id);
  else if (state.sort === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
  else if (state.sort === 'name-desc') list.sort((a, b) => b.name.localeCompare(a.name));

  state.filteredIndex = list;

  const hasFilter = Boolean(state.search || state.gen > 0 || state.type || state.favsOnly);
  document.getElementById('btn-reset-all-filters').classList.toggle('hidden', !hasFilter);

  await renderCurrentPokedexPage();
}

function renderSkeletonGrid(count = 12) {
  const grid = document.getElementById('pokedex-grid');
  grid.classList.remove('list-mode');
  grid.innerHTML = Array.from({ length: count }, () => `
    <div class="skeleton-card">
      <div class="skel" style="height:18px;width:45%;"></div>
      <div class="skel" style="height:136px;"></div>
      <div class="skel" style="height:20px;width:70%;"></div>
      <div class="skel" style="height:26px;margin-top:auto;"></div>
    </div>
  `).join('');
}

async function renderCurrentPokedexPage() {
  const seq = ++renderSeq;
  const total = state.filteredIndex.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (state.page > totalPages) state.page = totalPages;

  const start = (state.page - 1) * PAGE_SIZE;
  const slice = state.filteredIndex.slice(start, start + PAGE_SIZE);
  const grid = document.getElementById('pokedex-grid');
  const summary = document.getElementById('results-summary');

  if (total === 0) {
    grid.classList.remove('list-mode');
    summary.textContent = '0 resultados';
    grid.innerHTML = `
      <div class="empty-state">
        <h3>${state.favsOnly ? 'Nenhum Pokémon salvo' : 'Nenhum resultado'}</h3>
        <p>${state.favsOnly ? 'Marque o ícone de coração nos cards para salvar aqui.' : 'Tente remover algum filtro ou buscar por outro nome.'}</p>
      </div>
    `;
    document.getElementById('pokedex-pagination').innerHTML = '';
    return;
  }

  summary.textContent = `${start + 1}–${Math.min(start + slice.length, total)} de ${total} espécies`;
  if (state.viewMode === 'grid') renderSkeletonGrid(Math.min(slice.length, 12));

  const details = await fetchPokemonBatch(slice.map(p => p.id));
  if (seq !== renderSeq) return;

  if (state.viewMode === 'list') {
    grid.classList.add('list-mode');
    grid.innerHTML = `
      <div class="dex-table-head">
        <span>No.</span>
        <span></span>
        <span>Espécie</span>
        <span>Tipo</span>
        <span class="dex-hide-md" style="text-align:right;">HP</span>
        <span class="dex-hide-md" style="text-align:right;">ATK</span>
        <span class="dex-hide-md" style="text-align:right;">DEF</span>
        <span class="dex-hide-md" style="text-align:right;">SpA</span>
        <span class="dex-hide-md" style="text-align:right;">SpD</span>
        <span class="dex-hide-md" style="text-align:right;">SPE</span>
        <span style="text-align:right;">BST</span>
        <span style="text-align:right;">Ações</span>
      </div>
      ${details.map(p => {
        const isFav = state.favorites.has(p.id);
        const inTeam = state.team.some(m => m.id === p.id);
        const st = Object.fromEntries(p.stats.map(s => [s.name, s.value]));
        return `
          <div class="dex-table-row" data-id="${p.id}">
            <span class="specimen-num">${formatId(p.id)}</span>
            ${imgWithFallback(p.id, state.shinyGlobal, p.name)}
            <strong style="font-family:var(--font-display);font-size:0.98rem;">${p.name}</strong>
            <div class="type-stamps">${p.types.map(t => typeStampHTML(t)).join('')}</div>
            <span class="dex-stat-cell dex-hide-md">${st.hp}</span>
            <span class="dex-stat-cell dex-hide-md">${st.attack}</span>
            <span class="dex-stat-cell dex-hide-md">${st.defense}</span>
            <span class="dex-stat-cell dex-hide-md">${st['special-attack']}</span>
            <span class="dex-stat-cell dex-hide-md">${st['special-defense']}</span>
            <span class="dex-stat-cell dex-hide-md">${st.speed}</span>
            <span class="dex-stat-cell bst">${p.bst}</span>
            <div class="dex-row-actions">
              <button class="icon-square-btn ${isFav ? 'fav-on' : ''}" data-action="fav" data-id="${p.id}" title="Salvar">
                ${isFav ? ICONS.heartFilled : ICONS.heart}
              </button>
              <button class="icon-square-btn ${inTeam ? 'fav-on' : ''}" style="${inTeam ? 'color:var(--forest);' : ''}" data-action="team" data-id="${p.id}" title="Adicionar ao time">
                ${inTeam ? ICONS.check : ICONS.plus}
              </button>
              <button class="icon-square-btn" data-action="compare" data-id="${p.id}" title="Comparar">
                ${ICONS.compare}
              </button>
            </div>
          </div>
        `;
      }).join('')}
    `;
  } else {
    grid.classList.remove('list-mode');
    grid.innerHTML = details.map(p => {
      const mainType = TYPES[p.types[0]] || TYPES.normal;
      const isFav = state.favorites.has(p.id);
      const inTeam = state.team.some(m => m.id === p.id);
      return `
        <article class="specimen-card" data-id="${p.id}" style="--card-accent:${mainType.color}">
          <div class="specimen-head">
            <span class="specimen-num">${formatId(p.id)}</span>
            <div class="specimen-head-right">
              <span class="specimen-gen">${p.gen.short}</span>
              <button
                class="icon-square-btn ${isFav ? 'fav-on' : ''}"
                data-action="fav"
                data-id="${p.id}"
                title="${isFav ? 'Remover dos salvos' : 'Salvar'}"
                aria-label="Salvar ${p.name}"
              >${isFav ? ICONS.heartFilled : ICONS.heart}</button>
            </div>
          </div>

          <div class="specimen-stage">
            ${imgWithFallback(p.id, state.shinyGlobal, p.name, 'specimen-img')}
          </div>

          <div class="specimen-body">
            <div class="specimen-title-row">
              <h2 class="specimen-name">${p.name}</h2>
              <span class="specimen-bst">BST ${p.bst}</span>
            </div>
            <div class="type-stamps">
              ${p.types.map(t => typeStampHTML(t)).join('')}
            </div>
            <div class="specimen-foot">
              <button class="micro-btn ${inTeam ? 'in-team' : ''}" data-action="team" data-id="${p.id}">
                ${inTeam ? `${ICONS.check} No time` : `${ICONS.plus} Time`}
              </button>
              <button class="micro-btn" data-action="compare" data-id="${p.id}">
                ${ICONS.compare} Comparar
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  grid.querySelectorAll('[data-id].specimen-card, [data-id].dex-table-row').forEach(row => {
    row.addEventListener('click', e => {
      const btn = e.target.closest('button[data-action]');
      const id = Number(row.dataset.id);
      if (btn) {
        e.stopPropagation();
        const act = btn.dataset.action;
        if (act === 'fav') toggleFavorite(id);
        else if (act === 'team') toggleTeamMember(id);
        else if (act === 'compare') sendToCompare(id);
        return;
      }
      openDetailModal(id);
    });
  });

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const bar = document.getElementById('pokedex-pagination');
  if (totalPages <= 1) {
    bar.innerHTML = '';
    return;
  }

  const pages = [];
  const cur = state.page;
  pages.push(1);
  if (cur > 3) pages.push('...');
  for (let i = Math.max(2, cur - 1); i <= Math.min(totalPages - 1, cur + 1); i++) pages.push(i);
  if (cur < totalPages - 2) pages.push('...');
  if (totalPages > 1) pages.push(totalPages);

  bar.innerHTML = `
    <button class="page-btn" ${cur === 1 ? 'disabled' : ''} data-p="${cur - 1}">Ant.</button>
    ${pages.map(p =>
      p === '...'
        ? `<span style="padding:0 6px;font-family:var(--font-mono);color:var(--ink-3);">...</span>`
        : `<button class="page-btn ${p === cur ? 'active' : ''}" data-p="${p}">${p}</button>`
    ).join('')}
    <button class="page-btn" ${cur === totalPages ? 'disabled' : ''} data-p="${cur + 1}">Prox.</button>
  `;

  bar.querySelectorAll('.page-btn[data-p]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = Number(btn.dataset.p);
      if (p >= 1 && p <= totalPages && p !== state.page) {
        state.page = p;
        renderCurrentPokedexPage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

// ==================== FAVORITO / TIME / COMPARAR ====================
function toggleFavorite(id) {
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
    showToast('Removido dos salvos');
  } else {
    state.favorites.add(id);
    showToast('Salvo na sua lista');
  }
  saveFavorites();

  if (state.favsOnly) {
    applyFiltersAndRender(false);
  } else {
    document.querySelectorAll(`button[data-action="fav"][data-id="${id}"]`).forEach(btn => {
      const active = state.favorites.has(id);
      btn.classList.toggle('fav-on', active);
      btn.innerHTML = active ? ICONS.heartFilled : ICONS.heart;
    });
  }

  if (state.modalPokemonId === id) {
    const mFav = document.getElementById('modal-fav-btn');
    if (mFav) {
      const active = state.favorites.has(id);
      mFav.classList.toggle('active-red', active);
      mFav.innerHTML = `${active ? ICONS.heartFilled : ICONS.heart}<span>${active ? 'Salvo' : 'Salvar'}</span>`;
    }
  }
}

function toggleTeamMember(id) {
  togglePokemonInActiveTeam(id, showToast);
  saveTeam();

  document.querySelectorAll(`button[data-action="team"][data-id="${id}"]`).forEach(btn => {
    const inTeam = state.team.some(m => m.id === id);
    if (btn.classList.contains('micro-btn')) {
      btn.classList.toggle('in-team', inTeam);
      btn.innerHTML = inTeam ? `${ICONS.check} No time` : `${ICONS.plus} Time`;
    } else {
      btn.style.color = inTeam ? 'var(--forest)' : '';
      btn.innerHTML = inTeam ? ICONS.check : ICONS.plus;
    }
  });

  if (state.modalPokemonId === id) {
    const mTeam = document.getElementById('modal-team-btn');
    if (mTeam) {
      const inTeam = state.team.some(m => m.id === id);
      mTeam.innerHTML = `${inTeam ? ICONS.check : ICONS.plus}<span>${inTeam ? 'No time' : 'Adicionar ao time'}</span>`;
    }
  }
  if (state.tab === 'team') renderTeamView();
}

function sendToCompare(id) {
  if (state.compareA === id) {
    closeDetailModal();
    switchTab('compare');
    return;
  }
  state.compareB = state.compareA;
  state.compareA = id;
  state.compareShinyA = state.shinyGlobal;
  closeDetailModal();
  switchTab('compare');
  showToast('Carregado no comparador');
}

// ==================== FICHA DO ESPÉCIME (MODAL) ====================
async function openDetailModal(id) {
  state.modalPokemonId = id;
  state.modalShiny = state.shinyGlobal;

  const modal = document.getElementById('detail-modal');
  const body = document.getElementById('detail-modal-body');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  body.innerHTML = `
    <div style="padding:64px 24px;text-align:center;font-family:var(--font-mono);font-size:0.84rem;color:var(--ink-3);">
      Carregando ficha ${formatId(id)}...
    </div>
  `;

  try {
    const p = await fetchPokemonDetail(id);
    if (state.modalPokemonId !== id) return;

    const [{ species, evolutionTree }, abilityDescs] = await Promise.all([
      fetchSpeciesAndEvolution(p),
      Promise.all(p.abilities.map(a => fetchAbilityDescription(a.url))),
    ]);

    if (state.modalPokemonId !== id) return;

    const mainType = TYPES[p.types[0]] || TYPES.normal;
    const matchups = getDefensiveMatchups(p.types);
    const isFav = state.favorites.has(p.id);
    const inTeam = state.team.some(m => m.id === p.id);

    const genderText =
      species.genderRate === -1
        ? 'Sem gênero'
        : `M ${((8 - species.genderRate) * 12.5).toFixed(1).replace('.0', '')}% / F ${(species.genderRate * 12.5).toFixed(1).replace('.0', '')}%`;

    const specialTag = species.isMythical
      ? '<span class="special-tag">Mítico</span>'
      : species.isLegendary
      ? '<span class="special-tag">Lendário</span>'
      : species.isBaby
      ? '<span class="special-tag">Bebê</span>'
      : '';

    body.innerHTML = `
      <div class="modal-hero" style="--m-accent:${mainType.color}">
        <div class="modal-specimen-box">
          <img
            id="modal-artwork-img"
            class="modal-art"
            src="${state.modalShiny ? p.artworkShiny : p.artwork}"
            alt="${p.name}"
            onerror="this.src='${state.modalShiny ? p.spriteShiny : p.sprite}'"
          />
          <div class="modal-media-btns">
            <button class="tactile-btn ${state.modalShiny ? 'active-gold' : ''}" id="modal-shiny-btn" style="height:34px;font-size:0.76rem;padding:0 8px;">
              ${ICONS.sparkle}
              <span>Shiny</span>
            </button>
            <button class="tactile-btn" id="modal-cry-btn" style="height:34px;font-size:0.76rem;padding:0 8px;">
              ${ICONS.sound}
              <span>Cry</span>
            </button>
          </div>
        </div>

        <div>
          <div class="modal-id-row">
            <span class="modal-id">${formatId(p.id)} · ${p.gen.label}</span>
            ${specialTag}
          </div>
          <h2 class="modal-name" id="modal-pokemon-name">${p.name}</h2>
          <div class="modal-genus">${species.genus}</div>
          <div class="type-stamps">${p.types.map(t => typeStampHTML(t)).join('')}</div>
          <p class="modal-desc">${species.description}</p>

          <div class="facts-table">
            <div class="fact-cell"><span>Altura</span><strong>${p.height.toFixed(1)} m</strong></div>
            <div class="fact-cell"><span>Peso</span><strong>${p.weight.toFixed(1)} kg</strong></div>
            <div class="fact-cell"><span>Captura</span><strong>${species.captureRate}/255</strong></div>
            <div class="fact-cell"><span>Gênero</span><strong>${genderText}</strong></div>
            ${species.habitat ? `<div class="fact-cell"><span>Habitat</span><strong>${species.habitat}</strong></div>` : ''}
          </div>

          <div class="modal-cta-row">
            <button class="tactile-btn primary" id="modal-team-btn">
              ${inTeam ? ICONS.check : ICONS.plus}
              <span>${inTeam ? 'No time' : 'Adicionar ao time'}</span>
            </button>
            <button class="tactile-btn ${isFav ? 'active-red' : ''}" id="modal-fav-btn">
              ${isFav ? ICONS.heartFilled : ICONS.heart}
              <span>${isFav ? 'Salvo' : 'Salvar'}</span>
            </button>
            <button class="tactile-btn" id="modal-compare-btn">
              ${ICONS.compare}
              <span>Comparar</span>
            </button>
          </div>
        </div>
      </div>

      <div class="modal-body">
        <!-- WIKI COBBLEMON & PIXELMON -->
        ${renderPokemonModSectionHTML(p, species)}

        <!-- STATUS -->
        <div>
          <h3 class="detail-heading">
            <span>Status Base</span>
            <span class="mono-meta" style="color:var(--ink);font-weight:700;">BST ${p.bst}</span>
          </h3>
          <div class="stats-list">
            ${p.stats.map(s => {
              const meta = STAT_META[s.name] || { label: s.name, color: '#555' };
              const pct = Math.min(100, Math.round((s.value / 255) * 100));
              return `
                <div class="stat-row">
                  <span class="stat-name">${meta.label}</span>
                  <span class="stat-num">${s.value}</span>
                  <div class="stat-track">
                    <div class="stat-fill" style="width:${pct}%;background:${meta.color}"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- FRAQUEZAS -->
        <div>
          <h3 class="detail-heading"><span>Fraquezas e Resistências</span></h3>
          <div class="matchup-groups">
            <div class="matchup-box">
              <div class="matchup-box-title" style="color:var(--vermilion);">Dano aumentado (recebido)</div>
              <div class="type-stamps" style="gap:8px;">
                ${matchups.x4.map(t => `<span class="mult-pair">${typeStampHTML(t)}<span class="mult-val" style="color:var(--vermilion);">4x</span></span>`).join('')}
                ${matchups.x2.map(t => `<span class="mult-pair">${typeStampHTML(t)}<span class="mult-val" style="color:var(--vermilion);">2x</span></span>`).join('')}
                ${matchups.x4.length + matchups.x2.length === 0 ? '<span class="mono-meta">Nenhuma fraqueza</span>' : ''}
              </div>
            </div>
            <div class="matchup-box">
              <div class="matchup-box-title" style="color:var(--forest);">Resiste ou imune</div>
              <div class="type-stamps" style="gap:8px;">
                ${matchups.x0.map(t => `<span class="mult-pair">${typeStampHTML(t, true)}<span class="mult-val">0x</span></span>`).join('')}
                ${matchups.x025.map(t => `<span class="mult-pair">${typeStampHTML(t, true)}<span class="mult-val" style="color:var(--forest);">1/4x</span></span>`).join('')}
                ${matchups.x05.map(t => `<span class="mult-pair">${typeStampHTML(t, true)}<span class="mult-val" style="color:var(--forest);">1/2x</span></span>`).join('')}
                ${matchups.x0.length + matchups.x025.length + matchups.x05.length === 0 ? '<span class="mono-meta">Nenhuma resistência</span>' : ''}
              </div>
            </div>
          </div>
        </div>

        <!-- EVOLUÇÕES -->
        <div>
          <h3 class="detail-heading"><span>Linha Evolutiva</span></h3>
          <div class="evo-stages" id="modal-evo-tree">
            ${evolutionTree ? renderEvolutionTreeHTML(evolutionTree, p.id) : '<span class="mono-meta">Sem evolução registrada.</span>'}
          </div>
        </div>

        <!-- HABILIDADES -->
        <div>
          <h3 class="detail-heading"><span>Habilidades</span></h3>
          <div class="abilities-grid">
            ${p.abilities.map((a, idx) => `
              <div class="ability-card">
                <div class="ability-head">
                  <span class="ability-name">${a.name}</span>
                  ${a.isHidden ? '<span class="hidden-badge">OCULTA</span>' : ''}
                </div>
                <p class="ability-desc">${abilityDescs[idx] || 'Sem descrição disponível.'}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- GOLPES -->
        <div>
          <h3 class="detail-heading">
            <span>Golpes</span>
            <span class="mono-meta">${p.moves.length} registrados</span>
          </h3>
          <div class="moves-controls">
            <input type="text" id="modal-move-search" placeholder="Filtrar golpe (ex: Surf, Earthquake)..." />
          </div>
          <div class="moves-list" id="modal-moves-list">
            ${renderMovesHTML(p.moves, '')}
          </div>
        </div>
      </div>
    `;

    document.getElementById('modal-shiny-btn').addEventListener('click', e => {
      state.modalShiny = !state.modalShiny;
      const img = document.getElementById('modal-artwork-img');
      img.src = state.modalShiny ? p.artworkShiny : p.artwork;
      img.classList.remove('sparkle');
      void img.offsetWidth;
      img.classList.add('sparkle');
      e.currentTarget.classList.toggle('active-gold', state.modalShiny);
    });

    document.getElementById('modal-cry-btn').addEventListener('click', async e => {
      const btn = e.currentTarget;
      const span = btn.querySelector('span');
      span.textContent = 'Tocando';
      const ok = await playPokemonCry(p.cryLatest, p.cryLegacy);
      span.textContent = 'Cry';
      if (!ok) showToast('Áudio indisponível neste navegador');
    });

    document.getElementById('modal-team-btn').addEventListener('click', () => toggleTeamMember(p.id));
    document.getElementById('modal-fav-btn').addEventListener('click', () => toggleFavorite(p.id));
    document.getElementById('modal-compare-btn').addEventListener('click', () => sendToCompare(p.id));

    const catchSimBtn = document.getElementById('btn-modal-catch-sim');
    if (catchSimBtn) {
      catchSimBtn.addEventListener('click', () => {
        closeDetailModal();
        openCatchCalculatorFor(p.id, switchTab);
      });
    }

    document.querySelectorAll('#modal-evo-tree .evo-node').forEach(nodeBtn => {
      nodeBtn.addEventListener('click', () => {
        const nextId = Number(nodeBtn.dataset.id);
        if (nextId && nextId !== p.id) openDetailModal(nextId);
      });
    });

    document.getElementById('modal-move-search').addEventListener('input', e => {
      document.getElementById('modal-moves-list').innerHTML = renderMovesHTML(p.moves, e.target.value);
    });
  } catch (err) {
    body.innerHTML = `<div style="padding:48px;text-align:center;">Erro ao carregar ficha: ${err.message}</div>`;
  }
}

function renderEvolutionTreeHTML(node, currentId, isRoot = true) {
  const triggerText = isRoot ? '' : formatEvoTrigger(node.details);
  const arrow = isRoot
    ? ''
    : `<div class="evo-arrow">${ICONS.arrowRight}<span>${triggerText}</span></div>`;

  const selfHTML = `
    <div class="evo-node-wrap">
      ${arrow}
      <button class="evo-node ${node.id === currentId ? 'current' : ''}" data-id="${node.id}">
        ${imgWithFallback(node.id, false, node.name)}
        <span>${node.name}</span>
      </button>
    </div>
  `;

  if (!node.evolvesTo || node.evolvesTo.length === 0) return selfHTML;

  return `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
      ${selfHTML}
      <div class="evo-branch-col">
        ${node.evolvesTo.map(child => renderEvolutionTreeHTML(child, currentId, false)).join('')}
      </div>
    </div>
  `;
}

function renderMovesHTML(moves, query) {
  const q = query.trim().toLowerCase();
  const sorted = [...moves].sort((a, b) => {
    if (a.method === 'level-up' && b.method !== 'level-up') return -1;
    if (b.method === 'level-up' && a.method !== 'level-up') return 1;
    return a.level - b.level || a.name.localeCompare(b.name);
  });
  const filtered = q ? sorted.filter(m => m.name.toLowerCase().includes(q) || m.rawName.includes(q)) : sorted;
  if (!filtered.length) return '<span class="mono-meta">Nenhum golpe encontrado.</span>';
  return filtered.slice(0, 120).map(m => `
    <span class="move-chip">
      <span>${m.name}</span>
      ${m.method === 'level-up' && m.level > 0 ? `<span class="move-lvl">Nv.${m.level}</span>` : ''}
    </span>
  `).join('');
}

function closeDetailModal() {
  state.modalPokemonId = null;
  document.getElementById('detail-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

// ==================== AUTOCOMPLETES ====================
function attachAutocomplete(inputId, dropdownId, onSelect) {
  const input = document.getElementById(inputId);
  const dd = document.getElementById(dropdownId);

  const renderMatches = () => {
    const q = input.value.trim().toLowerCase().replace(/^#|no\./i, '');
    if (!q) {
      dd.classList.add('hidden');
      return;
    }
    const matches = state.allIndex
      .filter(p => p.name.toLowerCase().includes(q) || p.rawName.includes(q) || String(p.id) === q)
      .slice(0, 9);

    if (!matches.length) {
      dd.innerHTML = `<div style="padding:10px 12px;font-family:var(--font-mono);font-size:0.78rem;color:var(--ink-3);">Nenhum resultado.</div>`;
    } else {
      dd.innerHTML = matches.map(p => `
        <button class="auto-item" data-id="${p.id}">
          ${imgWithFallback(p.id, false, p.name)}
          <span class="auto-item-name">${p.name}</span>
          <span class="auto-item-meta">${formatId(p.id)} · ${p.region}</span>
        </button>
      `).join('');

      dd.querySelectorAll('.auto-item').forEach(btn => {
        btn.addEventListener('click', () => {
          dd.classList.add('hidden');
          onSelect(Number(btn.dataset.id));
        });
      });
    }
    dd.classList.remove('hidden');
  };

  input.addEventListener('input', renderMatches);
  input.addEventListener('focus', renderMatches);
  document.addEventListener('click', e => {
    if (!input.contains(e.target) && !dd.contains(e.target)) {
      dd.classList.add('hidden');
    }
  });
}

function setupAutocompletes() {
  attachAutocomplete('compare-input-a', 'compare-dropdown-a', id => {
    state.compareA = id;
    state.compareShinyA = false;
    document.getElementById('compare-input-a').value = '';
    renderCompareView();
  });

  attachAutocomplete('compare-input-b', 'compare-dropdown-b', id => {
    state.compareB = id;
    state.compareShinyB = false;
    document.getElementById('compare-input-b').value = '';
    renderCompareView();
  });
}

// ==================== MONTADOR DE TIME PRO ====================
async function renderTeamView() {
  await renderTeamProView({
    allIndex: state.allIndex,
    openModalFn: openDetailModal,
    showToast,
  });
}

// ==================== COMPARADOR ====================
async function renderCompareView() {
  const stage = document.getElementById('compare-stage');
  stage.innerHTML = `<div class="compare-board" style="text-align:center;padding:44px;font-family:var(--font-mono);font-size:0.84rem;color:var(--ink-3);">Carregando confronto...</div>`;

  try {
    const [a, b] = await Promise.all([
      fetchPokemonDetail(state.compareA),
      fetchPokemonDetail(state.compareB),
    ]);

    const tA = TYPES[a.types[0]] || TYPES.normal;
    const tB = TYPES[b.types[0]] || TYPES.normal;
    const h2h = getHeadToHead(a, b);

    const fmtMult = m => (m >= 4 ? '4x Super eficaz' : m === 2 ? '2x Super eficaz' : m === 0 ? '0x Imune' : m < 1 ? `${m}x Resistido` : '1x Neutro');

    const statRows = Object.keys(STAT_META).map(key => {
      const va = a.stats.find(s => s.name === key)?.value || 0;
      const vb = b.stats.find(s => s.name === key)?.value || 0;
      const maxRef = Math.max(va, vb, 160);
      return `
        <div class="cmp-stat-row">
          <span class="cmp-val ${va > vb ? 'win' : ''}">${va}</span>
          <div class="cmp-track left">
            <div class="cmp-fill" style="width:${Math.round((va / maxRef) * 100)}%;background:${va >= vb ? tA.color : 'var(--rule)'}"></div>
          </div>
          <span class="cmp-label">${STAT_META[key].label}</span>
          <div class="cmp-track">
            <div class="cmp-fill" style="width:${Math.round((vb / maxRef) * 100)}%;background:${vb >= va ? tB.color : 'var(--rule)'}"></div>
          </div>
          <span class="cmp-val ${vb > va ? 'win' : ''}">${vb}</span>
        </div>
      `;
    }).join('');

    const maxBst = Math.max(a.bst, b.bst, 650);

    stage.innerHTML = `
      <div class="compare-board">
        <div class="compare-heroes">
          <div class="compare-side" style="--c-accent:${tA.color}">
            <span class="specimen-num">${formatId(a.id)} · ${a.gen.short}</span>
            ${imgWithFallback(a.id, state.compareShinyA, a.name)}
            <h2>${a.name}</h2>
            <div class="type-stamps" style="justify-content:center;">${a.types.map(t => typeStampHTML(t)).join('')}</div>
            <div class="compare-specs">
              <span>${a.height.toFixed(1)}m</span>
              <span>${a.weight.toFixed(1)}kg</span>
              <span>BST ${a.bst}</span>
            </div>
            <div class="compare-side-tools">
              <button class="tactile-btn ${state.compareShinyA ? 'active-gold' : ''}" id="cmp-shiny-a" style="height:32px;font-size:0.76rem;padding:0 9px;">${ICONS.sparkle} Shiny</button>
              <button class="tactile-btn" id="cmp-cry-a" style="height:32px;font-size:0.76rem;padding:0 9px;">${ICONS.sound} Cry</button>
              <button class="tactile-btn" id="cmp-open-a" style="height:32px;font-size:0.76rem;padding:0 9px;">${ICONS.eye} Ficha</button>
            </div>
          </div>

          <div class="h2h-column">
            <div class="h2h-label">Vantagem STAB</div>
            <div class="h2h-entry">
              ${a.name} → ${b.name}
              <strong style="color:${h2h.aBest > 1 ? 'var(--forest)' : h2h.aBest < 1 ? 'var(--vermilion)' : 'var(--ink)'};">${fmtMult(h2h.aBest)}</strong>
            </div>
            <hr style="border:none;border-top:1px solid var(--rule);margin:2px 0;" />
            <div class="h2h-entry">
              ${b.name} → ${a.name}
              <strong style="color:${h2h.bBest > 1 ? 'var(--forest)' : h2h.bBest < 1 ? 'var(--vermilion)' : 'var(--ink)'};">${fmtMult(h2h.bBest)}</strong>
            </div>
          </div>

          <div class="compare-side" style="--c-accent:${tB.color}">
            <span class="specimen-num">${formatId(b.id)} · ${b.gen.short}</span>
            ${imgWithFallback(b.id, state.compareShinyB, b.name)}
            <h2>${b.name}</h2>
            <div class="type-stamps" style="justify-content:center;">${b.types.map(t => typeStampHTML(t)).join('')}</div>
            <div class="compare-specs">
              <span>${b.height.toFixed(1)}m</span>
              <span>${b.weight.toFixed(1)}kg</span>
              <span>BST ${b.bst}</span>
            </div>
            <div class="compare-side-tools">
              <button class="tactile-btn ${state.compareShinyB ? 'active-gold' : ''}" id="cmp-shiny-b" style="height:32px;font-size:0.76rem;padding:0 9px;">${ICONS.sparkle} Shiny</button>
              <button class="tactile-btn" id="cmp-cry-b" style="height:32px;font-size:0.76rem;padding:0 9px;">${ICONS.sound} Cry</button>
              <button class="tactile-btn" id="cmp-open-b" style="height:32px;font-size:0.76rem;padding:0 9px;">${ICONS.eye} Ficha</button>
            </div>
          </div>
        </div>

        <div class="compare-stats-list">
          ${statRows}
          <div class="cmp-stat-row" style="padding-top:12px;border-top:1.5px solid var(--ink);">
            <span class="cmp-val ${a.bst > b.bst ? 'win' : ''}" style="font-size:1rem;">${a.bst}</span>
            <div class="cmp-track left" style="height:13px;">
              <div class="cmp-fill" style="width:${Math.round((a.bst / maxBst) * 100)}%;background:${a.bst >= b.bst ? 'var(--ink)' : 'var(--rule)'}"></div>
            </div>
            <span class="cmp-label">TOTAL BST</span>
            <div class="cmp-track" style="height:13px;">
              <div class="cmp-fill" style="width:${Math.round((b.bst / maxBst) * 100)}%;background:${b.bst >= a.bst ? 'var(--ink)' : 'var(--rule)'}"></div>
            </div>
            <span class="cmp-val ${b.bst > a.bst ? 'win' : ''}" style="font-size:1rem;">${b.bst}</span>
          </div>
        </div>
      </div>
    `;

    document.getElementById('cmp-shiny-a').addEventListener('click', () => { state.compareShinyA = !state.compareShinyA; renderCompareView(); });
    document.getElementById('cmp-shiny-b').addEventListener('click', () => { state.compareShinyB = !state.compareShinyB; renderCompareView(); });
    document.getElementById('cmp-cry-a').addEventListener('click', () => playPokemonCry(a.cryLatest, a.cryLegacy));
    document.getElementById('cmp-cry-b').addEventListener('click', () => playPokemonCry(b.cryLatest, b.cryLegacy));
    document.getElementById('cmp-open-a').addEventListener('click', () => openDetailModal(a.id));
    document.getElementById('cmp-open-b').addEventListener('click', () => openDetailModal(b.id));
  } catch (err) {
    stage.innerHTML = `<div class="compare-board">Erro ao comparar: ${err.message}</div>`;
  }
}

// ==================== QUIZ ====================
function updateQuizScoreboard() {
  document.getElementById('quiz-score').textContent = String(state.quiz.score);
  document.getElementById('quiz-streak').textContent = String(state.quiz.streak);
  document.getElementById('quiz-best').textContent = String(state.quiz.best);
}

async function startNewQuizRound() {
  const arena = document.getElementById('quiz-arena');
  arena.innerHTML = `<div style="padding:56px;text-align:center;font-family:var(--font-mono);font-size:0.84rem;color:var(--ink-3);">Preparando silhueta...</div>`;

  const g = GENERATIONS.find(x => x.id === state.quiz.gen) || GENERATIONS[0];
  const pool = state.allIndex.filter(p => p.id >= g.start && p.id <= g.end);
  if (pool.length < 4) return;

  const targetEntry = pool[Math.floor(Math.random() * pool.length)];
  const distractors = new Map([[targetEntry.id, targetEntry]]);
  while (distractors.size < 4) {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    distractors.set(pick.id, pick);
  }
  const options = [...distractors.values()].sort(() => Math.random() - 0.5);

  const detail = await fetchPokemonDetail(targetEntry.id);
  state.quiz.current = detail;
  state.quiz.options = options;
  state.quiz.answered = false;
  state.quiz.chosenId = null;
  state.quiz.hints = { gen: false, types: false, cry: false };

  renderQuizArena();
}

function renderQuizArena() {
  const q = state.quiz;
  const p = q.current;
  const arena = document.getElementById('quiz-arena');

  const hintChips = [];
  if (q.hints.gen || q.answered) hintChips.push(`<span class="hint-tag">${p.gen.label}</span>`);
  if (q.hints.types || q.answered) hintChips.push(...p.types.map(t => typeStampHTML(t)));

  let feedbackHTML = '';
  if (q.answered) {
    const ok = q.chosenId === p.id;
    feedbackHTML = `
      <div class="quiz-feedback ${ok ? 'ok' : 'bad'}">
        ${ok ? `Certo: ${p.name} (${formatId(p.id)})` : `Incorreto. Era ${p.name} (${formatId(p.id)}).`}
      </div>
    `;
  }

  arena.innerHTML = `
    <div class="quiz-stage ${q.answered ? 'revealed' : ''}">
      <img
        src="${p.artwork}"
        alt="Silhueta"
        class="quiz-sprite ${q.answered ? 'revealed' : 'silhouette'}"
        onerror="this.src='${p.sprite}'"
      />
    </div>

    <div class="quiz-hints-bar">
      <button class="tactile-btn" id="q-hint-gen" ${q.hints.gen || q.answered ? 'disabled' : ''}>Dica: Geração</button>
      <button class="tactile-btn" id="q-hint-type" ${q.hints.types || q.answered ? 'disabled' : ''}>Dica: Tipo</button>
      <button class="tactile-btn" id="q-hint-cry">${ICONS.sound}<span>Ouvir Cry</span></button>
    </div>

    <div class="quiz-hint-chips">${hintChips.join('')}</div>

    ${feedbackHTML}

    <div class="quiz-options">
      ${q.options.map((opt, idx) => {
        let cls = '';
        if (q.answered) {
          if (opt.id === p.id) cls = 'correct';
          else if (opt.id === q.chosenId) cls = 'wrong';
        }
        return `
          <button class="quiz-opt-btn ${cls}" data-qid="${opt.id}" ${q.answered ? 'disabled' : ''}>
            <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--ink-3);margin-right:8px;">0${idx + 1}</span>
            ${opt.name}
          </button>
        `;
      }).join('')}
    </div>

    ${q.answered ? `
      <div class="quiz-next-row">
        <button class="tactile-btn primary" id="q-next-btn">Próximo ${ICONS.arrowRight}</button>
        <button class="tactile-btn" id="q-open-dex">${ICONS.eye}<span>Abrir ficha de ${p.name}</span></button>
      </div>
    ` : ''}
  `;

  document.getElementById('q-hint-gen')?.addEventListener('click', () => { state.quiz.hints.gen = true; renderQuizArena(); });
  document.getElementById('q-hint-type')?.addEventListener('click', () => { state.quiz.hints.types = true; renderQuizArena(); });
  document.getElementById('q-hint-cry')?.addEventListener('click', () => {
    state.quiz.hints.cry = true;
    playPokemonCry(p.cryLatest, p.cryLegacy);
  });

  arena.querySelectorAll('.quiz-opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.quiz.answered) return;
      const picked = Number(btn.dataset.qid);
      state.quiz.answered = true;
      state.quiz.chosenId = picked;

      if (picked === p.id) {
        const usedHints = (state.quiz.hints.gen ? 1 : 0) + (state.quiz.hints.types ? 1 : 0);
        const pts = Math.max(6, 10 - usedHints * 2);
        state.quiz.score += pts;
        state.quiz.streak += 1;
        if (state.quiz.score > state.quiz.best) {
          state.quiz.best = state.quiz.score;
          localStorage.setItem(STORAGE_QUIZ_BEST, String(state.quiz.best));
        }
        playPokemonCry(p.cryLatest, p.cryLegacy);
      } else {
        state.quiz.streak = 0;
      }
      updateQuizScoreboard();
      renderQuizArena();
    });
  });

  document.getElementById('q-next-btn')?.addEventListener('click', () => startNewQuizRound());
  document.getElementById('q-open-dex')?.addEventListener('click', () => openDetailModal(p.id));
}

init();
