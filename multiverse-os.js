/**
 * ============================================================================
 * MULTIVERSO OS v3.0 — Modular Interactive Enhancements
 * - Sci-Fi Command Palette (Ctrl+K / /) with full-text search & live preview
 * - Holographic Codex (EMPTY by default — author populates via Studio)
 * - Traveler Sync progress (localStorage) + Fifth Dimension visual unlock
 * - Interactive Star Map constellation canvas (pan, zoom, hover, click)
 * - Public Frequency Theme Switcher (synced with theme.json presets)
 * - Opt-in Generative Ambient Drone (Web Audio API with smart ducking)
 * - Profile / About & Contact Modal
 * - Subtle 1x/session Boot Sequence + PWA Service Worker registration
 * Zero Emojis — Strictly Vector & Geometric Typography
 * ============================================================================
 */
(function(global) {
    'use strict';

    var SYNC_STORAGE_KEY = 'ee_traveler_sync_v1';
    var PRESET_STORAGE_KEY = 'ee_visitor_preset';
    var BOOT_SESSION_KEY = 'ee_booted_v3';

    var osState = {
        decodedIds: [],
        cmdFilter: 'all',
        cmdSelectedIdx: 0,
        cmdMatches: [],
        fullTextCache: {},
        fullTextIndexed: false,
        fullTextIndexing: false,
        fifthDimAnnounced: false,

        // Star Map state
        smOpen: false,
        smNodes: [],
        smLinks: [],
        smScale: 1,
        smOffsetX: 0,
        smOffsetY: 0,
        smDragging: false,
        smDragStartX: 0,
        smDragStartY: 0,
        smHoveredNode: null,
        smRafId: null,

        // Ambient Drone state (OFF by default)
        droneEnabled: false,
        droneCtx: null,
        droneMaster: null,
        droneDucked: false
    };

    function api() {
        return global.EEPortal || null;
    }

    function esc(s) {
        if (api() && api().escapeHtml) return api().escapeHtml(s);
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function getVerbLabel(type) {
        if (type === 'text') return 'LER';
        if (type === 'audio') return 'OUVIR';
        if (type === 'video') return 'ASSISTIR';
        if (type === 'game') return 'JOGAR';
        return 'ARQUIVO';
    }

    /* ------------------------------------------------------------------------
       Toast Channel
       ------------------------------------------------------------------------ */
    var toastTimer = null;
    function showOSToast(message) {
        var el = document.getElementById('os-toast');
        if (!el) return;
        el.textContent = message;
        el.classList.remove('hidden');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function() {
            el.classList.add('hidden');
        }, 3200);
    }

    /* ------------------------------------------------------------------------
       1. Traveler Sync Progress (localStorage) + Visual Easter Egg
       ------------------------------------------------------------------------ */
    function loadSync() {
        try {
            var raw = localStorage.getItem(SYNC_STORAGE_KEY);
            if (raw) {
                var parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) osState.decodedIds = parsed;
            }
        } catch (e) {
            osState.decodedIds = [];
        }
    }

    function saveSync() {
        try {
            localStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify(osState.decodedIds));
        } catch (e) {
            // Ignore quota errors
        }
    }

    function markDecoded(itemId) {
        if (!itemId) return;
        if (osState.decodedIds.indexOf(itemId) === -1) {
            osState.decodedIds.push(itemId);
            saveSync();
        }
        refreshSyncUI();
    }

    function refreshSyncUI() {
        var portal = api();
        if (!portal) return;
        var items = portal.getCatalog().items || [];
        var total = items.length;
        var decodedCount = items.filter(function(i) { return osState.decodedIds.indexOf(i.id) !== -1; }).length;

        var syncText = document.getElementById('hud-sync-text');
        if (syncText) syncText.textContent = 'SYNC ' + decodedCount + '/' + total;

        // Inject subtle DECODIFICADO badge on explored cards
        document.querySelectorAll('.cyber-card[data-id]').forEach(function(card) {
            var id = card.getAttribute('data-id');
            var explored = osState.decodedIds.indexOf(id) !== -1;
            var existing = card.querySelector('.card-decoded-badge');
            if (explored && !existing) {
                var badge = document.createElement('span');
                badge.className = 'card-decoded-badge';
                badge.textContent = '◈ DECODIFICADO';
                card.appendChild(badge);
            }
        });

        // Pure visual UI reward when 100% of published records have been explored
        var unlocked = total > 0 && decodedCount >= total;
        document.body.classList.toggle('fifth-dimension-unlocked', unlocked);
        if (unlocked && !osState.fifthDimAnnounced) {
            osState.fifthDimAnnounced = true;
            showOSToast('◈ PROTOCOLO QUINTA DIMENSÃO DESBLOQUEADO (SYNC 100%)');
        }
    }

    /* ------------------------------------------------------------------------
       2. Public Frequency Theme Switcher (synced with theme.json presets)
       ------------------------------------------------------------------------ */
    function setVisitorThemePreset(presetKey, persist) {
        var portal = api();
        if (!portal) return;
        portal.applyThemePreset(presetKey, true);
        if (persist !== false) {
            try { localStorage.setItem(PRESET_STORAGE_KEY, presetKey); } catch (e) {}
        }
        document.querySelectorAll('#hud-theme-dots .theme-dot').forEach(function(dot) {
            var active = dot.getAttribute('data-preset') === presetKey;
            dot.classList.toggle('active', active);
            dot.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        if (persist !== false && portal.sfx) portal.sfx.switchTab();
    }

    function initThemeDots() {
        var dots = document.querySelectorAll('#hud-theme-dots .theme-dot');
        dots.forEach(function(dot) {
            dot.addEventListener('click', function() {
                setVisitorThemePreset(dot.getAttribute('data-preset'), true);
            });
        });

        try {
            var saved = localStorage.getItem(PRESET_STORAGE_KEY);
            if (saved) {
                setTimeout(function() { setVisitorThemePreset(saved, false); }, 180);
            }
        } catch (e) {}
    }

    /* ------------------------------------------------------------------------
       3. Opt-in Generative Ambient Drone (Web Audio API, ducked automatically)
       ------------------------------------------------------------------------ */
    function toggleAmbientDrone() {
        osState.droneEnabled = !osState.droneEnabled;
        var btn = document.getElementById('btn-ambient-toggle');
        if (btn) {
            btn.classList.toggle('is-active', osState.droneEnabled);
            btn.setAttribute('aria-pressed', osState.droneEnabled ? 'true' : 'false');
        }
        if (osState.droneEnabled) {
            startAmbientDrone();
            showOSToast('◈ DRONE DO CÉREBRO DE MATRIOSCA ATIVADO');
        } else {
            stopAmbientDrone();
            showOSToast('◈ DRONE AMBIENTE DESATIVADO');
        }
    }

    function startAmbientDrone() {
        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!osState.droneCtx) {
            try {
                var ctx = new AudioCtx();
                var master = ctx.createGain();
                master.gain.setValueAtTime(0.0001, ctx.currentTime);

                var filter = ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(180, ctx.currentTime);
                filter.Q.setValueAtTime(1.5, ctx.currentTime);

                var lfo = ctx.createOscillator();
                var lfoGain = ctx.createGain();
                lfo.frequency.setValueAtTime(0.07, ctx.currentTime);
                lfoGain.gain.setValueAtTime(65, ctx.currentTime);
                lfo.connect(lfoGain);
                lfoGain.connect(filter.frequency);

                var osc1 = ctx.createOscillator();
                osc1.type = 'sine';
                osc1.frequency.setValueAtTime(55, ctx.currentTime);

                var osc2 = ctx.createOscillator();
                osc2.type = 'triangle';
                osc2.frequency.setValueAtTime(82.41, ctx.currentTime);

                var g2 = ctx.createGain();
                g2.gain.setValueAtTime(0.32, ctx.currentTime);

                osc1.connect(filter);
                osc2.connect(g2);
                g2.connect(filter);
                filter.connect(master);
                master.connect(ctx.destination);

                osc1.start();
                osc2.start();
                lfo.start();

                osState.droneCtx = ctx;
                osState.droneMaster = master;
            } catch (e) {
                return;
            }
        }
        if (osState.droneCtx.state === 'suspended') {
            osState.droneCtx.resume().catch(function() {});
        }
        updateDroneGain();
    }

    function stopAmbientDrone() {
        if (osState.droneCtx && osState.droneMaster) {
            var now = osState.droneCtx.currentTime;
            osState.droneMaster.gain.cancelScheduledValues(now);
            osState.droneMaster.gain.linearRampToValueAtTime(0.0001, now + 0.35);
        }
    }

    function updateDroneGain() {
        if (!osState.droneCtx || !osState.droneMaster) return;
        var now = osState.droneCtx.currentTime;
        var target = (!osState.droneEnabled) ? 0.0001 : (osState.droneDucked ? 0.002 : 0.042);
        osState.droneMaster.gain.cancelScheduledValues(now);
        osState.droneMaster.gain.linearRampToValueAtTime(target, now + 0.45);
    }

    function onMediaPlaybackStart() {
        osState.droneDucked = true;
        updateDroneGain();
    }

    function onMediaPlaybackStop() {
        osState.droneDucked = false;
        updateDroneGain();
    }

    /* ------------------------------------------------------------------------
       4. Holographic Codex (EMPTY by default — author populates in Studio)
       ------------------------------------------------------------------------ */
    function openCodexModal() {
        var modal = document.getElementById('codex-modal');
        if (!modal) return;
        modal.classList.remove('hidden');
        renderCodexList('');
        var input = document.getElementById('codex-search-input');
        if (input) {
            input.value = '';
            input.focus();
        }
        if (api()) {
            api().syncModalBodyFlag();
            api().sfx.switchTab();
        }
    }

    function closeCodexModal() {
        var modal = document.getElementById('codex-modal');
        if (modal) modal.classList.add('hidden');
        if (api()) api().syncModalBodyFlag();
    }

    function renderCodexList(query) {
        var list = document.getElementById('codex-list');
        if (!list || !api()) return;
        var notes = api().getCatalog().notes || [];
        var q = String(query || '').trim().toLowerCase();

        if (notes.length === 0) {
            list.innerHTML =
                '<div class="codex-empty-state">' +
                    '<span class="codex-empty-glyph">◈</span>' +
                    '<strong>Códice Holográfico pronto para suas criações.</strong><br>' +
                    'Adicione entradas de entidades, conceitos ou notas de universo pela aba <em>Códice &amp; Voz</em> no <code>studio.html</code>.<br>' +
                    'Assim que cadastradas, elas aparecerão aqui e serão linkadas automaticamente dentro dos seus textos.' +
                '</div>';
            return;
        }

        var filtered = notes.filter(function(n) {
            if (!q) return true;
            var blob = ((n.title || '') + ' ' + (n.content || '') + ' ' + (n.category || '') + ' ' + (n.tags || []).join(' ')).toLowerCase();
            return blob.indexOf(q) !== -1;
        });

        if (filtered.length === 0) {
            list.innerHTML = '<div class="codex-empty-state">Nenhuma entrada encontrada para "' + esc(query) + '".</div>';
            return;
        }

        list.innerHTML = filtered.map(function(note) {
            return '<article class="codex-entry">' +
                '<h3 class="codex-entry-title">' + esc(note.title || 'Entrada') + '</h3>' +
                '<p class="codex-entry-body">' + esc(note.content || '') + '</p>' +
            '</article>';
        }).join('');
    }

    // Automatically highlights any author-created Codex titles inside stories
    function autoLinkCodexTerms(container) {
        if (!container || !api()) return;
        var notes = api().getCatalog().notes || [];
        if (notes.length === 0) return;

        var terms = notes
            .map(function(n) { return (n.title || '').trim(); })
            .filter(function(t) { return t.length >= 3; });
        if (terms.length === 0) return;

        var escapedTerms = terms.map(function(t) {
            return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        });
        var regex = new RegExp('\\b(' + escapedTerms.join('|') + ')\\b', 'gi');

        var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
            acceptNode: function(node) {
                var parent = node.parentNode;
                if (!parent) return NodeFilter.FILTER_REJECT;
                var tag = parent.tagName ? parent.tagName.toLowerCase() : '';
                if (tag === 'a' || tag === 'button' || tag === 'code' || tag === 'pre' || tag === 'h1' || tag === 'script' || tag === 'style') {
                    return NodeFilter.FILTER_REJECT;
                }
                return regex.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
            }
        });

        var toReplace = [];
        var curr;
        while ((curr = walker.nextNode())) toReplace.push(curr);

        toReplace.forEach(function(textNode) {
            regex.lastIndex = 0;
            var span = document.createElement('span');
            span.innerHTML = esc(textNode.nodeValue).replace(regex, function(m) {
                return '<button type="button" class="codex-term-link" onclick="openCodexModal(\'' + m.replace(/'/g, "\\'") + '\')">' + m + '</button>';
            });
            textNode.parentNode.replaceChild(span, textNode);
        });
    }

    /* ------------------------------------------------------------------------
       5. Profile / About & Contact Modal
       ------------------------------------------------------------------------ */
    function openProfileModal() {
        var modal = document.getElementById('profile-modal');
        var body = document.getElementById('profile-body');
        var nameEl = document.getElementById('profile-name');
        if (!modal || !body || !api()) return;

        var profile = api().getCatalog().profile || { name: 'Insomnia', role: '', bio: '', links: [] };
        if (nameEl) nameEl.textContent = profile.name || 'Insomnia';

        var linksHtml = '';
        if (Array.isArray(profile.links) && profile.links.length > 0) {
            linksHtml = '<div class="profile-links-grid">' + profile.links.map(function(l) {
                return '<a class="profile-link-btn" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' +
                    '<span>' + esc(l.label || l.url) + '</span>' +
                    '<span aria-hidden="true">↗</span>' +
                '</a>';
            }).join('') + '</div>';
        }

        body.innerHTML =
            (profile.role ? '<div class="profile-role">◈ ' + esc(profile.role) + '</div>' : '') +
            (profile.bio ? '<p class="profile-bio">' + esc(profile.bio) + '</p>' : '') +
            linksHtml;

        modal.classList.remove('hidden');
        api().syncModalBodyFlag();
        api().sfx.switchTab();
    }

    function closeProfileModal() {
        var modal = document.getElementById('profile-modal');
        if (modal) modal.classList.add('hidden');
        if (api()) api().syncModalBodyFlag();
    }

    /* ------------------------------------------------------------------------
       6. Sci-Fi Command Palette (Ctrl+K / /) — Full-Text + System Actions
       ------------------------------------------------------------------------ */
    function getSystemCommands() {
        return [
            { id: 'cmd-quantum', kind: 'command', title: 'Salto Quântico', summary: 'Abrir aleatoriamente um registro do acervo.', action: function() { api().openRandomRecord(); } },
            { id: 'cmd-map', kind: 'command', title: 'Abrir Mapa Estelar', summary: 'Explorar constelação interativa de obras e conexões.', action: openStarMap },
            { id: 'cmd-codex', kind: 'command', title: 'Abrir Códice Holográfico', summary: 'Consultar entradas autorais de entidades e conceitos.', action: openCodexModal },
            { id: 'cmd-contact', kind: 'command', title: 'Sobre & Contato', summary: 'Ver links oficiais e canais do criador.', action: openProfileModal },
            { id: 'cmd-flow', kind: 'command', title: 'Alternar Fluxo Cósmico', summary: 'Pausar ou retomar animação estelar de fundo.', action: function() { api().toggleCosmosMotion(); } },
            { id: 'cmd-drone', kind: 'command', title: 'Alternar Drone Ambiente', summary: 'Ligar/desligar paisagem sonora generativa sutil.', action: toggleAmbientDrone },
            { id: 'cmd-theme-amber', kind: 'command', title: 'Tema: Matrioshka Amber', summary: 'Ativar paleta ouro quente e azul abissal (padrão).', action: function() { setVisitorThemePreset('matrioshka-amber', true); } },
            { id: 'cmd-theme-emerald', kind: 'command', title: 'Tema: Matrix Emerald', summary: 'Ativar paleta esmeralda bio-cibernética.', action: function() { setVisitorThemePreset('matrix-emerald', true); } },
            { id: 'cmd-theme-cyan', kind: 'command', title: 'Tema: Cyber Nebula Cyan', summary: 'Ativar paleta ciano criogênica.', action: function() { setVisitorThemePreset('cyber-nebula-cyan', true); } },
            { id: 'cmd-theme-crimson', kind: 'command', title: 'Tema: Crimson Singularity', summary: 'Ativar paleta carmesim de singularidade.', action: function() { setVisitorThemePreset('crimson-singularity', true); } }
        ];
    }

    async function ensureFullTextIndex() {
        if (osState.fullTextIndexed || osState.fullTextIndexing || !api()) return;
        osState.fullTextIndexing = true;
        var statusEl = document.getElementById('cmd-index-status');
        if (statusEl) statusEl.textContent = 'INDEXANDO TEXTOS...';

        var items = api().getCatalog().items || [];
        var jobs = items.filter(function(i) { return (i.type === 'text' || i.type === 'game') && i.file; }).map(async function(item) {
            try {
                var md = await api().fetchMarkdownFile(item.file);
                if (md) osState.fullTextCache[item.id] = md.replace(/[#*`>_~\[\]()]/g, ' ');
            } catch (e) {}
        });
        await Promise.all(jobs);

        osState.fullTextIndexed = true;
        osState.fullTextIndexing = false;
        if (statusEl) statusEl.textContent = 'ÍNDICE FULL-TEXT PRONTO';
    }

    function renderCommandPalette(rawQuery) {
        var resultsEl = document.getElementById('search-overlay-results');
        if (!resultsEl || !api()) return;

        var qRaw = String(rawQuery || '').trim();
        var isCmdPrefix = qRaw.charAt(0) === '>';
        var q = (isCmdPrefix ? qRaw.slice(1) : qRaw).trim().toLowerCase();
        var filter = isCmdPrefix ? 'commands' : osState.cmdFilter;

        var matches = [];

        if (filter === 'commands' || (filter === 'all' && q)) {
            getSystemCommands().forEach(function(cmd) {
                var blob = (cmd.title + ' ' + cmd.summary).toLowerCase();
                if (!q || blob.indexOf(q) !== -1) {
                    matches.push(cmd);
                }
            });
        }

        if (filter !== 'commands') {
            var items = api().getCatalog().items || [];
            items.forEach(function(item) {
                if (filter !== 'all' && item.type !== filter) return;
                var fullText = osState.fullTextCache[item.id] || '';
                var metaBlob = (
                    (item.title || '') + ' ' +
                    (item.summary || '') + ' ' +
                    (item.category || '') + ' ' +
                    (item.saga || '') + ' ' +
                    (item.tags || []).join(' ')
                ).toLowerCase();
                var fullLower = fullText.toLowerCase();

                if (!q || metaBlob.indexOf(q) !== -1 || fullLower.indexOf(q) !== -1) {
                    var snippet = '';
                    if (q && metaBlob.indexOf(q) === -1 && fullLower.indexOf(q) !== -1) {
                        var pos = fullLower.indexOf(q);
                        var start = Math.max(0, pos - 28);
                        var end = Math.min(fullText.length, pos + q.length + 42);
                        snippet = '…' + fullText.slice(start, end).trim() + '…';
                    }
                    matches.push({ kind: 'item', item: item, snippet: snippet });
                }
            });
        }

        if (!q && filter === 'all') {
            getSystemCommands().slice(0, 4).forEach(function(cmd) {
                matches.push(cmd);
            });
        }

        osState.cmdMatches = matches;
        osState.cmdSelectedIdx = 0;

        if (matches.length === 0) {
            resultsEl.innerHTML = '<div class="search-empty-state">Nenhum registro ou comando encontrado para "' + esc(rawQuery) + '".</div>';
            renderCmdPreview(null);
            return;
        }

        resultsEl.innerHTML = matches.map(function(entry, idx) {
            if (entry.kind === 'command') {
                return '<button type="button" class="search-result-item' + (idx === 0 ? ' is-selected' : '') + '" data-cmd-idx="' + idx + '">' +
                    '<span class="search-result-top">' +
                        '<span class="search-result-title">▸ ' + esc(entry.title) + '</span>' +
                        '<span class="search-result-type type-command">COMANDO</span>' +
                    '</span>' +
                    '<span class="search-result-summary">' + esc(entry.summary) + '</span>' +
                '</button>';
            }
            var it = entry.item;
            return '<button type="button" class="search-result-item' + (idx === 0 ? ' is-selected' : '') + '" data-cmd-idx="' + idx + '">' +
                '<span class="search-result-top">' +
                    '<span class="search-result-title">' + esc(it.title) + '</span>' +
                    '<span class="search-result-type type-' + esc(it.type) + '">' + getVerbLabel(it.type) + '</span>' +
                '</span>' +
                (it.summary ? '<span class="search-result-summary">' + esc(it.summary) + '</span>' : '') +
                (entry.snippet ? '<span class="cmd-snippet">' + esc(entry.snippet) + '</span>' : '') +
            '</button>';
        }).join('');

        resultsEl.querySelectorAll('.search-result-item').forEach(function(btn) {
            var idx = parseInt(btn.getAttribute('data-cmd-idx'), 10);
            btn.addEventListener('mouseenter', function() { selectCmdIndex(idx); });
            btn.addEventListener('click', function() { executeCmdIndex(idx); });
        });

        renderCmdPreview(matches[0]);
    }

    function selectCmdIndex(idx) {
        if (!osState.cmdMatches.length) return;
        osState.cmdSelectedIdx = (idx + osState.cmdMatches.length) % osState.cmdMatches.length;
        var resultsEl = document.getElementById('search-overlay-results');
        if (!resultsEl) return;
        resultsEl.querySelectorAll('.search-result-item').forEach(function(btn, i) {
            btn.classList.toggle('is-selected', i === osState.cmdSelectedIdx);
            if (i === osState.cmdSelectedIdx) btn.scrollIntoView({ block: 'nearest' });
        });
        renderCmdPreview(osState.cmdMatches[osState.cmdSelectedIdx]);
    }

    function executeCmdIndex(idx) {
        var entry = osState.cmdMatches[idx];
        if (!entry || !api()) return;
        if (typeof global.closeSearchOverlay === 'function') global.closeSearchOverlay();
        if (entry.kind === 'command') {
            entry.action();
        } else {
            var it = entry.item;
            if (it.type === 'text' || it.type === 'game') api().openStory(it.slug || it.id);
            else if (it.type === 'audio') api().navigateTo('audios');
            else if (it.type === 'video') api().navigateTo('videos');
        }
    }

    function renderCmdPreview(entry) {
        var pane = document.getElementById('cmd-preview-pane');
        if (!pane) return;
        if (!entry) {
            pane.innerHTML = '<div class="cmd-preview-empty"><span class="cmd-preview-glyph">ƎƎ</span><span>INSPEÇÃO HOLOGRÁFICA</span></div>';
            return;
        }
        if (entry.kind === 'command') {
            pane.innerHTML =
                '<span class="cmd-preview-tag">◈ AÇÃO DO SISTEMA</span>' +
                '<h3 class="cmd-preview-title">' + esc(entry.title) + '</h3>' +
                '<p class="cmd-preview-desc">' + esc(entry.summary) + '</p>' +
                '<div class="cmd-preview-tags"><span class="cmd-preview-chip">PRESSIONE ENTER</span></div>';
            return;
        }
        var it = entry.item;
        var coverHtml = it.coverImage
            ? '<img src="' + esc(it.coverImage) + '" alt="' + esc(it.title) + '" class="cmd-preview-cover">'
            : '';
        var tagsHtml = (it.tags || []).map(function(t) {
            return '<span class="cmd-preview-chip">' + esc(t) + '</span>';
        }).join('');
        pane.innerHTML =
            coverHtml +
            '<span class="cmd-preview-tag">◈ ' + getVerbLabel(it.type) + (it.saga ? ' // ' + esc(it.saga) : '') + '</span>' +
            '<h3 class="cmd-preview-title">' + esc(it.title) + '</h3>' +
            '<p class="cmd-preview-desc">' + esc(it.summary || '') + '</p>' +
            (entry.snippet ? '<div class="cmd-snippet">' + esc(entry.snippet) + '</div>' : '') +
            (tagsHtml ? '<div class="cmd-preview-tags">' + tagsHtml + '</div>' : '');
    }

    function upgradeCommandPalette() {
        var origOpen = global.openSearchOverlay;
        global.openSearchOverlay = function() {
            if (origOpen) origOpen();
            ensureFullTextIndex();
            var inp = document.getElementById('overlay-search-input');
            renderCommandPalette(inp ? inp.value : '');
        };

        var input = document.getElementById('overlay-search-input');
        if (input) {
            input.addEventListener('input', function(e) {
                renderCommandPalette(e.target.value);
            });
            input.addEventListener('keydown', function(e) {
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    selectCmdIndex(osState.cmdSelectedIdx + 1);
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    selectCmdIndex(osState.cmdSelectedIdx - 1);
                } else if (e.key === 'Enter' && osState.cmdMatches.length > 0) {
                    e.preventDefault();
                    executeCmdIndex(osState.cmdSelectedIdx);
                }
            });
        }

        document.querySelectorAll('#cmd-mode-tabs .cmd-tab').forEach(function(tab) {
            tab.addEventListener('click', function() {
                document.querySelectorAll('#cmd-mode-tabs .cmd-tab').forEach(function(t) {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');
                osState.cmdFilter = tab.getAttribute('data-cmd-filter') || 'all';
                renderCommandPalette(input ? input.value : '');
                if (api()) api().sfx.switchTab();
            });
        });
    }

    /* ------------------------------------------------------------------------
       7. Interactive Star Map Constellation (Canvas 2D)
       ------------------------------------------------------------------------ */
    var TYPE_COLORS = {
        text: '#e6a817',
        audio: '#00f0ff',
        video: '#00ff9d',
        game: '#c084fc'
    };

    function buildStarMapGraph() {
        var items = (api() && api().getCatalog().items) || [];
        var nodes = [];
        var links = [];
        var sagas = [];
        items.forEach(function(it) {
            var s = it.saga || 'Geral';
            if (sagas.indexOf(s) === -1) sagas.push(s);
        });

        items.forEach(function(it, idx) {
            var sagaIdx = sagas.indexOf(it.saga || 'Geral');
            var ringRadius = 115 + (sagaIdx * 52);
            var angle = (idx / Math.max(1, items.length)) * Math.PI * 2 + (sagaIdx * 0.45);
            nodes.push({
                id: it.id,
                item: it,
                x: Math.cos(angle) * ringRadius,
                y: Math.sin(angle) * ringRadius,
                r: it.type === 'game' ? 11 : (it.type === 'text' ? 10 : 8),
                color: TYPE_COLORS[it.type] || '#e6a817'
            });
        });

        // Explicit relatedIds links (gold) + shared tag links (cyan)
        for (var i = 0; i < nodes.length; i++) {
            for (var j = i + 1; j < nodes.length; j++) {
                var a = nodes[i].item;
                var b = nodes[j].item;
                var explicit = (Array.isArray(a.relatedIds) && (a.relatedIds.indexOf(b.id) !== -1 || a.relatedIds.indexOf(b.slug) !== -1)) ||
                               (Array.isArray(b.relatedIds) && (b.relatedIds.indexOf(a.id) !== -1 || b.relatedIds.indexOf(a.slug) !== -1));
                if (explicit) {
                    links.push({ a: nodes[i], b: nodes[j], kind: 'gold' });
                } else if (a.saga && b.saga && a.saga === b.saga) {
                    links.push({ a: nodes[i], b: nodes[j], kind: 'cyan' });
                }
            }
        }
        osState.smNodes = nodes;
        osState.smLinks = links;
    }

    function drawStarMap() {
        var canvas = document.getElementById('starmap-canvas');
        if (!canvas || !osState.smOpen) return;
        var rect = canvas.parentNode.getBoundingClientRect();
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
            canvas.width = Math.floor(rect.width * dpr);
            canvas.height = Math.floor(rect.height * dpr);
        }
        var ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, rect.width, rect.height);

        var cx = rect.width * 0.5 + osState.smOffsetX;
        var cy = rect.height * 0.5 + osState.smOffsetY;
        var s = osState.smScale;

        // Concentric orbital rings
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(s, s);
        [115, 167, 219, 271].forEach(function(rad, i) {
            ctx.beginPath();
            ctx.strokeStyle = i % 2 === 0 ? 'rgba(230,168,23,0.16)' : 'rgba(0,240,255,0.12)';
            ctx.setLineDash([4, 8]);
            ctx.lineWidth = 1;
            ctx.arc(0, 0, rad, 0, Math.PI * 2);
            ctx.stroke();
        });
        ctx.setLineDash([]);

        // Links
        osState.smLinks.forEach(function(lk) {
            ctx.beginPath();
            ctx.strokeStyle = lk.kind === 'gold' ? 'rgba(230,168,23,0.55)' : 'rgba(0,240,255,0.22)';
            ctx.lineWidth = lk.kind === 'gold' ? 1.8 : 1;
            ctx.moveTo(lk.a.x, lk.a.y);
            ctx.lineTo(lk.b.x, lk.b.y);
            ctx.stroke();
        });

        // Core emblem
        ctx.fillStyle = '#07101f';
        ctx.strokeStyle = 'rgba(230,168,23,0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e6a817';
        ctx.font = '700 18px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ƎƎ', 0, 1);

        // Nodes
        osState.smNodes.forEach(function(n) {
            var isHover = osState.smHoveredNode && osState.smHoveredNode.id === n.id;
            var explored = osState.decodedIds.indexOf(n.id) !== -1;

            ctx.beginPath();
            ctx.fillStyle = isHover ? '#ffffff' : n.color;
            ctx.shadowColor = n.color;
            ctx.shadowBlur = isHover ? 20 : 10;
            ctx.arc(n.x, n.y, isHover ? n.r + 3 : n.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;

            if (explored) {
                ctx.beginPath();
                ctx.strokeStyle = '#00ff9d';
                ctx.lineWidth = 1.5;
                ctx.arc(n.x, n.y, n.r + 6, 0, Math.PI * 2);
                ctx.stroke();
            }

            ctx.fillStyle = isHover ? '#ffffff' : '#c9d7e8';
            ctx.font = '600 11px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            var label = n.item.title.length > 22 ? n.item.title.slice(0, 20) + '…' : n.item.title;
            ctx.fillText(label, n.x, n.y + n.r + 9);
        });

        ctx.restore();
    }

    function openStarMap() {
        var modal = document.getElementById('starmap-modal');
        if (!modal || !api()) return;
        buildStarMapGraph();
        osState.smOpen = true;
        modal.classList.remove('hidden');
        api().syncModalBodyFlag();
        api().sfx.openArchive();
        drawStarMap();
    }

    function closeStarMap() {
        var modal = document.getElementById('starmap-modal');
        osState.smOpen = false;
        if (modal) modal.classList.add('hidden');
        if (api()) api().syncModalBodyFlag();
    }

    function zoomStarMap(factor) {
        osState.smScale = Math.max(0.5, Math.min(2.6, osState.smScale * factor));
        drawStarMap();
    }

    function resetStarMap() {
        osState.smScale = 1;
        osState.smOffsetX = 0;
        osState.smOffsetY = 0;
        drawStarMap();
    }

    function hitTestStarNode(clientX, clientY) {
        var canvas = document.getElementById('starmap-canvas');
        if (!canvas) return null;
        var rect = canvas.getBoundingClientRect();
        var mx = (clientX - rect.left - rect.width * 0.5 - osState.smOffsetX) / osState.smScale;
        var my = (clientY - rect.top - rect.height * 0.5 - osState.smOffsetY) / osState.smScale;
        for (var i = osState.smNodes.length - 1; i >= 0; i--) {
            var n = osState.smNodes[i];
            var dx = mx - n.x;
            var dy = my - n.y;
            if (dx * dx + dy * dy <= (n.r + 12) * (n.r + 12)) return n;
        }
        return null;
    }

    function initStarMapEvents() {
        var canvas = document.getElementById('starmap-canvas');
        var tooltip = document.getElementById('starmap-tooltip');
        if (!canvas) return;

        canvas.addEventListener('pointerdown', function(e) {
            var hit = hitTestStarNode(e.clientX, e.clientY);
            if (hit) {
                closeStarMap();
                var it = hit.item;
                if (it.type === 'text' || it.type === 'game') api().openStory(it.slug || it.id);
                else if (it.type === 'audio') api().navigateTo('audios');
                else if (it.type === 'video') api().navigateTo('videos');
                return;
            }
            osState.smDragging = true;
            osState.smDragStartX = e.clientX - osState.smOffsetX;
            osState.smDragStartY = e.clientY - osState.smOffsetY;
        });

        window.addEventListener('pointerup', function() { osState.smDragging = false; });

        canvas.addEventListener('pointermove', function(e) {
            if (osState.smDragging) {
                osState.smOffsetX = e.clientX - osState.smDragStartX;
                osState.smOffsetY = e.clientY - osState.smDragStartY;
                drawStarMap();
                return;
            }
            var hit = hitTestStarNode(e.clientX, e.clientY);
            osState.smHoveredNode = hit;
            if (tooltip) {
                if (hit) {
                    var rect = canvas.getBoundingClientRect();
                    var explored = osState.decodedIds.indexOf(hit.id) !== -1;
                    tooltip.innerHTML =
                        '<div class="starmap-tooltip-meta">' + getVerbLabel(hit.item.type) + (hit.item.saga ? ' // ' + esc(hit.item.saga) : '') + '</div>' +
                        '<div>' + esc(hit.item.title) + '</div>' +
                        '<div class="starmap-tooltip-status">' + (explored ? '◈ DECODIFICADO' : '◦ NÃO EXPLORADO') + '</div>';
                    tooltip.style.left = Math.min(rect.width - 230, Math.max(12, e.clientX - rect.left + 16)) + 'px';
                    tooltip.style.top = Math.min(rect.height - 80, Math.max(12, e.clientY - rect.top + 16)) + 'px';
                    tooltip.classList.remove('hidden');
                } else {
                    tooltip.classList.add('hidden');
                }
            }
            drawStarMap();
        });

        canvas.addEventListener('wheel', function(e) {
            e.preventDefault();
            zoomStarMap(e.deltaY < 0 ? 1.12 : 0.89);
        }, { passive: false });

        window.addEventListener('resize', function() {
            if (osState.smOpen) drawStarMap();
        });
    }

    /* ------------------------------------------------------------------------
       8. One-Time Subtle Boot Sequence (Skippable, respects reduced-motion)
       ------------------------------------------------------------------------ */
    function dismissBootOverlay() {
        var el = document.getElementById('boot-overlay');
        if (!el || el.classList.contains('hidden')) return;
        el.classList.add('is-fading');
        setTimeout(function() { el.classList.add('hidden'); }, 360);
    }

    function maybeRunBootSequence() {
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) return;
        try {
            if (sessionStorage.getItem(BOOT_SESSION_KEY) === '1') return;
            sessionStorage.setItem(BOOT_SESSION_KEY, '1');
        } catch (e) { return; }

        var el = document.getElementById('boot-overlay');
        if (!el) return;
        el.classList.remove('hidden');
        setTimeout(dismissBootOverlay, 680);
    }

    /* ------------------------------------------------------------------------
       9. PWA Service Worker Registration
       ------------------------------------------------------------------------ */
    function registerServiceWorker() {
        if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
            navigator.serviceWorker.register('./sw.js').catch(function() {});
        }
    }

    /* ------------------------------------------------------------------------
       Global Keyboard ESC Support for New Modals
       ------------------------------------------------------------------------ */
    window.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' || e.key === 'Esc') {
            var sm = document.getElementById('starmap-modal');
            if (sm && !sm.classList.contains('hidden')) { closeStarMap(); return; }
            var cx = document.getElementById('codex-modal');
            if (cx && !cx.classList.contains('hidden')) { closeCodexModal(); return; }
            var pf = document.getElementById('profile-modal');
            if (pf && !pf.classList.contains('hidden')) { closeProfileModal(); return; }
        }
    });

    /* ------------------------------------------------------------------------
       Public Hooks & Boot
       ------------------------------------------------------------------------ */
    global.openStarMap = openStarMap;
    global.closeStarMap = closeStarMap;
    global.zoomStarMap = zoomStarMap;
    global.resetStarMap = resetStarMap;
    global.openCodexModal = openCodexModal;
    global.closeCodexModal = closeCodexModal;
    global.openProfileModal = openProfileModal;
    global.closeProfileModal = closeProfileModal;
    global.toggleAmbientDrone = toggleAmbientDrone;
    global.dismissBootOverlay = dismissBootOverlay;

    global.MultiverseOS = {
        refreshSyncUI: refreshSyncUI,
        markDecoded: markDecoded,
        onRecordOpened: function(story, bodyEl) {
            if (story && story.id) markDecoded(story.id);
            if (bodyEl) autoLinkCodexTerms(bodyEl);
        },
        onMediaPlaybackStart: onMediaPlaybackStart,
        onMediaPlaybackStop: onMediaPlaybackStop,
        showToast: showOSToast
    };

    function init() {
        loadSync();
        initThemeDots();
        upgradeCommandPalette();
        initStarMapEvents();

        var codexSearch = document.getElementById('codex-search-input');
        if (codexSearch) {
            codexSearch.addEventListener('input', function(e) { renderCodexList(e.target.value); });
        }

        maybeRunBootSequence();
        registerServiceWorker();
        setTimeout(refreshSyncUI, 280);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})(typeof window !== 'undefined' ? window : this);
