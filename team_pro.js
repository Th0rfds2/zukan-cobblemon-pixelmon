// Zukan — Construtor de Times Multi-Modo (Cobblemon, Pixelmon & Showdown Pro)

import { STAT_META, TYPES, getMultiplier, getTeamAnalysis, formatId } from './data.js';
import { fetchPokemonBatch, getArtworkUrl } from './api.js';
import { ICONS } from './icons.js';
import { NATURES, TEAM_TEMPLATES, WIKI_ITEMS, calculateRealStat, getItemIconUrl } from './mod_data.js';

const STORAGE_TEAMS_PRO = 'zukan_teams_pro_v2';
const LEGACY_TEAM_KEY = 'pokeportal_team_v1';

// Candidatos fortes de sinergia para o Modo Auto-Completar Inteligente
const SYNERGY_POOL = [
  { id: 823, name: 'Corviknight', types: ['flying', 'steel'], role: 'Muralha Física / Defog' },
  { id: 445, name: 'Garchomp', types: ['dragon', 'ground'], role: 'Sweeper / Stealth Rock' },
  { id: 1000, name: 'Gholdengo', types: ['steel', 'ghost'], role: 'Sweeper Especial / Imune Status' },
  { id: 130, name: 'Gyarados', types: ['water', 'flying'], role: 'Intimidate / Dragon Dance' },
  { id: 637, name: 'Volcarona', types: ['bug', 'fire'], role: 'Quiver Dance / Flame Body' },
  { id: 248, name: 'Tyranitar', types: ['rock', 'dark'], role: 'Areia / Tank Especial' },
  { id: 282, name: 'Gardevoir', types: ['psychic', 'fairy'], role: 'Atacante Fada / Synchronize' },
  { id: 598, name: 'Ferrothorn', types: ['grass', 'steel'], role: 'Muralha / Leech Seed / Hazards' },
  { id: 479, name: 'Rotom', types: ['electric', 'ghost'], role: 'Pivô Volt Switch' },
  { id: 212, name: 'Scizor', types: ['bug', 'steel'], role: 'Prioridade Bullet Punch / Pivô' },
  { id: 983, name: 'Kingambit', types: ['dark', 'steel'], role: 'Sweeper Final / Sucker Punch' },
  { id: 748, name: 'Toxapex', types: ['poison', 'water'], role: 'Regenerator / Muralha' },
  { id: 472, name: 'Gliscor', types: ['ground', 'flying'], role: 'Poison Heal / Pivô Terrestre' },
  { id: 887, name: 'Dragapult', types: ['dragon', 'ghost'], role: 'Velocidade Extrema / Pivô' },
  { id: 184, name: 'Azumarill', types: ['water', 'fairy'], role: 'Huge Power / Belly Drum' },
  { id: 530, name: 'Excadrill', types: ['ground', 'steel'], role: 'Rapid Spin / Terrestre' },
  { id: 448, name: 'Lucario', types: ['fighting', 'steel'], role: 'Atacante Lutador / Prioridade' },
  { id: 145, name: 'Zapdos', types: ['electric', 'flying'], role: 'Defensivo / Volt Switch' },
];

const HELD_ITEM_OPTIONS = [
  'Leftovers', 'Choice Band', 'Choice Specs', 'Choice Scarf', 'Life Orb', 'Focus Sash',
  'Heavy-Duty Boots', 'Assault Vest', 'Eviolite', 'Rocky Helmet', 'Weakness Policy',
  'Loaded Dice', 'Flame Orb', 'Toxic Orb', 'Expert Belt', 'Muscle Band', 'Wise Glasses',
  'Light Clay', 'Damp Rock', 'Heat Rock', 'Air Balloon', 'Black Sludge', 'Covert Cloak',
  'Clear Amulet', 'Safety Goggles', 'Booster Energy', 'Shell Bell', 'Throat Spray',
  'White Herb', 'Power Herb', 'Mirror Herb', 'Metronome', 'Scope Lens', "King's Rock",
  'Black Glasses', 'Sitrus Berry', 'Lum Berry',
];

function extractNumericId(val) {
  if (val && typeof val === 'object') val = val.id;
  const n = Number(val);
  return Number.isInteger(n) && n >= 1 && n <= 1025 ? n : null;
}

export function makeEmptyMember(id) {
  return {
    id,
    level: 50,
    item: 'Leftovers',
    nature: 'Jolly',
    ability: '',
    evs: { hp: 0, attack: 0, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 0 },
    moves: ['', '', '', ''],
  };
}

function sanitizeMember(raw) {
  const numId = extractNumericId(raw);
  if (!numId) return null;
  const base = makeEmptyMember(numId);
  if (raw && typeof raw === 'object') {
    base.level = Math.max(1, Math.min(100, Number(raw.level) || 50));
    base.item = typeof raw.item === 'string' ? raw.item : 'Leftovers';
    base.nature = NATURES.some(n => n.name === raw.nature) ? raw.nature : 'Jolly';
    base.ability = typeof raw.ability === 'string' ? raw.ability : '';
    if (raw.evs && typeof raw.evs === 'object') {
      for (const k of Object.keys(base.evs)) {
        base.evs[k] = Math.max(0, Math.min(252, Number(raw.evs[k]) || 0));
      }
    }
    if (Array.isArray(raw.moves)) {
      base.moves = [0, 1, 2, 3].map(i => (typeof raw.moves[i] === 'string' ? raw.moves[i] : ''));
    }
  }
  return base;
}

function loadTeamsStore() {
  try {
    const raw = localStorage.getItem(STORAGE_TEAMS_PRO);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.teams) && parsed.teams.length > 0) {
        parsed.teams = parsed.teams.map((t, idx) => ({
          id: t.id || `team_${idx}`,
          name: (t.name && String(t.name).trim()) || `Time ${idx + 1}`,
          members: Array.isArray(t.members)
            ? t.members.map(sanitizeMember).filter(Boolean).slice(0, 6)
            : [],
        }));
        if (!parsed.teams.some(t => t.id === parsed.activeTeamId)) {
          parsed.activeTeamId = parsed.teams[0].id;
        }
        return parsed;
      }
    }
  } catch {}

  // Migra time antigo (suporta tanto [6, 9] quanto [{id: 6, shiny: false}])
  let legacy = [];
  try {
    legacy = JSON.parse(localStorage.getItem(LEGACY_TEAM_KEY) || '[]');
  } catch {}
  const migrated = Array.isArray(legacy)
    ? legacy.map(sanitizeMember).filter(Boolean).slice(0, 6)
    : [];

  return {
    activeTeamId: 'team_main',
    teams: [
      {
        id: 'team_main',
        name: 'Time Principal',
        members: migrated,
      },
    ],
  };
}

export const teamPro = {
  store: loadTeamsStore(),
  subMode: 'builder', // 'builder' | 'templates' | 'synergy' | 'showdown'
  editingIndex: null,
  renamingTeam: false,
  onSyncCallback: null,
};

export function getActiveTeam() {
  return teamPro.store.teams.find(t => t.id === teamPro.store.activeTeamId) || teamPro.store.teams[0];
}

export function getActiveTeamIds() {
  return getActiveTeam().members.map(m => m.id).filter(id => Number.isInteger(id) && id >= 1);
}

export function saveTeamsStore() {
  try {
    localStorage.setItem(STORAGE_TEAMS_PRO, JSON.stringify(teamPro.store));
    const ids = getActiveTeamIds();
    localStorage.setItem(LEGACY_TEAM_KEY, JSON.stringify(ids.map(id => ({ id, shiny: false }))));
    const badge = document.getElementById('nav-team-count');
    if (badge) badge.textContent = `${ids.length}/6`;
    if (teamPro.onSyncCallback) teamPro.onSyncCallback(ids);
  } catch {}
}

export function togglePokemonInActiveTeam(id, showToast) {
  const cleanId = extractNumericId(id);
  if (!cleanId) return false;
  const team = getActiveTeam();
  const idx = team.members.findIndex(m => m.id === cleanId);
  if (idx >= 0) {
    team.members.splice(idx, 1);
    if (teamPro.editingIndex === idx) teamPro.editingIndex = null;
    else if (teamPro.editingIndex !== null && teamPro.editingIndex > idx) teamPro.editingIndex--;
    saveTeamsStore();
    if (showToast) showToast('Pokémon removido do time ativo.');
    return false;
  }
  if (team.members.length >= 6) {
    if (showToast) showToast('O time ativo já tem 6 Pokémon! Crie outro time ou remova um espaço.');
    return false;
  }
  team.members.push(makeEmptyMember(cleanId));
  saveTeamsStore();
  if (showToast) showToast('Pokémon adicionado ao time ativo!');
  return true;
}

function typeStamp(tName) {
  const t = TYPES[tName] || TYPES.normal;
  return `<span class="type-stamp" style="--t-color:${t.color};--t-soft:${t.soft};--t-border:${t.border}">${t.pt}</span>`;
}

function itemMiniIcon(name) {
  const url = getItemIconUrl(name);
  if (!url) return '';
  const safe = String(name || '').replace(/"/g, '&quot;');
  return `<img src="${url}" alt="${safe}" title="${safe}" class="item-px-icon xs" loading="lazy" />`;
}

async function copyTextSafe(text, textareaEl) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    if (textareaEl) {
      textareaEl.focus();
      textareaEl.select();
      return document.execCommand('copy');
    }
  } catch {}
  return false;
}

// ==================== RENDERIZAÇÃO PRINCIPAL DA ABA TIME PRO ====================
export async function renderTeamProView({ allIndex = [], openModalFn, showToast }) {
  const host = document.getElementById('team-pro-stage');
  if (!host) return;
  saveTeamsStore();

  const team = getActiveTeam();
  const validIds = team.members.map(m => m.id).filter(Boolean);
  const details = validIds.length ? await fetchPokemonBatch(validIds) : [];
  const detailMap = new Map(details.map(d => [d.id, d]));

  team.members.forEach(m => {
    const d = detailMap.get(m.id);
    if (d && !m.ability && d.abilities.length) m.ability = d.abilities[0].name;
  });

  // Barra de múltiplos times (com renomeação inline que funciona 100% em iframe!)
  const renameInline = teamPro.renamingTeam
    ? `<div class="rename-inline-row">
        <input type="text" id="input-rename-team" class="select-field" maxlength="28" value="${team.name.replace(/"/g, '&quot;')}" />
        <button class="tactile-btn primary" id="btn-save-rename">Salvar</button>
        <button class="tactile-btn" id="btn-cancel-rename">Cancelar</button>
      </div>`
    : `<div class="teams-actions">
        <button class="tactile-btn" id="btn-rename-team">Renomear</button>
        <button class="tactile-btn" id="btn-dup-team">Duplicar</button>
        ${teamPro.store.teams.length > 1 ? `<button class="tactile-btn danger" id="btn-del-team">Excluir Time</button>` : ''}
      </div>`;

  const teamsBar = `
    <div class="teams-bar">
      <div class="teams-tabs">
        ${teamPro.store.teams.map(t => `
          <button class="team-pill-btn ${t.id === team.id ? 'active' : ''}" data-select-team="${t.id}">
            <span>${t.name}</span>
            <span class="mono-count">${t.members.length}/6</span>
          </button>
        `).join('')}
        <button class="tactile-btn" id="btn-new-team">+ Novo Time</button>
      </div>
      ${renameInline}
    </div>
  `;

  const subModes = [
    { id: 'builder', label: 'Editor Completo & Análise' },
    { id: 'templates', label: 'Times Prontos (Minecraft)' },
    { id: 'synergy', label: 'Auto-Completar Sinergia' },
    { id: 'showdown', label: 'Importar / Exportar Showdown' },
  ];
  const subNav = `
    <div class="subtab-strip">
      ${subModes.map(sm => `<button class="subtab-btn ${teamPro.subMode === sm.id ? 'active' : ''}" data-team-sub="${sm.id}">${sm.label}</button>`).join('')}
    </div>
  `;

  let contentHtml = '';
  if (teamPro.subMode === 'builder') {
    contentHtml = renderBuilderContent(team, detailMap);
  } else if (teamPro.subMode === 'templates') {
    contentHtml = renderTemplatesContent();
  } else if (teamPro.subMode === 'synergy') {
    contentHtml = renderSynergyContent(team, detailMap);
  } else {
    contentHtml = renderShowdownContent(team, detailMap);
  }

  host.innerHTML = `${teamsBar}${subNav}${contentHtml}`;
  bindTeamProEvents({ allIndex, openModalFn, showToast, team, detailMap });
}

function renderBuilderContent(team, detailMap) {
  const slotsHtml = [];
  for (let i = 0; i < 6; i++) {
    const m = team.members[i];
    const p = m ? detailMap.get(m.id) : null;
    if (m && p) {
      const evTotal = Object.values(m.evs || {}).reduce((a, b) => a + b, 0);
      const speedVal = calculateRealStat(
        'speed',
        p.stats.find(s => s.name === 'speed')?.value || 50,
        31,
        m.evs?.speed || 0,
        m.level || 50,
        m.nature
      );
      const isEditing = teamPro.editingIndex === i;
      slotsHtml.push(`
        <div class="team-slot-pro ${isEditing ? 'editing' : ''}">
          <div class="slot-pro-top">
            <span class="mono-meta">SLOT 0${i + 1} · NV ${m.level || 50}</span>
            <div style="display:flex;gap:5px;">
              <button class="mini-chip" data-edit-slot="${i}">${isEditing ? 'Fechar Editor' : 'Editar Build'}</button>
              <button class="mini-chip danger" data-remove-slot="${i}">Remover</button>
            </div>
          </div>
          <div class="slot-pro-main" data-open-poke="${p.id}">
            <img src="${getArtworkUrl(p.id, false)}" alt="${p.name}" class="slot-pro-art" />
            <div>
              <strong>${p.name}</strong>
              <div style="display:flex;gap:4px;margin:4px 0;">${p.types.map(typeStamp).join('')}</div>
              <div class="slot-meta-mini inline-icon-row">Item: ${itemMiniIcon(m.item)} <strong>${m.item || 'Nenhum'}</strong></div>
              <div class="slot-meta-mini">Nature: <strong>${m.nature}</strong> · Hab: <strong>${m.ability || '—'}</strong></div>
              <div class="slot-meta-mini mono-meta">EVs: ${evTotal}/510 · SPE Real: ${speedVal}</div>
            </div>
          </div>
          <div class="slot-moves-preview">
            ${(m.moves || ['', '', '', '']).map(mv => `<span class="move-tag ${mv ? '' : 'empty'}">${mv || 'Golpe livre'}</span>`).join('')}
          </div>
        </div>
      `);
    } else {
      slotsHtml.push(`
        <div class="team-slot-pro empty">
          <span class="mono-meta">SLOT 0${i + 1}</span>
          <p>Espaço disponível</p>
          <span class="mono-meta">Busque acima ou use Auto-Sinergia</span>
        </div>
      `);
    }
  }

  let editorHtml = '';
  if (teamPro.editingIndex !== null && team.members[teamPro.editingIndex]) {
    const idx = teamPro.editingIndex;
    const m = team.members[idx];
    const p = detailMap.get(m.id);
    if (p) {
      const evTotal = Object.values(m.evs).reduce((a, b) => a + b, 0);
      const learnable = [...new Set(p.moves.map(mv => mv.name))].slice(0, 160);
      editorHtml = `
        <div class="slot-editor-sheet">
          <div class="panel-head-row">
            <div>
              <span class="mono-meta">EDITOR COMPETITIVO · SLOT 0${idx + 1}</span>
              <h3>${p.name} — Build, EVs, Natureza e Golpes</h3>
            </div>
            <button class="tactile-btn primary" id="btn-close-slot-editor">Concluir Edição</button>
          </div>

          <div class="editor-grid">
            <div class="editor-col">
              <div class="ctrl-grid-two">
                <div class="ctrl-row">
                  <label>Nível</label>
                  <input type="number" id="ed-level" class="select-field full" min="1" max="100" value="${m.level || 50}" />
                </div>
                <div class="ctrl-row">
                  <label>Natureza / Mint</label>
                  <select id="ed-nature" class="select-field full">
                    ${NATURES.map(n => `<option value="${n.name}" ${m.nature === n.name ? 'selected' : ''}>${n.name} (${n.up ? `+${STAT_META[n.up].short}/-${STAT_META[n.down].short}` : 'Neutra'})</option>`).join('')}
                  </select>
                </div>
              </div>

              <div class="ctrl-grid-two" style="margin-top:8px;">
                <div class="ctrl-row">
                  <label class="inline-icon-row">Held Item <span id="ed-item-icon">${itemMiniIcon(m.item)}</span></label>
                  <input list="held-items-datalist" id="ed-item" class="select-field full" value="${(m.item || '').replace(/"/g, '&quot;')}" placeholder="Ex: Choice Scarf, Leftovers..." />
                  <datalist id="held-items-datalist">
                    ${HELD_ITEM_OPTIONS.map(it => `<option value="${it}"></option>`).join('')}
                  </datalist>
                </div>
                <div class="ctrl-row">
                  <label>Habilidade</label>
                  <select id="ed-ability" class="select-field full">
                    ${p.abilities.map(a => `<option value="${a.name}" ${m.ability === a.name ? 'selected' : ''}>${a.name}${a.isHidden ? ' (Hidden)' : ''}</option>`).join('')}
                  </select>
                </div>
              </div>

              <div class="ctrl-row" style="margin-top:10px;">
                <label>4 Golpes (digite ou escolha dos golpes que ${p.name} aprende)</label>
                <div class="moves-edit-grid">
                  ${[0, 1, 2, 3].map(mi => `
                    <input list="moves-list-${p.id}" class="select-field full ed-move" data-move-idx="${mi}" value="${((m.moves && m.moves[mi]) || '').replace(/"/g, '&quot;')}" placeholder="Golpe ${mi + 1}..." />
                  `).join('')}
                </div>
                <datalist id="moves-list-${p.id}">
                  ${learnable.map(mn => `<option value="${mn}"></option>`).join('')}
                </datalist>
              </div>
            </div>

            <div class="editor-col">
              <div class="panel-head-row" style="margin-bottom:8px;">
                <strong id="ed-ev-total">Spread de EVs (${evTotal} / 510)</strong>
                <div class="quick-chips">
                  <button class="mini-chip" data-ev-preset="phys">252 Atk/Spe</button>
                  <button class="mini-chip" data-ev-preset="spec">252 SpA/Spe</button>
                  <button class="mini-chip" data-ev-preset="tankp">252 HP/Def</button>
                  <button class="mini-chip" data-ev-preset="tanks">252 HP/SpD</button>
                  <button class="mini-chip" data-ev-preset="zero">Zerar</button>
                </div>
              </div>
              <div class="ev-sliders-list">
                ${p.stats.map(s => {
                  const ev = m.evs[s.name] || 0;
                  const realVal = calculateRealStat(s.name, s.value, 31, ev, m.level || 50, m.nature);
                  return `
                    <div class="ev-row">
                      <span class="ev-lbl">${STAT_META[s.name].short}</span>
                      <input type="range" min="0" max="252" step="4" value="${ev}" class="ed-ev-range" data-ev-stat="${s.name}" data-base-val="${s.value}" />
                      <span class="mono-meta ev-num" data-ev-num="${s.name}">${ev}</span>
                      <strong class="ev-final" data-ev-final="${s.name}" title="Stat final calculado no Nv. ${m.level || 50}">${realVal}</strong>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  const pokemonList = team.members.map(m => detailMap.get(m.id)).filter(Boolean);
  let analyticsHtml = '';
  if (pokemonList.length > 0) {
    const an = getTeamAnalysis(pokemonList);
    const speedTiers = team.members
      .map(m => {
        const p = detailMap.get(m.id);
        if (!p) return null;
        const baseSpe = p.stats.find(s => s.name === 'speed')?.value || 50;
        let spe = calculateRealStat('speed', baseSpe, 31, m.evs?.speed || 0, m.level || 50, m.nature);
        const hasScarf = (m.item || '').toLowerCase().includes('choice scarf');
        if (hasScarf) spe = Math.floor(spe * 1.5);
        return { name: p.name, spe, hasScarf, level: m.level || 50 };
      })
      .filter(Boolean)
      .sort((a, b) => b.spe - a.spe);

    analyticsHtml = `
      <div class="team-analytics-pro">
        <div class="ledger-panel">
          <h3>Fraquezas Críticas &amp; Cobertura STAB</h3>
          <div style="margin:8px 0 12px;">
            <span class="mono-meta">FRAQUEZAS DESCOBERTAS (2+ NO TIME):</span>
            <div class="type-pile" style="margin-top:6px;">
              ${an.criticalWeaknesses.length ? an.criticalWeaknesses.map(typeStamp).join('') : '<span class="stat-pill up">Excelente! Sem fraquezas críticas acumuladas.</span>'}
            </div>
          </div>
          <div style="margin-bottom:12px;">
            <span class="mono-meta">COBERTURA OFENSIVA STAB (${an.coveredCount}/18 TIPOS):</span>
            <div class="type-pile" style="margin-top:6px;">
              ${an.uncoveredTypes.length ? `<span class="mono-meta" style="margin-right:6px;">Faltando:</span> ${an.uncoveredTypes.map(typeStamp).join('')}` : '<span class="stat-pill up">Cobertura STAB 18/18 completa!</span>'}
            </div>
          </div>
          <div class="mono-meta">BST Médio do Time: <strong>${an.statAvg.total}</strong></div>
        </div>

        <div class="ledger-panel">
          <h3>Speed Tiers Reais da Equipe</h3>
          <p class="mono-meta" style="margin-bottom:10px;">Considerando Nível, EVs, Natureza e Choice Scarf (1.5x)</p>
          <div class="speed-tier-list">
            ${speedTiers.map(st => `
              <div class="speed-tier-row">
                <strong>${st.name}</strong>
                <span class="mono-meta">Nv.${st.level}${st.hasScarf ? ' · Scarf 1.5x' : ''}</span>
                <span class="stat-pill up">${st.spe} SPE</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="team-add-sheet">
      <div class="autocomplete-wrap">
        <span class="field-ico">${ICONS.plus}</span>
        <input type="text" id="team-pro-search" placeholder="Adicionar Pokémon ao time ativo (ex: Garchomp, Breloom, 1000)..." autocomplete="off" />
        <div class="autocomplete-dropdown hidden" id="team-pro-dropdown"></div>
      </div>
    </div>
    <div class="team-slots-pro-grid">${slotsHtml.join('')}</div>
    ${editorHtml}
    ${analyticsHtml}
  `;
}

function renderTemplatesContent() {
  return `
    <div class="wiki-items-grid">
      ${TEAM_TEMPLATES.map(tpl => `
        <article class="wiki-card">
          <div class="wiki-card-head">
            <h3>${tpl.name}</h3>
            <span class="mod-pill">${tpl.tag}</span>
          </div>
          <p class="wiki-effect">${tpl.desc}</p>
          <div class="tpl-members-strip">
            ${tpl.members.map(m => `
              <div class="tpl-mini-poke" title="${m.item} · ${m.nature}">
                <div class="tpl-poke-icon-wrap">
                  <img src="${getArtworkUrl(m.id, false)}" alt="" width="44" height="44" />
                  ${itemMiniIcon(m.item)}
                </div>
                <span>${m.item.split(' ')[0]}</span>
              </div>
            `).join('')}
          </div>
          <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
            <button class="tactile-btn primary" data-load-tpl="${tpl.id}">Carregar no Time Ativo</button>
            <button class="tactile-btn" data-new-from-tpl="${tpl.id}">Criar Novo Time com este</button>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

function renderSynergyContent(team, detailMap) {
  const pokemonList = team.members.map(m => detailMap.get(m.id)).filter(Boolean);
  const existingIds = new Set(team.members.map(m => m.id));
  const an = getTeamAnalysis(pokemonList);

  const scored = SYNERGY_POOL
    .filter(c => !existingIds.has(c.id))
    .map(c => {
      let score = 0;
      const reasons = [];
      for (const weakType of an.criticalWeaknesses) {
        const m = getMultiplier(weakType, c.types);
        if (m === 0) { score += 5; reasons.push(`Imune a ${TYPES[weakType].pt}`); }
        else if (m < 1) { score += 3; reasons.push(`Resiste a ${TYPES[weakType].pt}`); }
      }
      for (const uncov of an.uncoveredTypes) {
        const best = Math.max(...c.types.map(t => getMultiplier(t, [uncov])));
        if (best > 1) { score += 2; reasons.push(`Cobre ${TYPES[uncov].pt}`); }
      }
      if (pokemonList.length === 0) {
        score = 4;
        reasons.push('Excelente peça inicial');
      }
      return { ...c, score, reasons: reasons.slice(0, 3) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  return `
    <div class="ledger-panel">
      <div class="panel-head-row" style="margin-bottom:12px;">
        <div>
          <h3>Sugestões Inteligentes de Sinergia</h3>
          <p class="mono-meta">Calculadas para fechar as fraquezas críticas e falhas de cobertura STAB do time "${team.name}"</p>
        </div>
        <span class="mono-meta">${team.members.length}/6 preenchidos</span>
      </div>
      <div class="wiki-items-grid">
        ${scored.map(s => `
          <article class="wiki-card">
            <div style="display:flex;align-items:center;gap:12px;">
              <img src="${getArtworkUrl(s.id, false)}" alt="${s.name}" width="64" height="64" />
              <div style="flex:1;">
                <h4 style="font-size:16px;margin:0;">${s.name}</h4>
                <div class="type-pile" style="margin:4px 0;">${s.types.map(typeStamp).join('')}</div>
                <div class="mono-meta">${s.role}</div>
              </div>
            </div>
            <div class="wiki-meta-line" style="margin-top:8px;">
              <strong>Por que encaixa:</strong> ${s.reasons.length ? s.reasons.join(' · ') : 'Aumenta estabilidade defensiva geral'}
            </div>
            <button class="tactile-btn primary" style="margin-top:10px;" data-add-synergy="${s.id}" ${team.members.length >= 6 ? 'disabled' : ''}>
              ${team.members.length >= 6 ? 'Time Cheio (6/6)' : '+ Adicionar ao Time'}
            </button>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}

function buildShowdownExport(team, detailMap) {
  return team.members.map(m => {
    const p = detailMap.get(m.id);
    if (!p) return '';
    const lines = [`${p.name}${m.item ? ` @ ${m.item}` : ''}`];
    if (m.ability) lines.push(`Ability: ${m.ability}`);
    if (m.level && m.level !== 100) lines.push(`Level: ${m.level}`);
    const evMap = [
      ['hp', 'HP'], ['attack', 'Atk'], ['defense', 'Def'],
      ['special-attack', 'SpA'], ['special-defense', 'SpD'], ['speed', 'Spe'],
    ];
    const evParts = evMap.filter(([k]) => (m.evs?.[k] || 0) > 0).map(([k, lbl]) => `${m.evs[k]} ${lbl}`);
    if (evParts.length) lines.push(`EVs: ${evParts.join(' / ')}`);
    if (m.nature) lines.push(`${m.nature} Nature`);
    (m.moves || []).filter(Boolean).forEach(mv => lines.push(`- ${mv}`));
    return lines.join('\n');
  }).filter(Boolean).join('\n\n');
}

function renderShowdownContent(team, detailMap) {
  const exported = buildShowdownExport(team, detailMap);
  return `
    <div class="team-analytics-pro">
      <div class="ledger-panel">
        <div class="panel-head-row" style="margin-bottom:8px;">
          <h3>Exportar Time (Formato Showdown)</h3>
          <button class="tactile-btn primary" id="btn-copy-showdown">Copiar Texto</button>
        </div>
        <textarea id="showdown-export-box" class="showdown-area" readonly>${exported || '// Adicione Pokémon ao time para gerar o export Showdown.'}</textarea>
      </div>
      <div class="ledger-panel">
        <div class="panel-head-row" style="margin-bottom:8px;">
          <h3>Importar Time (Cole do Showdown / Smogon)</h3>
          <button class="tactile-btn primary" id="btn-import-showdown">Importar para o Time Ativo</button>
        </div>
        <textarea id="showdown-import-box" class="showdown-area" placeholder="Cole aqui um time no formato Pokémon Showdown (ex:
Garchomp @ Rocky Helmet
Ability: Rough Skin
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Earthquake
- Stealth Rock)"></textarea>
      </div>
    </div>
  `;
}

function parseShowdownImport(text, allIndex) {
  const blocks = text.trim().split(/\n\s*\n/).slice(0, 6);
  const parsed = [];
  const statKeyMap = { hp: 'hp', atk: 'attack', def: 'defense', spa: 'special-attack', spd: 'special-defense', spe: 'speed' };

  for (const blk of blocks) {
    const lines = blk.split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    const first = lines[0];
    const [leftPart, itemPart] = first.split('@').map(s => s.trim());
    let cleanName = leftPart.replace(/\([MF]\)/g, '').trim();
    const parenMatch = cleanName.match(/\(([^)]+)\)/);
    if (parenMatch) cleanName = parenMatch[1].trim();

    const hit = allIndex.find(
      x => x.name.toLowerCase() === cleanName.toLowerCase() || x.rawName.toLowerCase() === cleanName.toLowerCase().replace(/\s+/g, '-')
    );
    if (!hit) continue;

    const m = makeEmptyMember(hit.id);
    if (itemPart) m.item = itemPart;
    const moves = [];

    for (let i = 1; i < lines.length; i++) {
      const l = lines[i];
      if (l.startsWith('Ability:')) m.ability = l.replace('Ability:', '').trim();
      else if (l.startsWith('Level:')) m.level = Math.max(1, Math.min(100, Number(l.replace('Level:', '').trim()) || 50));
      else if (l.endsWith('Nature')) m.nature = l.replace('Nature', '').trim();
      else if (l.startsWith('EVs:')) {
        const parts = l.replace('EVs:', '').split('/');
        parts.forEach(p => {
          const match = p.trim().match(/^(\d+)\s+(\w+)$/);
          if (match) {
            const k = statKeyMap[match[2].toLowerCase()];
            if (k) m.evs[k] = Math.min(252, Number(match[1]));
          }
        });
      } else if (l.startsWith('-')) {
        moves.push(l.slice(1).trim());
      }
    }
    m.moves = [moves[0] || '', moves[1] || '', moves[2] || '', moves[3] || ''];
    parsed.push(m);
  }
  return parsed;
}

function bindTeamProEvents({ allIndex, openModalFn, showToast, team }) {
  const rerender = () => renderTeamProView({ allIndex, openModalFn, showToast });

  document.querySelectorAll('[data-select-team]').forEach(btn => {
    btn.onclick = () => {
      teamPro.store.activeTeamId = btn.dataset.selectTeam;
      teamPro.editingIndex = null;
      teamPro.renamingTeam = false;
      saveTeamsStore();
      rerender();
    };
  });

  const btnNew = document.getElementById('btn-new-team');
  if (btnNew) btnNew.onclick = () => {
    const id = 'team_' + Date.now();
    teamPro.store.teams.push({ id, name: `Time ${teamPro.store.teams.length + 1}`, members: [] });
    teamPro.store.activeTeamId = id;
    teamPro.editingIndex = null;
    teamPro.renamingTeam = false;
    saveTeamsStore();
    rerender();
  };

  // Renomeação inline (sem window.prompt!)
  const btnRen = document.getElementById('btn-rename-team');
  if (btnRen) btnRen.onclick = () => {
    teamPro.renamingTeam = true;
    rerender();
    const inp = document.getElementById('input-rename-team');
    if (inp) { inp.focus(); inp.select(); }
  };
  const btnSaveRen = document.getElementById('btn-save-rename');
  const inpRen = document.getElementById('input-rename-team');
  if (btnSaveRen && inpRen) {
    const applyRename = () => {
      const val = inpRen.value.trim();
      if (val) team.name = val.slice(0, 28);
      teamPro.renamingTeam = false;
      saveTeamsStore();
      rerender();
    };
    btnSaveRen.onclick = applyRename;
    inpRen.onkeydown = e => {
      if (e.key === 'Enter') applyRename();
      if (e.key === 'Escape') { teamPro.renamingTeam = false; rerender(); }
    };
  }
  const btnCancelRen = document.getElementById('btn-cancel-rename');
  if (btnCancelRen) btnCancelRen.onclick = () => { teamPro.renamingTeam = false; rerender(); };

  const btnDup = document.getElementById('btn-dup-team');
  if (btnDup) btnDup.onclick = () => {
    const id = 'team_' + Date.now();
    teamPro.store.teams.push({
      id,
      name: `${team.name} (Cópia)`.slice(0, 28),
      members: JSON.parse(JSON.stringify(team.members)),
    });
    teamPro.store.activeTeamId = id;
    saveTeamsStore();
    rerender();
    showToast('Time duplicado!');
  };

  const btnDel = document.getElementById('btn-del-team');
  if (btnDel) btnDel.onclick = () => {
    if (teamPro.store.teams.length <= 1) return;
    teamPro.store.teams = teamPro.store.teams.filter(t => t.id !== team.id);
    teamPro.store.activeTeamId = teamPro.store.teams[0].id;
    teamPro.editingIndex = null;
    teamPro.renamingTeam = false;
    saveTeamsStore();
    rerender();
    showToast('Time excluído.');
  };

  document.querySelectorAll('[data-team-sub]').forEach(btn => {
    btn.onclick = () => {
      teamPro.subMode = btn.dataset.teamSub;
      rerender();
    };
  });

  // Busca para adicionar Pokémon no builder
  const sInput = document.getElementById('team-pro-search');
  const sDd = document.getElementById('team-pro-dropdown');
  if (sInput && sDd && allIndex.length) {
    sInput.oninput = () => {
      const q = sInput.value.trim().toLowerCase();
      if (!q) { sDd.classList.add('hidden'); return; }
      const hits = allIndex.filter(x => x.name.toLowerCase().includes(q) || String(x.id) === q).slice(0, 7);
      if (!hits.length) { sDd.classList.add('hidden'); return; }
      sDd.innerHTML = hits.map(h => `
        <button class="autocomplete-item" type="button" data-pick-add="${h.id}">
          <img src="${getArtworkUrl(h.id, false)}" alt="" width="28" height="28" />
          <span>${h.name}</span>
          <span class="mono-meta">${formatId(h.id)}</span>
        </button>
      `).join('');
      sDd.classList.remove('hidden');
      sDd.querySelectorAll('[data-pick-add]').forEach(b => {
        b.onclick = () => {
          sDd.classList.add('hidden');
          togglePokemonInActiveTeam(Number(b.dataset.pickAdd), showToast);
          rerender();
        };
      });
    };
    sInput.onblur = () => setTimeout(() => sDd.classList.add('hidden'), 180);
  }

  document.querySelectorAll('[data-edit-slot]').forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.editSlot);
      teamPro.editingIndex = teamPro.editingIndex === i ? null : i;
      rerender();
    };
  });
  document.querySelectorAll('[data-remove-slot]').forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.removeSlot);
      team.members.splice(i, 1);
      if (teamPro.editingIndex === i) teamPro.editingIndex = null;
      else if (teamPro.editingIndex !== null && teamPro.editingIndex > i) teamPro.editingIndex--;
      saveTeamsStore();
      rerender();
    };
  });
  document.querySelectorAll('[data-open-poke]').forEach(el => {
    el.onclick = () => openModalFn && openModalFn(Number(el.dataset.openPoke));
  });

  // Eventos do Editor de Slot (sliders suaves sem perder o arraste!)
  if (teamPro.editingIndex !== null && team.members[teamPro.editingIndex]) {
    const m = team.members[teamPro.editingIndex];
    const closeBtn = document.getElementById('btn-close-slot-editor');
    if (closeBtn) closeBtn.onclick = () => { teamPro.editingIndex = null; rerender(); };

    const lvl = document.getElementById('ed-level');
    if (lvl) lvl.onchange = () => { m.level = Math.max(1, Math.min(100, Number(lvl.value) || 50)); saveTeamsStore(); rerender(); };
    const nat = document.getElementById('ed-nature');
    if (nat) nat.onchange = () => { m.nature = nat.value; saveTeamsStore(); rerender(); };

    const it = document.getElementById('ed-item');
    if (it) {
      it.oninput = () => {
        m.item = it.value.trim();
        saveTeamsStore();
        const icoSlot = document.getElementById('ed-item-icon');
        if (icoSlot) icoSlot.innerHTML = itemMiniIcon(m.item);
      };
      it.onchange = () => rerender();
    }

    const ab = document.getElementById('ed-ability');
    if (ab) ab.onchange = () => { m.ability = ab.value; saveTeamsStore(); rerender(); };

    document.querySelectorAll('.ed-move').forEach(inp => {
      inp.oninput = () => {
        m.moves[Number(inp.dataset.moveIdx)] = inp.value.trim();
        saveTeamsStore();
      };
      inp.onchange = () => rerender();
    });

    document.querySelectorAll('.ed-ev-range').forEach(rng => {
      rng.oninput = () => {
        const stat = rng.dataset.evStat;
        const baseVal = Number(rng.dataset.baseVal) || 50;
        const wanted = Number(rng.value);
        const others = Object.entries(m.evs).reduce((acc, [k, v]) => acc + (k === stat ? 0 : v), 0);
        const clamped = Math.min(wanted, Math.max(0, 510 - others));
        m.evs[stat] = clamped;
        rng.value = String(clamped);
        saveTeamsStore();

        // Atualiza números ao vivo SEM destruir o slider!
        const numEl = document.querySelector(`[data-ev-num="${stat}"]`);
        const finEl = document.querySelector(`[data-ev-final="${stat}"]`);
        const totEl = document.getElementById('ed-ev-total');
        if (numEl) numEl.textContent = String(clamped);
        if (finEl) finEl.textContent = String(calculateRealStat(stat, baseVal, 31, clamped, m.level || 50, m.nature));
        if (totEl) {
          const sum = Object.values(m.evs).reduce((a, b) => a + b, 0);
          totEl.textContent = `Spread de EVs (${sum} / 510)`;
        }
      };
      rng.onchange = () => rerender();
    });

    document.querySelectorAll('[data-ev-preset]').forEach(btn => {
      btn.onclick = () => {
        const pr = btn.dataset.evPreset;
        m.evs = { hp: 0, attack: 0, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 0 };
        if (pr === 'phys') { m.evs.attack = 252; m.evs.speed = 252; m.evs.hp = 4; m.nature = 'Jolly'; }
        else if (pr === 'spec') { m.evs['special-attack'] = 252; m.evs.speed = 252; m.evs.hp = 4; m.nature = 'Timid'; }
        else if (pr === 'tankp') { m.evs.hp = 252; m.evs.defense = 252; m.evs['special-defense'] = 4; m.nature = 'Impish'; }
        else if (pr === 'tanks') { m.evs.hp = 252; m.evs['special-defense'] = 252; m.evs.defense = 4; m.nature = 'Calm'; }
        saveTeamsStore();
        rerender();
      };
    });
  }

  // Templates
  document.querySelectorAll('[data-load-tpl]').forEach(btn => {
    btn.onclick = () => {
      const tpl = TEAM_TEMPLATES.find(t => t.id === btn.dataset.loadTpl);
      if (!tpl) return;
      team.members = JSON.parse(JSON.stringify(tpl.members.map(m => ({ level: 50, ...m }))));
      teamPro.subMode = 'builder';
      teamPro.editingIndex = null;
      saveTeamsStore();
      rerender();
      showToast(`Template "${tpl.name}" carregado!`);
    };
  });
  document.querySelectorAll('[data-new-from-tpl]').forEach(btn => {
    btn.onclick = () => {
      const tpl = TEAM_TEMPLATES.find(t => t.id === btn.dataset.newFromTpl);
      if (!tpl) return;
      const id = 'team_' + Date.now();
      teamPro.store.teams.push({
        id,
        name: tpl.name.slice(0, 26),
        members: JSON.parse(JSON.stringify(tpl.members.map(m => ({ level: 50, ...m })))),
      });
      teamPro.store.activeTeamId = id;
      teamPro.subMode = 'builder';
      teamPro.editingIndex = null;
      saveTeamsStore();
      rerender();
      showToast(`Novo time criado a partir de "${tpl.name}"!`);
    };
  });

  // Auto-Sinergia
  document.querySelectorAll('[data-add-synergy]').forEach(btn => {
    btn.onclick = () => {
      togglePokemonInActiveTeam(Number(btn.dataset.addSynergy), showToast);
      rerender();
    };
  });

  // Showdown Copy / Import (com fallback seguro para iframe!)
  const btnCopy = document.getElementById('btn-copy-showdown');
  if (btnCopy) btnCopy.onclick = async () => {
    const box = document.getElementById('showdown-export-box');
    const ok = await copyTextSafe(box?.value || '', box);
    showToast(ok ? 'Time Showdown copiado!' : 'Selecione o texto e pressione Ctrl+C para copiar.');
  };
  const btnImp = document.getElementById('btn-import-showdown');
  if (btnImp) btnImp.onclick = () => {
    const txt = document.getElementById('showdown-import-box')?.value || '';
    const imported = parseShowdownImport(txt, allIndex);
    if (!imported.length) {
      showToast('Não foi possível reconhecer nenhum Pokémon no texto colado.');
      return;
    }
    team.members = imported;
    teamPro.subMode = 'builder';
    saveTeamsStore();
    rerender();
    showToast(`${imported.length} Pokémon importados do formato Showdown!`);
  };
}
