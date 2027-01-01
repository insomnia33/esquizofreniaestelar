/**
 * ============================================================================
 * ESQUIZOFRENIA ESTELAR — OS ARQUIVOS DO MULTIVERSO
 * Core Application Engine, Search Overlay & Accessible Story Reader
 * 
 * Features:
 * - Dynamic theme synchronization with theme.json / studio backup
 * - Tri-tier data loader (LocalStorage Studio Backup -> HTTP Fetch -> Embedded Default)
 * - Automatic background animation pause on story reading mode (CosmosEngine.pause('reading'))
 * - Automatic background animation resume on exiting story or navigating tabs (CosmosEngine.resume('reading'))
 * - Accessible reader toolbar with font resizing, contrast themes, and column width
 * - Top-right discreet search trigger and real-time Search Overlay Modal
 * - High-resolution image lightbox modal
 * - Deep linking via URL hash (#story=slug, #section=name)
 * - ZERO EMOJIS: strictly pure vector graphics and geometric typography glyphs
 * ============================================================================
 */

(function(global) {
    'use strict';

    // Built-in Default Catalog Fallback (guarantees 100% offline and file:// functionality)
    var DEFAULT_CATALOG = {
        version: "2.0",
        updatedAt: "2026-10-31T01:30:00Z",
        introFile: "texts/intro.md",
        categories: [
            "Raças & Entidades",
            "Crônicas & Sagas",
            "Transmissões Sonoras",
            "Registros Visuais",
            "Arquivos Técnicos",
            "Arcade & Web Games"
        ],
        items: [
            {
                id: "01-os-arquivistas",
                title: "Os Arquivistas",
                slug: "os-arquivistas",
                type: "text",
                status: "published",
                isDraft: true,
                category: "Raças & Entidades",
                saga: "Cérebro de Matriosca",
                tags: [
                    "Maltuks",
                    "Quinta Dimensão",
                    "Máquinas Sencientes"
                ],
                summary: "Apresentação do primeiro contato com um Maltuk e suas canções em vibrações inexplicáveis traduzidas pelas máquinas sencientes zeladoras do Arquivo.",
                coverImage: "images/maltuk1.webp",
                file: "texts/01_os_arquivistas.md",
                readingTime: 2,
                createdAt: "2025-01-15",
                relatedIds: [
                    "02-metamorphis"
                ]
            },
            {
                id: "02-metamorphis",
                title: "A Saga Metamorphis",
                slug: "a-saga-metamorphis",
                type: "text",
                status: "published",
                isDraft: true,
                category: "Crônicas & Sagas",
                saga: "Conselho Solar da Nova Era",
                tags: [
                    "Conselho Solar",
                    "Maltuks",
                    "Thyrexianos",
                    "Prelúdio do Caos"
                ],
                summary: "Prelúdio do Caos: registros sobre a formação, ascensão e declínio do Conselho Solar da Nova Era e as tensões entre Maltuks e Thyrexianos mecanos.",
                coverImage: "images/conselho_solar_01.webp",
                file: "texts/02_metamorphis.md",
                readingTime: 2,
                createdAt: "2025-02-10",
                relatedIds: [
                    "01-os-arquivistas"
                ]
            },
            {
                id: "video-ilya-breshov",
                title: "Ilya Breshov - dlya nashego zdorov'ya",
                slug: "ilya-breshov-dlya-nashego-zdorovya",
                type: "video",
                status: "published",
                category: "Registros Visuais",
                saga: "Transmissões Terrestres",
                tags: [
                    "Registro Audiovisual",
                    "Ilya Breshov",
                    "Histórico"
                ],
                summary: "Registro audiovisual histórico resgatado dos arquivos terrestres antigos.",
                url: "https://youtu.be/VeegmvsqbcQ",
                createdAt: "2024-12-05",
                relatedIds: []
            },
            {
                id: "video-common-side-effects-johnny-remember-me",
                title: "Common Side Effects - S01E04 - Johnny Remember Me",
                slug: "common-side-effects-s01e04-johnny-remember-me",
                type: "video",
                status: "published",
                category: "Registros Visuais",
                saga: "Transmissões Musicais",
                tags: [
                    "Common Side Effects",
                    "Trilha Sonora",
                    "Registro Audiovisual"
                ],
                summary: "Trecho musical de Common Side Effects (S01E04 — Johnny Remember Me) arquivado nas transmissões visuais.",
                url: "https://youtu.be/znbHZavXucI",
                createdAt: "2026-12-21",
                relatedIds: []
            },
            {
                id: "video-midnight-gospel-ep5-musica-dublada",
                title: "The Midnight Gospel - Episódio 5 - Música Dublada",
                slug: "the-midnight-gospel-episodio-5-musica-dublada",
                type: "video",
                status: "published",
                category: "Registros Visuais",
                saga: "Transmissões Musicais",
                tags: [
                    "The Midnight Gospel",
                    "Música Dublada",
                    "Animação"
                ],
                summary: "Trecho musical dublado do Episódio 5 de The Midnight Gospel.",
                url: "https://youtu.be/TnrLkOcAA1I",
                createdAt: "2026-12-21",
                relatedIds: []
            },
            {
                id: "video-midnight-gospel-ep2-musica-dublada",
                title: "The Midnight Gospel - Episódio 2 - Música Dublada",
                slug: "the-midnight-gospel-episodio-2-musica-dublada",
                type: "video",
                status: "published",
                category: "Registros Visuais",
                saga: "Transmissões Musicais",
                tags: [
                    "The Midnight Gospel",
                    "Música Dublada",
                    "Animação"
                ],
                summary: "Trecho musical dublado do Episódio 2 de The Midnight Gospel.",
                url: "https://youtu.be/x9IvI0Y31RA",
                createdAt: "2026-12-21",
                relatedIds: []
            },
            {
                id: "game-couple-tennis-1999",
                title: "CoupleTennis 1999",
                slug: "couple-tennis-1999",
                type: "game",
                status: "published",
                category: "Arcade & Web Games",
                saga: "Millenium Tournament",
                tags: [
                    "Arcade",
                    "Tênis",
                    "Web Game",
                    "1999"
                ],
                summary: "Millenium Tournament Arcade Tennis — jogo arcade de tênis para navegador. Acesse para jogar, ver capturas e acompanhar notas do desenvolvimento.",
                coverImage: "images/couple_tennis_1999.svg",
                file: "texts/game_couple_tennis.md",
                url: "https://coupletennis.pcesar333.workers.dev/",
                embedGame: true,
                heavyGame: false,
                embedLayout: "portrait",
                embedWidth: "",
                embedHeight: "",
                ctaLabel: "JOGAR AGORA",
                gameSpecs: {
                    platform: "Web / Navegador",
                    status: "Jogável",
                    version: "1999 Arcade",
                    controls: "Teclado / Toque"
                },
                readingTime: 1,
                createdAt: "2026-12-21",
                relatedIds: []
            },
            {
                id: "game-awww2",
                title: "AWWW2",
                slug: "awww2",
                type: "game",
                status: "published",
                isDraft: true,
                category: "Estratégia & Tática",
                saga: "Teatro de Operações HD-2D",
                tags: ["Tático", "WW2", "FEB", "HD-2D", "Three.js"],
                summary: "Estratégia tática em turnos HD-2D inspirada em Advance Wars e Fire Emblem, estrelando a FEB em Monte Castello (1944–1945).",
                coverImage: "images/awww2_monte_castello.webp",
                file: "texts/game_awww2.md",
                url: "",
                embedGame: false,
                heavyGame: false,
                embedLayout: "landscape",
                embedWidth: "",
                embedHeight: "",
                ctaLabel: "EM DESENVOLVIMENTO",
                gameSpecs: {
                    platform: "Web / Three.js HD-2D",
                    status: "Em desenvolvimento",
                    version: "Vertical Slice C1",
                    controls: "Mouse / Teclado"
                },
                readingTime: 2,
                createdAt: "2026-12-23",
                relatedIds: []
            },
            {
                id: "game-daati-travessia-abismo",
                title: "Daati e a Travessia do Abismo",
                slug: "daati-e-a-travessia-do-abismo",
                type: "game",
                status: "published",
                isDraft: true,
                category: "Roguelite & Cardgame",
                saga: "Projeto Daati",
                tags: ["Tarot", "Deckbuilder", "Roguelite", "Místico", "Concept Art"],
                summary: "Cardgame roguelite místico com todos os arcanos do Tarot: deck rotativo de 3 Arcanos Maiores e 12 Menores com passivas, ativas e combos de Ultimate.",
                coverImage: "images/daati_travessia_abismo.svg",
                file: "texts/game_daati.md",
                url: "",
                embedGame: false,
                heavyGame: false,
                embedLayout: "landscape",
                embedWidth: "",
                embedHeight: "",
                ctaLabel: "EM CONCEITO",
                gameSpecs: {
                    platform: "A definir",
                    status: "Conceito / Pré-produção",
                    version: "Projeto Daati",
                    controls: "Cartas / Turnos"
                },
                readingTime: 2,
                createdAt: "2026-12-23",
                relatedIds: []
            },
            {
                id: "game-defenda-a-fazenda",
                title: "Defenda a Fazenda",
                slug: "defenda-a-fazenda",
                type: "game",
                status: "published",
                isDraft: true,
                category: "Base Defense & Co-op",
                saga: "Mechas Agrícolas",
                tags: ["Co-op", "Base Defense", "Mechas", "Godot", "Blender", "Concept Art"],
                summary: "Defesa de base isométrica co-op (1–5 jogadores) com mechas modulares, estética cel-shading industrial-agrícola e ondas de hordas insetídeas.",
                coverImage: "images/defenda_fazenda_key_art.webp",
                file: "texts/game_defenda_a_fazenda.md",
                url: "",
                embedGame: false,
                heavyGame: false,
                embedLayout: "landscape",
                embedWidth: "",
                embedHeight: "",
                ctaLabel: "EM DESENVOLVIMENTO",
                gameSpecs: {
                    platform: "PC / Console / Mobile (Godot 4.8)",
                    status: "Vertical Slice em dev",
                    version: "VS 1.0",
                    controls: "Teclado / Mouse / Controle"
                },
                readingTime: 3,
                createdAt: "2026-12-27",
                relatedIds: []
            },
            {
                id: "game-harmonies-web",
                title: "HarmoniesWeb",
                slug: "harmonies-web",
                type: "game",
                status: "published",
                category: "Boardgame & Puzzle",
                saga: "Adaptações Web",
                tags: ["Boardgame", "Solo", "Hexágonos", "ES Modules", "Zero-Build"],
                summary: "Adaptação web 100% client-side do modo solo de Harmonies, com drag-and-drop, seeds reproduzíveis, pontuação ao vivo, glossário integrado e 42 cartas de animais.",
                coverImage: "images/harmonies_web_gameplay.webp",
                file: "texts/game_harmonies_web.md",
                url: "",
                embedGame: false,
                heavyGame: false,
                embedLayout: "wide",
                embedWidth: "",
                embedHeight: "",
                ctaLabel: "EM BREVE NO GITHUB",
                gameSpecs: {
                    platform: "Web / Navegador (ES Modules)",
                    status: "Em preparo para GitHub",
                    version: "v1.0 Solo",
                    controls: "Mouse / Drag-and-drop"
                },
                readingTime: 2,
                createdAt: "2026-12-27",
                relatedIds: []
            }
        ],
        notes: [],
        profile: {
            name: "Insomnia",
            role: "Criador — Esquizofrenia Estelar",
            bio: "Arquivos narrativos, experimentos audiovisuais e jogos autorais.",
            links: [
                { label: "YouTube", url: "https://www.youtube.com/watch?v=znbHZavXucI" },
                { label: "GitHub", url: "https://github.com/insomnia33" },
                { label: "CoupleTennis 1999", url: "https://coupletennis.pcesar333.workers.dev/" }
            ]
        }
    };

    // Built-in Real Content for Markdown Text Files (guarantees immediate rendering on file://)
    var DEFAULT_TEXT_FILES = {
        "texts/intro.md": "# Bem-vindo aos Arquivos do Multiverso\n\nDiante de você, o futuro da humanidade desdobra-se — um cosmos onde o familiar dissolve-se no extraordinário. Imagine a luz de um sol artificial filtrando-se pelas frestas de uma megaestrutura, tão colossal que, à distância, confunde-se com uma constelação feita pela mão humana.  \n\nNo coração desse universo pulsante, ergue-se o Computador no Fim do Universo, um Cérebro de Matriosca, obra-prima da engenhosidade da vida, uma catedral de neurônios sintéticos que abriga trilhões de mentes vivendo incontáveis cenários. Alimentadas pela energia de uma estrela branca, essas consciências habitam realidades virtuais — sonhos eternos moldados pela curiosidade do universo em conhecer a si mesmo.  \n\nA missão de vigiar esse equilíbrio delicado são dos Maltuks, arquivistas e sacerdotes enigmáticos, cujos segredos serão cantados adiante por eles mesmos, e suas máquinas sencientes zeladoras.  \n\nCada história aqui preservada é um universo em si mesma. Cada linha que você lerá a seguir é uma fenda por onde escapa o infinito. Parabéns por chegar até aqui, pois além desse portal da quinta dimensão, estão os Arquivos do Multiverso.",
        "texts/01_os_arquivistas.md": "# Os Arquivistas\n\n* Apresentação do primeiro contato com um Maltuk (O Arquivista)\n* Contar a história dos Maltuks e seu propósito\n* Os Maltuks cantam canções em vibrações inexplicáveis, somente presenciando tal proeza para compreender esse fenômeno. Aqui é uma tradução descritiva auxiliada pelas máquinas sencientes, o sistema que permite a interação entre nós seres vivos dessa dimensão, e os arautos do fim do mundo\n* \n\nMaltuk Arquivista\n<img src=\"images/maltuk1.webp\" alt=\"Maltuk e seu manto\" width=\"333\"/>\n\nMaltuk Priestess\n<img src=\"images/maltuk2.webp\" alt=\"Maltuk Priestess\" width=\"333\"/>",
        "texts/02_metamorphis.md": "# A Saga Metamorphis\n\n## Prelúdio do Caos\n\n* Transcrever aqui as notas do papel sobre a história da formação, ascenção e declínio do Conselho Solar da Nova Era.\n\nEsboço inicial do banner:\n* Os Maltuks ao centro deveriam ser mais insetídeos\n* Os Thyrexianos mecanos da esquerda ao meio são mais reptlianos tecnologicos\n\n\n<img src=\"images/conselho_solar_01.webp\" alt=\"Maltuk e seu manto\" width=\"333\"/>",
        "texts/game_couple_tennis.md": "# CoupleTennis 1999 — Millenium Tournament Arcade Tennis\n\n## Sobre o Jogo\n\n*Espaço reservado para apresentar a proposta, a inspiração retrô e os controles de CoupleTennis 1999.*\n\n## Capturas de Tela\n\n*Adicione prints e imagens do jogo aqui pelo Studio utilizando o botão **+ Imagem**.*\n\n## Jogar Agora\n\n[game:https://coupletennis.pcesar333.workers.dev/ | layout=portrait | title=CoupleTennis 1999 — Millenium Tournament | cta=JOGAR AGORA]\n\n## Bastidores & Notas de Desenvolvimento\n\n*Registre aqui ideias, mecânicas, atualizações do torneio ou curiosidades sobre a produção. Você também pode inserir outros trechos ou demos jogáveis em qualquer ponto do texto usando o botão **+ Jogo** no Studio.*",
        "texts/game_awww2.md": "# AWWW2 — Teatro de Operações HD-2D\n\n> *Status atual: Em desenvolvimento ativo — versão de playtest público ainda não disponível.*\n\n**AWWW2** é um jogo de estratégia em turnos tática em estilo **HD-2D** (Three.js), inspirado em *Advance Wars* e *Fire Emblem*, com foco exclusivo em campanhas Aliadas jogáveis.\n\n<img src=\"images/awww2_monte_castello.webp\" alt=\"Concept de referência — Monte Castello nos Apeninos italianos\" width=\"640\"/>",
        "texts/game_daati.md": "# Daati e a Travessia do Abismo\n\n> *Status atual: Projeto em fase de conceito e pré-produção.*\n\n<img src=\"images/daati_travessia_abismo.svg\" alt=\"Concept art mística — Daati diante do abismo\" width=\"760\"/>\n\nCardgame roguelite místico com todos os arcanos do Tarot (**3 Arcanos Maiores + 12 Arcanos Menores**), efeitos passivos e ativos em rotação e **Ultimate** em combo com cartas da mesma afinidade.",
        "texts/game_defenda_a_fazenda.md": "# Defenda a Fazenda — Mecha Co-op Base Defense\n\n> *Status atual: Vertical Slice em desenvolvimento ativo (Godot 4.8 — GDScript & Blender PBR). Playtest público ainda não disponível.*\n\n<img src=\"images/defenda_fazenda_key_art.webp\" alt=\"Key Art — Defenda a Fazenda\" width=\"640\"/>\n\nDefesa de base isométrica co-op (1–5 jogadores) com mechas modulares, estética cel-shading industrial-agrícola e ondas de hordas insetídeas.",
        "texts/game_harmonies_web.md": "# HarmoniesWeb — Adaptação Solo no Navegador\n\n> *Status atual: Versão solo em finalização — publicação no GitHub em breve.*\n\n<img src=\"images/harmonies_web_gameplay.webp\" alt=\"HarmoniesWeb — Mesa completa durante a partida solo\" width=\"640\"/>\n\nAdaptação digital 100% client-side do modo solo de *Harmonies*, com drag-and-drop, seeds reproduzíveis, pontuação ao vivo e glossário integrado (42 animais e 12 espíritos).\n\n## Jogar Agora\n\n*Espaço reservado para incorporar a versão jogável assim que o repositório for publicado no GitHub.*"
    };

    // Built-in Default Theme
    var DEFAULT_THEME = {
        activePreset: "matrioshka-amber",
        colors: {
            bgPrimary: "#050609",
            bgSecondary: "#0b0e16",
            bgSurface: "rgba(12, 17, 26, 0.82)",
            textPrimary: "#e6edf5",
            textSecondary: "#8b9bb4",
            accentPrimary: "#e6a817",
            accentSecondary: "#00f0ff",
            matrixGlow: "#00ff9d",
            border: "rgba(230, 168, 23, 0.28)"
        },
        typography: {
            fontDisplay: "'Orbitron', sans-serif",
            fontBody: "'Space Grotesk', sans-serif",
            fontReading: "'Merriweather', Georgia, serif",
            fontMono: "'JetBrains Mono', monospace",
            baseSizePx: 18,
            lineHeight: 1.75
        },
        cosmos: {
            starCount: 150,
            matrixStreamCount: 32,
            speed: 0.45,
            nebulaOpacity: 0.35,
            matrixOpacity: 0.22,
            pauseOnReading: true
        },
        presets: {
            "matrioshka-amber": {
                name: "Matrioshka Amber",
                colors: {
                    bgPrimary: "#050609",
                    bgSecondary: "#0b0e16",
                    bgSurface: "rgba(12, 17, 26, 0.82)",
                    textPrimary: "#e6edf5",
                    textSecondary: "#8b9bb4",
                    accentPrimary: "#e6a817",
                    accentSecondary: "#00f0ff",
                    matrixGlow: "#00ff9d",
                    border: "rgba(230, 168, 23, 0.28)"
                },
                cosmos: {
                    starCount: 150,
                    matrixStreamCount: 32,
                    speed: 0.45,
                    nebulaOpacity: 0.35,
                    matrixOpacity: 0.22
                }
            }
        }
    };

    // Global Application State
    var state = {
        catalog: JSON.parse(JSON.stringify(DEFAULT_CATALOG)),
        theme: JSON.parse(JSON.stringify(DEFAULT_THEME)),
        activeSection: 'intro',
        activeStory: null,
        activeFilters: {
            textos: 'all',
            audios: 'all',
            videos: 'all',
            jogos: 'all'
        },
        lastFocusedEl: null,
        readerPrefs: {
            prefsVersion: 2,
            fontSize: 20,
            font: 'sans',
            width: 'default',
            contrast: 'abyssal'
        }
    };

    /* ------------------------------------------------------------------------
       Procedural Web Audio Synthesizer (Tactile Zion UI Micro-Sounds)
       Zero external audio files; subtle gain; respects prefers-reduced-motion
       ------------------------------------------------------------------------ */
    var prefersReducedMotionQuery = (typeof window !== 'undefined' && window.matchMedia)
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    var ArchiveSFX = {
        ctx: null,
        enabled: true,
        lastHoverTime: 0,
        lastVariant: { hover: -1, switchTab: -1, openArchive: -1 },
        _pickVariant: function(channel, count) {
            if (count <= 1) return 0;
            var prev = this.lastVariant[channel];
            var next = Math.floor(Math.random() * count);
            if (next === prev) {
                next = (next + 1 + Math.floor(Math.random() * (count - 1))) % count;
            }
            this.lastVariant[channel] = next;
            return next;
        },
        init: function() {
            var defaultEnabled = !(prefersReducedMotionQuery && prefersReducedMotionQuery.matches);
            try {
                var saved = localStorage.getItem('ee_ui_sfx');
                if (saved === '0') defaultEnabled = false;
                else if (saved === '1') defaultEnabled = true;
            } catch (e) {
                // Ignore storage errors
            }
            this.enabled = defaultEnabled;
            this.syncButtonUI();
        },
        _ensureContext: function() {
            if (!this.enabled) return null;
            var AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return null;
            if (!this.ctx) {
                try {
                    this.ctx = new AudioCtx();
                } catch (e) {
                    return null;
                }
            }
            if (this.ctx.state === 'suspended') {
                this.ctx.resume().catch(function() {});
            }
            return this.ctx;
        },
        syncButtonUI: function() {
            var btn = document.getElementById('btn-sfx-toggle');
            var onIcon = document.getElementById('sfx-icon-on');
            var offIcon = document.getElementById('sfx-icon-off');
            if (btn) {
                btn.classList.toggle('is-active', this.enabled);
                btn.setAttribute('aria-pressed', this.enabled ? 'true' : 'false');
            }
            if (onIcon) onIcon.classList.toggle('hidden', !this.enabled);
            if (offIcon) offIcon.classList.toggle('hidden', this.enabled);
        },
        toggle: function() {
            this.enabled = !this.enabled;
            try {
                localStorage.setItem('ee_ui_sfx', this.enabled ? '1' : '0');
            } catch (e) {
                // Ignore
            }
            this.syncButtonUI();
            if (this.enabled) {
                this.switchTab();
            }
        },
        hover: function() {
            var now = Date.now();
            if (now - this.lastHoverTime < 85) return;
            this.lastHoverTime = now;
            var ctx = this._ensureContext();
            if (!ctx || ctx.state !== 'running') return;
            var t = ctx.currentTime;
            var profiles = [
                { f1: 1260, f2: 1580, dur: 0.030, type: 'sine', gain: 0.018 },
                { f1: 1440, f2: 1760, dur: 0.026, type: 'sine', gain: 0.016 },
                { f1: 1120, f2: 1390, dur: 0.032, type: 'triangle', gain: 0.014 },
                { f1: 1580, f2: 1890, dur: 0.024, type: 'sine', gain: 0.015 }
            ];
            var p = profiles[this._pickVariant('hover', profiles.length)];
            var osc = ctx.createOscillator();
            var gain = ctx.createGain();
            osc.type = p.type;
            osc.frequency.setValueAtTime(p.f1, t);
            osc.frequency.exponentialRampToValueAtTime(p.f2, t + p.dur);
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.exponentialRampToValueAtTime(p.gain, t + 0.004);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + p.dur + 0.005);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + p.dur + 0.01);
        },
        switchTab: function() {
            var ctx = this._ensureContext();
            if (!ctx) return;
            var t = ctx.currentTime;
            var variants = [
                // 0: Quinta harmônica clássica (Zion glass chime)
                { filter: 2200, notes: [{ f: 528, f2: 528, d: 0.13, w: 'sine', g: 0.030, o: 0 }, { f: 792, f2: 792, d: 0.13, w: 'triangle', g: 0.015, o: 0 }] },
                // 1: Pulso ascendente curto (interface tátil)
                { filter: 2600, notes: [{ f: 466, f2: 698, d: 0.075, w: 'sine', g: 0.028, o: 0 }, { f: 932, f2: 932, d: 0.08, w: 'triangle', g: 0.012, o: 0.03 }] },
                // 2: Clique duplo de confirmação (relay)
                { filter: 2400, notes: [{ f: 587, f2: 587, d: 0.045, w: 'triangle', g: 0.024, o: 0 }, { f: 880, f2: 880, d: 0.085, w: 'sine', g: 0.024, o: 0.042 }] },
                // 3: Quarta aberta suave (cristalino)
                { filter: 2000, notes: [{ f: 440, f2: 440, d: 0.12, w: 'sine', g: 0.028, o: 0 }, { f: 587, f2: 587, d: 0.14, w: 'sine', g: 0.018, o: 0.015 }] },
                // 4: Micro-descida harmônica (switch seco futurista)
                { filter: 2100, notes: [{ f: 740, f2: 554, d: 0.09, w: 'sine', g: 0.025, o: 0 }, { f: 1110, f2: 830, d: 0.06, w: 'triangle', g: 0.010, o: 0 }] }
            ];
            var v = variants[this._pickVariant('switchTab', variants.length)];
            var filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(v.filter, t);
            filter.connect(ctx.destination);
            v.notes.forEach(function(n) {
                var osc = ctx.createOscillator();
                var gain = ctx.createGain();
                osc.type = n.w;
                osc.frequency.setValueAtTime(n.f, t + n.o);
                if (n.f2 !== n.f) {
                    osc.frequency.exponentialRampToValueAtTime(n.f2, t + n.o + n.d);
                }
                gain.gain.setValueAtTime(0.0001, t + n.o);
                gain.gain.exponentialRampToValueAtTime(n.g, t + n.o + 0.010);
                gain.gain.exponentialRampToValueAtTime(0.0001, t + n.o + n.d);
                osc.connect(gain);
                gain.connect(filter);
                osc.start(t + n.o);
                osc.stop(t + n.o + n.d + 0.015);
            });
        },
        openArchive: function() {
            var ctx = this._ensureContext();
            if (!ctx) return;
            var t = ctx.currentTime;
            var variants = [
                // 0: Varredura clássica de oitava
                { filter: 2400, notes: [{ f: 440, f2: 880, d: 0.14, w: 'sine', g: 0.028, o: 0 }] },
                // 1: Tríade holográfica ascendente
                { filter: 2600, notes: [{ f: 392, f2: 392, d: 0.12, w: 'sine', g: 0.024, o: 0 }, { f: 587, f2: 587, d: 0.12, w: 'triangle', g: 0.016, o: 0.04 }, { f: 784, f2: 784, d: 0.15, w: 'sine', g: 0.020, o: 0.08 }] },
                // 2: Decodificação em 2 passos (cyber lock)
                { filter: 2800, notes: [{ f: 523, f2: 659, d: 0.07, w: 'triangle', g: 0.022, o: 0 }, { f: 659, f2: 1046, d: 0.13, w: 'sine', g: 0.024, o: 0.055 }] },
                // 3: Ressonância quente em quinta
                { filter: 1900, notes: [{ f: 330, f2: 494, d: 0.16, w: 'sine', g: 0.026, o: 0 }, { f: 660, f2: 988, d: 0.14, w: 'triangle', g: 0.011, o: 0.02 }] }
            ];
            var v = variants[this._pickVariant('openArchive', variants.length)];
            var filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(v.filter, t);
            filter.connect(ctx.destination);
            v.notes.forEach(function(n) {
                var osc = ctx.createOscillator();
                var gain = ctx.createGain();
                osc.type = n.w;
                osc.frequency.setValueAtTime(n.f, t + n.o);
                if (n.f2 !== n.f) {
                    osc.frequency.exponentialRampToValueAtTime(n.f2, t + n.o + n.d);
                }
                gain.gain.setValueAtTime(0.0001, t + n.o);
                gain.gain.exponentialRampToValueAtTime(n.g, t + n.o + 0.014);
                gain.gain.exponentialRampToValueAtTime(0.0001, t + n.o + n.d + 0.02);
                osc.connect(gain);
                gain.connect(filter);
                osc.start(t + n.o);
                osc.stop(t + n.o + n.d + 0.03);
            });
        }
    };

    function toggleArchiveSFX() {
        ArchiveSFX.toggle();
    }

    function toggleCosmosMotion() {
        if (!window.CosmosEngine) return;
        var isPaused = window.CosmosEngine.toggleManualPause();
        var btn = document.getElementById('btn-cosmos-toggle');
        if (btn) {
            btn.classList.toggle('is-active', !isPaused);
            btn.setAttribute('aria-pressed', isPaused ? 'false' : 'true');
            btn.title = isPaused ? 'Retomar animação de fundo' : 'Pausar animação de fundo';
        }
        ArchiveSFX.switchTab();
    }

    /* ------------------------------------------------------------------------
       Matrix Glyph Scramble Effect for HUD Sector Readouts
       ------------------------------------------------------------------------ */
    var SCRAMBLE_GLYPHS = '01ƎΛΔΩΨΣ◈∷';
    var scrambleTimer = null;

    function scrambleText(el, targetText) {
        if (!el) return;
        if (scrambleTimer) {
            clearInterval(scrambleTimer);
            scrambleTimer = null;
        }
        if (prefersReducedMotionQuery && prefersReducedMotionQuery.matches) {
            el.textContent = targetText;
            return;
        }
        var iteration = 0;
        var len = targetText.length;
        scrambleTimer = setInterval(function() {
            var out = '';
            for (var i = 0; i < len; i++) {
                var ch = targetText.charAt(i);
                if (ch === ' ' || ch === '/' || i < iteration) {
                    out += ch;
                } else {
                    out += SCRAMBLE_GLYPHS.charAt(Math.floor(Math.random() * SCRAMBLE_GLYPHS.length));
                }
            }
            el.textContent = out;
            iteration += 1.65;
            if (iteration >= len) {
                clearInterval(scrambleTimer);
                scrambleTimer = null;
                el.textContent = targetText;
            }
        }, 18);
    }

    var SECTOR_LABELS = {
        intro: 'SETOR 00 // PORTAL CENTRAL',
        textos: 'SETOR 01 // LER',
        audios: 'SETOR 02 // OUVIR',
        videos: 'SETOR 03 // ASSISTIR',
        jogos: 'SETOR 04 // JOGAR'
    };

    function syncModalBodyFlag() {
        var sr = document.getElementById('story-reader');
        var so = document.getElementById('search-overlay');
        var lb = document.getElementById('image-lightbox');
        var sm = document.getElementById('starmap-modal');
        var cx = document.getElementById('codex-modal');
        var pf = document.getElementById('profile-modal');
        var anyOpen = (sr && !sr.classList.contains('hidden')) ||
                      (so && !so.classList.contains('hidden')) ||
                      (lb && !lb.classList.contains('hidden')) ||
                      (sm && !sm.classList.contains('hidden')) ||
                      (cx && !cx.classList.contains('hidden')) ||
                      (pf && !pf.classList.contains('hidden'));
        document.body.classList.toggle('has-modal-open', !!anyOpen);
    }

    // Helper: Safely retrieve studio backup from localStorage
    function getStudioBackup() {
        try {
            var raw = localStorage.getItem('ee_studio_backup');
            if (!raw) return null;
            var parsed = JSON.parse(raw);
            return parsed && typeof parsed === 'object' ? parsed : null;
        } catch (e) {
            return null;
        }
    }

    // Configure Showdown Markdown Converter with image path resolver
    var converter = new showdown.Converter({
        tables: true,
        simplifiedAutoLink: true,
        strikethrough: true,
        tasklists: true,
        openLinksInNewWindow: true,
        extensions: [
            function() {
                return [
                    {
                        type: 'output',
                        regex: /!\[([^\]]*)\]\(([^)]+)\)/g,
                        replace: function(match, alt, src) {
                            var cleanSrc = src.trim();
                            if (!cleanSrc.startsWith('images/') && 
                                !cleanSrc.startsWith('http://') && 
                                !cleanSrc.startsWith('https://') && 
                                !cleanSrc.startsWith('data:')) {
                                cleanSrc = 'images/' + cleanSrc;
                            }
                            return '<img src="' + cleanSrc + '" alt="' + alt + '" loading="lazy" />';
                        }
                    }
                ];
            }
        ]
    });

    // Helper: Safely escape HTML to prevent XSS in text interpolation
    function escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // Helper: Extract YouTube 11-char ID from various URL formats
    function getYoutubeId(url) {
        if (!url) return null;
        var regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        var match = String(url).match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    }

    // Helper: Generate clean Spotify embed URL
    function getSpotifyEmbedUrl(url) {
        if (!url) return '';
        try {
            var parsed = new URL(url);
            var cleanPath = parsed.pathname.replace(/^\/+|\/+$/g, '');
            // Strip locale segment (e.g. intl-pt, intl-en, etc.)
            cleanPath = cleanPath.replace(/^intl-[a-z-]+(?:\/|$)/i, '');
            // Strip duplicate embed segment if already present
            cleanPath = cleanPath.replace(/^embed\//i, '');
            return 'https://open.spotify.com/embed/' + cleanPath + '?utm_source=generator&theme=0';
        } catch (e) {
            var fallback = String(url).trim()
                .replace(/^https?:\/\/(?:open\.)?spotify\.com\//i, '')
                .replace(/^intl-[a-z-]+(?:\/|$)/i, '')
                .replace(/^embed\//i, '')
                .replace(/^\/+|\/+$/g, '');
            return 'https://open.spotify.com/embed/' + fallback + '?utm_source=generator&theme=0';
        }
    }

    /* ------------------------------------------------------------------------
       Theme & Presets Engine
       ------------------------------------------------------------------------ */
    async function loadTheme() {
        var studioBackup = getStudioBackup();
        var themeData = null;

        if (studioBackup && studioBackup.theme) {
            themeData = studioBackup.theme;
        }

        if (!themeData) {
            try {
                var response = await fetch('theme.json');
                if (response.ok) {
                    themeData = await response.json();
                }
            } catch (err) {
                // Ignore network/file errors
            }
        }

        if (!themeData) {
            themeData = JSON.parse(JSON.stringify(DEFAULT_THEME));
        }

        state.theme = themeData;
        var activePresetKey = themeData.activePreset || 'matrioshka-amber';
        applyThemePreset(activePresetKey, true);
    }

    function applyThemePreset(presetKey, updateCosmos) {
        if (!state.theme) return;
        var preset = (state.theme.presets && state.theme.presets[presetKey]) ? state.theme.presets[presetKey] : null;
        var colors = (preset && preset.colors) ? preset.colors : (state.theme.colors || DEFAULT_THEME.colors);

        var root = document.documentElement;
        if (colors) {
            if (colors.bgPrimary) root.style.setProperty('--bg-primary', colors.bgPrimary);
            if (colors.bgSecondary) root.style.setProperty('--bg-secondary', colors.bgSecondary);
            if (colors.bgSurface) root.style.setProperty('--bg-surface', colors.bgSurface);
            if (colors.textPrimary) root.style.setProperty('--text-primary', colors.textPrimary);
            if (colors.textSecondary) root.style.setProperty('--text-secondary', colors.textSecondary);
            if (colors.accentPrimary) {
                root.style.setProperty('--accent-primary', colors.accentPrimary);
                root.style.setProperty('--border', colors.border || 'rgba(230, 168, 23, 0.28)');
            }
            if (colors.accentSecondary) root.style.setProperty('--accent-secondary', colors.accentSecondary);
            if (colors.matrixGlow) root.style.setProperty('--matrix-glow', colors.matrixGlow);
            if (colors.border) root.style.setProperty('--border', colors.border);
        }

        // Synchronize CosmosEngine canvas configuration
        if (window.CosmosEngine && (updateCosmos || updateCosmos === undefined)) {
            var cosmosCfg = {
                colors: colors,
                cosmos: (preset && preset.cosmos) ? preset.cosmos : (state.theme.cosmos || DEFAULT_THEME.cosmos)
            };
            window.CosmosEngine.updateConfig(cosmosCfg);
        }
    }

    /* ------------------------------------------------------------------------
       Markdown File Fetcher (Studio Backup -> Fetch -> Embedded Default)
       ------------------------------------------------------------------------ */
    async function fetchMarkdownFile(filePath) {
        if (!filePath) return null;

        // 1. Check Studio Backup from localStorage
        var studioBackup = getStudioBackup();
        if (studioBackup && studioBackup.markdownFiles && studioBackup.markdownFiles[filePath]) {
            return studioBackup.markdownFiles[filePath];
        }

        // 2. Attempt fetch via HTTP/HTTPS
        try {
            var response = await fetch(filePath);
            if (response.ok) {
                return await response.text();
            }
        } catch (e) {
            // Fetch failed (e.g. file:// protocol restriction or offline)
        }

        // 3. Fallback to embedded default files
        if (DEFAULT_TEXT_FILES[filePath]) {
            return DEFAULT_TEXT_FILES[filePath];
        }

        // 4. Fallback search by basename (e.g. "01_os_arquivistas.md")
        var baseName = filePath.split('/').pop();
        for (var key in DEFAULT_TEXT_FILES) {
            if (key.endsWith(baseName)) {
                return DEFAULT_TEXT_FILES[key];
            }
        }

        return null;
    }

    /* ------------------------------------------------------------------------
       Catalog Engine & Tri-Tier Priority Loader
       ------------------------------------------------------------------------ */
    async function loadCatalog() {
        var isLocal = (window.location.protocol === 'file:' || 
                       window.location.hostname === 'localhost' || 
                       window.location.hostname === '127.0.0.1');

        var studioBackup = getStudioBackup();
        var catalogData = null;

        // Priority 1: If on HTTP/HTTPS, attempt to fetch catalog.json
        if (!isLocal) {
            try {
                var response = await fetch('catalog.json');
                if (response.ok) {
                    catalogData = await response.json();
                }
            } catch (e) {
                console.warn('[Esquizofrenia Estelar] Fetch catalog.json indisponível, checando backup local:', e);
            }
        }

        // Priority 2: Use studio backup if running locally or if backup is newer than disk catalog
        if (studioBackup && studioBackup.catalog && Array.isArray(studioBackup.catalog.items)) {
            var backupTime = new Date(studioBackup.timestamp || studioBackup.catalog.updatedAt || 0).getTime();
            var fetchedTime = catalogData ? new Date(catalogData.updatedAt || 0).getTime() : 0;

            if (isLocal || !catalogData || backupTime >= fetchedTime) {
                catalogData = studioBackup.catalog;
            }
        }

        // Priority 3: Fall back to embedded default catalog
        if (!catalogData || !Array.isArray(catalogData.items)) {
            catalogData = JSON.parse(JSON.stringify(DEFAULT_CATALOG));
        }

        state.catalog.version = catalogData.version || '3.0';
        state.catalog.introFile = catalogData.introFile || 'texts/intro.md';
        state.catalog.categories = Array.isArray(catalogData.categories) ? catalogData.categories : [];
        state.catalog.notes = Array.isArray(catalogData.notes) ? catalogData.notes : [];
        state.catalog.profile = (catalogData.profile && typeof catalogData.profile === 'object')
            ? catalogData.profile
            : DEFAULT_CATALOG.profile;

        // Strictly filter published items for visitors
        var allItems = Array.isArray(catalogData.items) ? catalogData.items : [];
        state.catalog.items = allItems.filter(function(item) {
            return !item.status || item.status === 'published';
        });

        // Ensure modern webp image paths for Maltuk & Conselho Solar
        state.catalog.items.forEach(function(item) {
            if (item.coverImage) {
                item.coverImage = item.coverImage
                    .replace(/maltuk1\.(png|jpg)/i, 'maltuk1.webp')
                    .replace(/maltuk2\.(png|jpg)/i, 'maltuk2.webp')
                    .replace(/conselho_solar_01\.(png|jpg)/i, 'conselho_solar_01.webp');
            }
        });

        updateNavigationBadges();
        await renderAllSections();
        handleHashRoute();
    }

    // Update Navigation & Intro Portal Deck Count Badges
    function updateNavigationBadges() {
        var textosCount = state.catalog.items.filter(function(i) { return i.type === 'text'; }).length;
        var audiosCount = state.catalog.items.filter(function(i) { return i.type === 'audio'; }).length;
        var videosCount = state.catalog.items.filter(function(i) { return i.type === 'video'; }).length;
        var jogosCount = state.catalog.items.filter(function(i) { return i.type === 'game'; }).length;

        var elTextos = document.getElementById('badge-count-textos');
        var elAudios = document.getElementById('badge-count-audios');
        var elVideos = document.getElementById('badge-count-videos');
        var elJogos = document.getElementById('badge-count-jogos');

        if (elTextos) elTextos.textContent = textosCount;
        if (elAudios) elAudios.textContent = audiosCount;
        if (elVideos) elVideos.textContent = videosCount;
        if (elJogos) elJogos.textContent = jogosCount;

        var dTextos = document.getElementById('deck-count-textos');
        var dAudios = document.getElementById('deck-count-audios');
        var dVideos = document.getElementById('deck-count-videos');
        var dJogos = document.getElementById('deck-count-jogos');

        if (dTextos) dTextos.textContent = textosCount === 0 ? 'Em breve' : (textosCount + (textosCount === 1 ? ' leitura' : ' leituras'));
        if (dAudios) dAudios.textContent = audiosCount === 0 ? 'Em breve' : (audiosCount + (audiosCount === 1 ? ' frequência' : ' frequências'));
        if (dVideos) dVideos.textContent = videosCount === 0 ? 'Em breve' : (videosCount + (videosCount === 1 ? ' vídeo' : ' vídeos'));
        if (dJogos) dJogos.textContent = jogosCount === 0 ? 'Em breve' : (jogosCount + (jogosCount === 1 ? ' jogo' : ' jogos'));

        // Smart empty-sector styling (signals silently when 0 items are published)
        var pairs = [
            ['textos', textosCount],
            ['audios', audiosCount],
            ['videos', videosCount],
            ['jogos', jogosCount]
        ];
        pairs.forEach(function(p) {
            var navBtn = document.getElementById('nav-btn-' + p[0]);
            var deckBtn = document.getElementById('deck-btn-' + p[0]);
            if (navBtn) navBtn.classList.toggle('is-empty', p[1] === 0);
            if (deckBtn) deckBtn.classList.toggle('is-empty', p[1] === 0);
        });

        if (window.MultiverseOS && typeof window.MultiverseOS.refreshSyncUI === 'function') {
            window.MultiverseOS.refreshSyncUI();
        }
    }

    /* ------------------------------------------------------------------------
       Rendering Sections
       ------------------------------------------------------------------------ */
    async function renderAllSections() {
        await renderIntroSection();
        renderTextosSection();
        renderAudiosSection();
        renderVideosSection();
        renderJogosSection();
    }

    // Section 1: Intro (Visão de Entrada dentro do Console Holográfico)
    async function renderIntroSection() {
        var introContainer = document.getElementById('intro-markdown');
        var ttsSlot = document.getElementById('intro-tts-slot');
        if (!introContainer) return;

        var md = await fetchMarkdownFile(state.catalog.introFile || 'texts/intro.md');
        if (md) {
            introContainer.innerHTML = converter.makeHtml(md);

            // Preserve single semantic <h1> on page (portal title) by converting intro h1 to h2
            var h1 = introContainer.querySelector('h1');
            if (h1) {
                var h2 = document.createElement('h2');
                h2.className = 'intro-display-heading';
                h2.innerHTML = h1.innerHTML;
                h1.parentNode.replaceChild(h2, h1);
            }

            // Mount recorded voice narration player inside the console header slot
            if (ttsSlot) {
                ttsSlot.innerHTML =
                    '<div class="intro-tts-controls" role="group" aria-label="Narração gravada da introdução">' +
                        '<button id="btn-intro-tts-toggle" class="intro-tts-btn tts-btn" type="button" onclick="toggleIntroTTS()" aria-pressed="false" aria-label="Ouvir apresentação (áudio gravado pelo autor)" title="Ouvir narração gravada">' +
                            '<svg id="intro-tts-icon-play" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
                                '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
                                '<path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>' +
                            '</svg>' +
                            '<svg id="intro-tts-icon-pause" class="hidden" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
                                '<rect x="6" y="4" width="4" height="16"></rect>' +
                                '<rect x="14" y="4" width="4" height="16"></rect>' +
                            '</svg>' +
                            '<span class="tts-eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>' +
                            '<span id="intro-tts-label">OUVIR</span>' +
                        '</button>' +
                        '<span id="intro-audio-time" class="intro-audio-time hidden" aria-live="off">0:00</span>' +
                        '<button id="btn-intro-tts-stop" class="reader-icon-btn tts-stop-btn hidden" type="button" onclick="stopStoryTTS()" aria-label="Parar áudio" title="Parar áudio">' +
                            '<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true">' +
                                '<rect x="5" y="5" width="14" height="14" rx="1"></rect>' +
                            '</svg>' +
                        '</button>' +
                        '<select id="intro-tts-rate-select" class="reader-select tts-rate-select hidden" aria-label="Velocidade da narração" title="Velocidade da narração" onchange="setStoryTTSRate(this.value)">' +
                            '<option value="0.85">0.85x</option>' +
                            '<option value="1" selected>1.0x</option>' +
                            '<option value="1.25">1.25x</option>' +
                            '<option value="1.5">1.5x</option>' +
                        '</select>' +
                    '</div>';
            }
        } else {
            introContainer.innerHTML = '<p class="empty-message">Carregando apresentação dos Arquivos do Multiverso...</p>';
        }
    }

    // Dynamic Category Filter Renderer for each section
    function renderSectorSection(sectionKey, itemType, emptyMessage) {
        var grid = document.getElementById('grid-' + sectionKey);
        var filterContainer = document.getElementById('filters-' + sectionKey);
        var countEl = document.getElementById('visible-count-' + sectionKey);
        if (!grid) return;

        var allItems = state.catalog.items
            .filter(function(item) { return item.type === itemType; })
            .slice()
            .sort(function(a, b) {
                var aDraft = a && a.isDraft ? 1 : 0;
                var bDraft = b && b.isDraft ? 1 : 0;
                return aDraft - bDraft;
            });
        if (allItems.length === 0) {
            if (filterContainer) filterContainer.innerHTML = '';
            if (countEl) countEl.textContent = '0 visíveis';
            grid.innerHTML = '<p class="empty-message">' + emptyMessage + '</p>';
            return;
        }

        // Collect unique categories
        var categories = [];
        allItems.forEach(function(item) {
            if (item.category && categories.indexOf(item.category) === -1) {
                categories.push(item.category);
            }
        });

        var activeFilter = state.activeFilters[sectionKey] || 'all';
        if (activeFilter !== 'all' && categories.indexOf(activeFilter) === -1) {
            activeFilter = 'all';
            state.activeFilters[sectionKey] = 'all';
        }

        // Show filter chips only when there are 2+ categories in the sector
        if (filterContainer) {
            if (categories.length > 1) {
                var chipsHtml = '<button type="button" class="sector-chip' + (activeFilter === 'all' ? ' active' : '') + '" onclick="setSectorFilter(\'' + sectionKey + '\', \'all\')">Todos (' + allItems.length + ')</button>';
                categories.forEach(function(cat) {
                    var cnt = allItems.filter(function(i) { return i.category === cat; }).length;
                    var safeCat = escapeHtml(cat);
                    var jsCat = String(cat).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
                    chipsHtml += '<button type="button" class="sector-chip' + (activeFilter === cat ? ' active' : '') + '" onclick="setSectorFilter(\'' + sectionKey + '\', \'' + jsCat + '\')">' + safeCat + ' (' + cnt + ')</button>';
                });
                filterContainer.innerHTML = chipsHtml;
            } else {
                filterContainer.innerHTML = '';
            }
        }

        var visibleItems = activeFilter === 'all'
            ? allItems
            : allItems.filter(function(item) { return item.category === activeFilter; });

        if (countEl) {
            countEl.textContent = visibleItems.length + (visibleItems.length === 1 ? ' visível' : ' visíveis');
        }

        grid.innerHTML = visibleItems.map(function(item, idx) {
            return renderCardHTML(item, idx + 1);
        }).join('');
    }

    function setSectorFilter(sectionKey, category) {
        state.activeFilters[sectionKey] = category || 'all';
        ArchiveSFX.switchTab();
        if (sectionKey === 'textos') renderTextosSection();
        else if (sectionKey === 'audios') renderAudiosSection();
        else if (sectionKey === 'videos') renderVideosSection();
        else if (sectionKey === 'jogos') renderJogosSection();

        var grid = document.getElementById('grid-' + sectionKey);
        if (grid) {
            grid.querySelectorAll('.cyber-card').forEach(function(card) {
                card.classList.remove('matrix-entering');
                void card.offsetWidth;
                card.classList.add('matrix-entering');
            });
        }
    }

    // Section 2: Textos
    function renderTextosSection() {
        renderSectorSection('textos', 'text', 'Nenhum texto publicado no momento.');
    }

    // Section 3: Ouvir (Áudios)
    function renderAudiosSection() {
        renderSectorSection('audios', 'audio', 'Frequência em sintonização — novas transmissões sonoras em breve.');
    }

    // Section 4: Vídeos
    function renderVideosSection() {
        renderSectorSection('videos', 'video', 'Nenhum registro de vídeo publicado no momento.');
    }

    // Section 5: Jogos
    function renderJogosSection() {
        renderSectorSection('jogos', 'game', 'Nenhum jogo publicado no momento.');
    }

    // Quantum Jump: Opens a random published record from the multiverse
    function openRandomRecord() {
        var items = state.catalog.items || [];
        if (items.length === 0) return;
        var chosen = items[Math.floor(Math.random() * items.length)];
        ArchiveSFX.openArchive();
        if (chosen.type === 'text' || chosen.type === 'game') {
            openStory(chosen.slug || chosen.id);
        } else {
            var targetSection = chosen.type === 'audio' ? 'audios' : 'videos';
            state.activeFilters[targetSection] = 'all';
            if (targetSection === 'audios') renderAudiosSection();
            else renderVideosSection();
            navigateTo(targetSection);
            setTimeout(function() {
                var cardEl = document.querySelector('.cyber-card[data-id="' + chosen.id + '"]');
                if (cardEl) {
                    cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    cardEl.classList.remove('card-quantum-highlight');
                    void cardEl.offsetWidth;
                    cardEl.classList.add('card-quantum-highlight');
                }
            }, 140);
        }
    }

    // Dossier Card Renderer for Text, Audio, Video, and Game items
    function renderCardHTML(item, indexNum) {
        var isText = item.type === 'text';
        var isGame = item.type === 'game';
        var isReadable = isText || isGame;
        var isAudio = item.type === 'audio';
        var isVideo = item.type === 'video';
        var targetParam = escapeHtml(item.slug || item.id);
        var codeNum = String(indexNum || 1).padStart(2, '0');

        // Media Frame or Banner
        var mediaHtml = '';
        if (isReadable) {
            if (item.coverImage) {
                var jsSrc = String(item.coverImage).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
                var jsTitle = String(item.title || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
                mediaHtml = '<div class="card-cover-wrapper">' +
                    '<img src="' + escapeHtml(item.coverImage) + '" alt="' + escapeHtml(item.title) + '" class="card-cover-img" loading="lazy">' +
                    '<button type="button" class="card-cover-zoom-btn" onclick="event.stopPropagation(); openLightbox(\'' + jsSrc + '\', \'' + jsTitle + '\');" aria-label="Ampliar imagem: ' + escapeHtml(item.title) + '" title="Ampliar imagem">' +
                        '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
                            '<circle cx="11" cy="11" r="7"></circle>' +
                            '<line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
                            '<line x1="11" y1="8" x2="11" y2="14"></line>' +
                            '<line x1="8" y1="11" x2="14" y2="11"></line>' +
                        '</svg>' +
                    '</button>' +
                    '<div class="card-scanline-overlay" aria-hidden="true"></div>' +
                '</div>';
            } else if (isGame) {
                mediaHtml = '<div class="card-cover-wrapper">' +
                    '<div class="card-placeholder-art game-placeholder-art">' +
                        '<span class="placeholder-glyph">◈</span>' +
                        '<span class="placeholder-label">' + escapeHtml(item.saga || 'JOGO WEB // ARCADE') + '</span>' +
                    '</div>' +
                    '<div class="card-scanline-overlay" aria-hidden="true"></div>' +
                '</div>';
            } else {
                mediaHtml = '<div class="card-cover-wrapper">' +
                    '<div class="card-placeholder-art">' +
                        '<span class="placeholder-glyph">ƎƎ</span>' +
                        '<span class="placeholder-label">ARQUIVO DE TEXTO</span>' +
                    '</div>' +
                    '<div class="card-scanline-overlay" aria-hidden="true"></div>' +
                '</div>';
            }
        } else if (isAudio) {
            var spotifyEmbed = getSpotifyEmbedUrl(item.url);
            mediaHtml = '<div class="media-embed-frame spotify-embed-container">' +
                '<iframe src="' + escapeHtml(spotifyEmbed) + '" width="100%" height="152" title="' + escapeHtml(item.title) + '" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>' +
            '</div>';
        } else if (isVideo) {
            var youtubeId = getYoutubeId(item.url);
            if (youtubeId) {
                var jsYtId = String(youtubeId).replace(/[^a-zA-Z0-9_-]/g, '');
                var jsItemId = String(item.id || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
                var jsVidTitle = String(item.title || 'Vídeo').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
                mediaHtml = '<div class="media-embed-frame video-embed-container yt-facade-container">' +
                    '<button type="button" class="yt-facade-btn" onclick="activateYoutubeFacade(this, \'' + jsYtId + '\', \'' + jsVidTitle + '\', \'' + jsItemId + '\')" aria-label="Assistir: ' + escapeHtml(item.title) + '">' +
                        '<img src="https://i.ytimg.com/vi/' + escapeHtml(jsYtId) + '/hqdefault.jpg" alt="' + escapeHtml(item.title) + '" class="yt-facade-thumb" loading="lazy">' +
                        '<span class="card-scanline-overlay" aria-hidden="true"></span>' +
                        '<span class="yt-facade-play-reticle" aria-hidden="true">' +
                            '<svg viewBox="0 0 64 64" width="56" height="56" fill="none">' +
                                '<polygon points="32 4 56 18 56 46 32 60 8 46 8 18" stroke="currentColor" stroke-width="2" fill="rgba(5,10,20,0.72)"></polygon>' +
                                '<polygon points="26 21 45 32 26 43" fill="currentColor"></polygon>' +
                            '</svg>' +
                        '</span>' +
                        '<span class="yt-facade-label">ASSISTIR ▸</span>' +
                    '</button>' +
                '</div>';
            } else if (item.url && (item.url.endsWith('.mp4') || item.url.endsWith('.webm'))) {
                mediaHtml = '<div class="media-embed-frame video-embed-container">' +
                    '<video controls preload="metadata" src="' + escapeHtml(item.url) + '"></video>' +
                '</div>';
            } else {
                mediaHtml = '<div class="card-cover-wrapper">' +
                    '<div class="card-placeholder-art">' +
                        '<span class="placeholder-glyph">VÍDEO</span>' +
                        '<span class="placeholder-label">REGISTRO VISUAL</span>' +
                    '</div>' +
                '</div>';
            }
        }

        // Meta Pills
        var draftPill = item.isDraft ? '<span class="meta-pill draft-pill" title="Registro em rascunho — ainda não finalizado">RASCUNHO</span>' : '';
        var categoryPill = item.category ? '<span class="meta-pill category-pill">' + escapeHtml(item.category) + '</span>' : '';
        var sagaPill = item.saga ? '<span class="meta-pill saga-pill">' + escapeHtml(item.saga) + '</span>' : '';

        // Primary Title: stretched accessible button covers ENTIRE card including banner (no nested buttons!)
        var titleHtml = isReadable
            ? '<h3 class="card-title"><button type="button" class="card-primary-trigger" onclick="openStory(\'' + targetParam + '\')" aria-label="Abrir ' + (isGame ? 'jogo' : 'registro') + ': ' + escapeHtml(item.title) + '">' + escapeHtml(item.title) + '</button></h3>'
            : '<h3 class="card-title">' + escapeHtml(item.title) + '</h3>';

        // Consolidated Action Rail Footer (replaces redundant top dossier bar)
        var actionRailHtml = '';
        if (isReadable) {
            var railVerb = isGame ? 'ACESSAR JOGO ' + codeNum : 'ACESSAR REGISTRO ' + codeNum;
            var timeTag = item.readingTime ? '<span class="action-rail-time">~' + item.readingTime + ' MIN</span>' : '';
            actionRailHtml = '<div class="card-action-rail" aria-hidden="true">' +
                '<span class="action-rail-main"><span class="action-rail-indicator"></span>' + railVerb + '</span>' +
                '<span class="action-rail-right">' + timeTag + '<span class="action-rail-arrow">▸</span></span>' +
            '</div>';
        } else if (item.url) {
            var extLabel = isAudio ? 'SINTONIZAR NO SPOTIFY · ' + codeNum : 'ABRIR FONTE EXTERNA · ' + codeNum;
            actionRailHtml = '<div class="card-action-rail">' +
                '<a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer" class="action-rail-link">' +
                    '<span>' + extLabel + '</span>' +
                    '<span aria-hidden="true">↗</span>' +
                '</a>' +
            '</div>';
        }

        return '<article class="cyber-card' + (isReadable ? ' cyber-card-clickable' : '') + (item.isDraft ? ' is-draft-card' : '') + '" data-id="' + escapeHtml(item.id) + '">' +
            mediaHtml +
            '<div class="card-body">' +
                '<div class="card-meta-row">' +
                    draftPill +
                    categoryPill +
                    sagaPill +
                '</div>' +
                titleHtml +
                (item.summary ? '<p class="card-summary">' + escapeHtml(item.summary) + '</p>' : '') +
                actionRailHtml +
            '</div>' +
        '</article>';
    }

    /* ------------------------------------------------------------------------
       Carousel Navigation Helpers for Published Text Stories & Games
       ------------------------------------------------------------------------ */
    function getSectionStories(itemType) {
        var targetType = itemType || (state.activeStory && state.activeStory.type) || 'text';
        return state.catalog.items
            .filter(function(i) {
                return i.type === targetType;
            })
            .slice()
            .sort(function(a, b) {
                var aDraft = a && a.isDraft ? 1 : 0;
                var bDraft = b && b.isDraft ? 1 : 0;
                return aDraft - bDraft;
            });
    }

    function getTextStories() {
        return getSectionStories('text');
    }

    function updateReaderNowReading(story) {
        var sectorEl = document.getElementById('reader-now-sector');
        var titleEl = document.getElementById('reader-now-title');
        var counterEl = document.getElementById('reader-now-counter');
        var prevBtn = document.getElementById('btn-story-prev-side');
        var nextBtn = document.getElementById('btn-story-next-side');
        if (!story) return;

        var list = getSectionStories(story.type);
        var idx = list.findIndex(function(i) {
            return i.id === story.id || i.slug === story.slug;
        });

        var isGame = story.type === 'game';
        if (sectorEl) sectorEl.textContent = isGame ? 'JOGAR' : 'LER';
        if (titleEl) {
            titleEl.textContent = story.title || 'Registro';
            titleEl.title = story.title || '';
        }
        if (counterEl) {
            counterEl.textContent = (idx !== -1 && list.length > 0) ? ((idx + 1) + ' / ' + list.length) : '';
        }

        var showArrows = list.length > 1;
        if (prevBtn) {
            prevBtn.classList.toggle('hidden', !showArrows);
            prevBtn.title = isGame ? 'Jogo anterior (Seta Esquerda)' : 'Texto anterior (Seta Esquerda)';
            prevBtn.setAttribute('aria-label', isGame ? 'Jogo anterior' : 'Texto anterior');
        }
        if (nextBtn) {
            nextBtn.classList.toggle('hidden', !showArrows);
            nextBtn.title = isGame ? 'Próximo jogo (Seta Direita)' : 'Próximo texto (Seta Direita)';
            nextBtn.setAttribute('aria-label', isGame ? 'Próximo jogo' : 'Próximo texto');
        }
    }

    function prevStory() {
        if (!state.activeStory) return;
        var list = getSectionStories(state.activeStory.type);
        if (list.length <= 1) return;
        var currentIndex = list.findIndex(function(i) {
            return i.id === state.activeStory.id || i.slug === state.activeStory.slug;
        });
        if (currentIndex === -1) return;
        var targetIndex = (currentIndex - 1 + list.length) % list.length;
        openStory(list[targetIndex].slug || list[targetIndex].id);
    }

    function nextStory() {
        if (!state.activeStory) return;
        var list = getSectionStories(state.activeStory.type);
        if (list.length <= 1) return;
        var currentIndex = list.findIndex(function(i) {
            return i.id === state.activeStory.id || i.slug === state.activeStory.slug;
        });
        if (currentIndex === -1) return;
        var targetIndex = (currentIndex + 1) % list.length;
        openStory(list[targetIndex].slug || list[targetIndex].id);
    }

    function scrollStoryToTop() {
        var dialog = document.getElementById('story-popup-dialog');
        if (dialog) {
            dialog.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    function getValidGameLayout(layout) {
        var allowed = ['portrait', 'landscape', 'square', 'wide', 'custom'];
        return allowed.indexOf(layout) !== -1 ? layout : 'landscape';
    }

    function buildGameStageStyle(story, layout) {
        if (layout === 'custom' && story) {
            var parts = [];
            if (story.embedWidth) parts.push('width:' + escapeHtml(story.embedWidth));
            if (story.embedHeight) parts.push('height:' + escapeHtml(story.embedHeight));
            if (parts.length > 0) return ' style="' + parts.join(';') + '"';
        }
        return '';
    }

    function buildGameIframeHtml(url, title) {
        return '<iframe src="' + escapeHtml(url) + '" title="' + escapeHtml(title || 'Jogo') + '" allow="fullscreen; autoplay; gamepad" allowfullscreen loading="lazy"></iframe>';
    }

    function buildHeavyGateHtml(widgetId, url, title) {
        var jsId = String(widgetId).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        var jsUrl = String(url).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        var jsTitle = String(title || 'Jogo').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        return '<div class="game-heavy-gate">' +
            '<span class="game-heavy-badge">◈ JOGO PESADO — CARREGAMENTO SOB DEMANDA</span>' +
            '<p class="game-heavy-desc">Este jogo exige mais recursos do navegador. Clique abaixo quando quiser iniciá-lo nesta janela ou abra em uma nova aba.</p>' +
            '<button type="button" class="game-action-btn game-action-primary" onclick="loadHeavyGameEmbed(\'' + jsId + '\', \'' + jsUrl + '\', \'' + jsTitle + '\')">▸ CARREGAR JOGO AGORA</button>' +
        '</div>';
    }

    function renderGameEmbedWidget(opts, widgetId, extraClass) {
        if (!opts || !opts.url) return '';
        var wId = widgetId || 'game-widget-main';
        var safeUrl = escapeHtml(opts.url);
        var jsId = String(wId).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        var jsUrl = String(opts.url).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        var jsTitle = String(opts.title || 'Jogo').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        var ctaLabel = escapeHtml(opts.ctaLabel || 'JOGAR AGORA');
        var hostLabel = opts.url;
        try {
            hostLabel = new URL(opts.url).hostname;
        } catch (e) {
            // Keep raw url
        }

        var shouldEmbed = opts.autoEmbed !== false;
        var isHeavy = !!opts.heavy;
        var activeLayout = getValidGameLayout(opts.layout);
        var stageStyle = buildGameStageStyle({ embedWidth: opts.width, embedHeight: opts.height }, activeLayout);

        var stageId = wId + '-stage';
        var switcherId = wId + '-switcher';
        var toggleBtnId = wId + '-toggle';

        var stageClass = 'game-embed-stage layout-' + activeLayout + (shouldEmbed ? '' : ' hidden');
        var stageInner = '';
        if (shouldEmbed) {
            stageInner = isHeavy
                ? buildHeavyGateHtml(wId, opts.url, opts.title)
                : buildGameIframeHtml(opts.url, opts.title);
        }

        var layoutSwitcherHtml =
            '<div id="' + switcherId + '" class="game-layout-switcher' + (shouldEmbed ? '' : ' hidden') + '" role="group" aria-label="Formato da área do jogo">' +
                '<button type="button" class="game-layout-btn' + (activeLayout === 'portrait' ? ' active' : '') + '" data-layout="portrait" onclick="setGameEmbedLayout(\'' + jsId + '\', \'portrait\')" title="Formato vertical (9:16)">VERT</button>' +
                '<button type="button" class="game-layout-btn' + (activeLayout === 'landscape' ? ' active' : '') + '" data-layout="landscape" onclick="setGameEmbedLayout(\'' + jsId + '\', \'landscape\')" title="Formato paisagem (16:9)">PAIS</button>' +
                '<button type="button" class="game-layout-btn' + (activeLayout === 'wide' ? ' active' : '') + '" data-layout="wide" onclick="setGameEmbedLayout(\'' + jsId + '\', \'wide\')" title="Área ampla">AMPLO</button>' +
            '</div>';

        var headerTitle = opts.title ? escapeHtml(opts.title) : (opts.category || 'WEB GAME');

        return '<div class="story-game-panel ' + (extraClass || '') + '" data-game-widget="' + escapeHtml(wId) + '" data-heavy="' + (isHeavy ? '1' : '0') + '" data-title="' + escapeHtml(opts.title || 'Jogo') + '">' +
            '<div class="game-panel-bar">' +
                '<div class="game-panel-info">' +
                    '<span class="game-panel-label">◈ ' + headerTitle + (isHeavy ? ' · PESADO' : '') + '</span>' +
                    '<span class="game-panel-host">' + escapeHtml(hostLabel) + '</span>' +
                '</div>' +
                '<div class="game-panel-actions">' +
                    layoutSwitcherHtml +
                    '<button type="button" class="game-action-btn game-action-fs" onclick="toggleGameFullscreen(\'' + jsId + '\')" title="Abrir jogo em tela cheia" aria-label="Tela cheia">⛶ TELA CHEIA</button>' +
                    '<a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" class="game-action-btn game-action-primary">' +
                        '<span>▸ ' + ctaLabel + '</span>' +
                        '<span aria-hidden="true">↗</span>' +
                    '</a>' +
                    '<button id="' + toggleBtnId + '" type="button" class="game-action-btn game-action-embed" onclick="toggleGameEmbed(\'' + jsId + '\', \'' + jsUrl + '\', \'' + jsTitle + '\')" aria-pressed="' + (shouldEmbed ? 'true' : 'false') + '">' +
                        (shouldEmbed ? '✕ OCULTAR' : '◈ INCORPORAR') +
                    '</button>' +
                '</div>' +
            '</div>' +
            '<div id="' + stageId + '" class="' + stageClass + '"' + stageStyle + '>' + stageInner + '</div>' +
        '</div>';
    }

    function expandGameShortcodes(mdContent, story) {
        var widgets = [];
        var regex = /\[game(?::([^\]|]+))?([^\]]*)\]/gi;
        var counter = 0;

        var processed = String(mdContent).replace(regex, function(fullMatch, rawUrl, rawParams) {
            counter++;
            var opts = {
                url: (rawUrl || (story && story.url) || '').trim(),
                title: (story && story.title) || 'Jogo',
                category: (story && story.category) || 'WEB GAME',
                ctaLabel: (story && story.ctaLabel) || 'JOGAR AGORA',
                layout: (story && story.embedLayout) || 'landscape',
                width: (story && story.embedWidth) || '',
                height: (story && story.embedHeight) || '',
                heavy: !!(story && story.heavyGame),
                autoEmbed: true
            };

            if (rawParams) {
                rawParams.split('|').forEach(function(part) {
                    var eqIdx = part.indexOf('=');
                    if (eqIdx === -1) return;
                    var key = part.slice(0, eqIdx).trim().toLowerCase();
                    var val = part.slice(eqIdx + 1).trim();
                    if (key === 'layout') opts.layout = val;
                    else if (key === 'title') opts.title = val;
                    else if (key === 'cta') opts.ctaLabel = val;
                    else if (key === 'width') opts.width = val;
                    else if (key === 'height') opts.height = val;
                    else if (key === 'heavy') opts.heavy = (val === 'true' || val === '1' || val === 'sim');
                    else if (key === 'embed') opts.autoEmbed = !(val === 'false' || val === '0' || val === 'nao');
                });
            }

            if (!opts.url) return fullMatch;

            var token = '<!--EE_GAME_WIDGET_' + counter + '-->';
            widgets.push({
                token: token,
                html: renderGameEmbedWidget(opts, 'game-widget-' + counter, 'inline-game-widget')
            });
            return '\n\n' + token + '\n\n';
        });

        return {
            markdown: processed,
            widgets: widgets
        };
    }

    function renderGamePanel(story, hasInlineWidgets) {
        var gamePanel = document.getElementById('story-game-panel');
        if (!gamePanel) return;

        // When the author already embedded [game:...] inside the narrative text, avoid duplicating at the top!
        if (!story || story.type !== 'game' || !story.url || hasInlineWidgets) {
            gamePanel.innerHTML = '';
            gamePanel.classList.add('hidden');
            return;
        }

        gamePanel.innerHTML = renderGameEmbedWidget({
            url: story.url,
            title: story.title,
            category: story.category,
            ctaLabel: story.ctaLabel,
            layout: story.embedLayout,
            width: story.embedWidth,
            height: story.embedHeight,
            heavy: !!story.heavyGame,
            autoEmbed: !!story.embedGame
        }, 'game-widget-main', '');
        gamePanel.classList.remove('hidden');
    }

    function loadHeavyGameEmbed(widgetId, url, title) {
        var stage = document.getElementById(widgetId + '-stage');
        if (!stage) return;
        stage.innerHTML = buildGameIframeHtml(url, title);
        ArchiveSFX.openArchive();
    }

    function activateYoutubeFacade(btn, youtubeId, title, itemId) {
        if (!btn || !youtubeId) return;
        var wrapper = btn.parentNode;
        if (!wrapper) return;
        ArchiveSFX.openArchive();
        if (window.MultiverseOS) {
            if (typeof window.MultiverseOS.onMediaPlaybackStart === 'function') {
                window.MultiverseOS.onMediaPlaybackStart('video');
            }
            if (itemId && typeof window.MultiverseOS.markDecoded === 'function') {
                window.MultiverseOS.markDecoded(itemId);
            }
        }
        var originParam = '';
        if (window.location && /^https?:$/.test(window.location.protocol) && window.location.origin && window.location.origin !== 'null') {
            originParam = '&origin=' + encodeURIComponent(window.location.origin);
        }
        wrapper.innerHTML = '<iframe src="https://www.youtube.com/embed/' + escapeHtml(youtubeId) + '?autoplay=1&rel=0' + originParam + '" title="' + escapeHtml(title || 'Vídeo') + '" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
    }

    function renderGameSpecsBar(story) {
        if (!story || story.type !== 'game' || !story.gameSpecs || typeof story.gameSpecs !== 'object') return '';
        var s = story.gameSpecs;
        var entries = [];
        if (s.platform) entries.push(['PLATAFORMA', s.platform]);
        if (s.status) entries.push(['STATUS', s.status]);
        if (s.version) entries.push(['VERSÃO', s.version]);
        if (s.controls) entries.push(['CONTROLES', s.controls]);
        if (entries.length === 0) return '';
        return '<div class="game-specs-bar" aria-label="Ficha técnica do jogo">' +
            entries.map(function(pair) {
                return '<div class="game-spec-item"><span class="game-spec-key">' + escapeHtml(pair[0]) + '</span><span class="game-spec-val">' + escapeHtml(pair[1]) + '</span></div>';
            }).join('') +
        '</div>';
    }

    function enhanceStoryImageCarousel(bodyContainer) {
        if (!bodyContainer) return;
        var imgs = Array.prototype.slice.call(bodyContainer.querySelectorAll('img'));
        if (imgs.length < 2) return;
        // Group consecutive paragraph-wrapped or sibling images into a horizontal carousel
        var groups = [];
        var current = [];
        imgs.forEach(function(img) {
            var block = (img.parentNode && img.parentNode.tagName === 'P' && img.parentNode.childNodes.length === 1) ? img.parentNode : img;
            if (current.length === 0) {
                current.push({ img: img, block: block });
            } else {
                var prevBlock = current[current.length - 1].block;
                if (prevBlock.nextElementSibling === block) {
                    current.push({ img: img, block: block });
                } else {
                    if (current.length >= 2) groups.push(current);
                    current = [{ img: img, block: block }];
                }
            }
        });
        if (current.length >= 2) groups.push(current);

        groups.forEach(function(group) {
            var carousel = document.createElement('div');
            carousel.className = 'story-gallery-carousel';
            carousel.setAttribute('role', 'region');
            carousel.setAttribute('aria-label', 'Galeria de capturas');
            var firstBlock = group[0].block;
            if (firstBlock.parentNode) {
                firstBlock.parentNode.insertBefore(carousel, firstBlock);
                group.forEach(function(entry) {
                    var slide = document.createElement('figure');
                    slide.className = 'gallery-slide';
                    slide.appendChild(entry.img);
                    if (entry.img.alt) {
                        var cap = document.createElement('figcaption');
                        cap.textContent = entry.img.alt;
                        slide.appendChild(cap);
                    }
                    carousel.appendChild(slide);
                    if (entry.block !== entry.img && entry.block.parentNode) {
                        entry.block.parentNode.removeChild(entry.block);
                    }
                });
            }
        });
    }

    function toggleGameFullscreen(widgetId) {
        var stage = document.getElementById(widgetId + '-stage');
        if (!stage) return;
        if (stage.classList.contains('hidden')) return;

        if (document.fullscreenElement === stage || document.webkitFullscreenElement === stage) {
            if (document.exitFullscreen) document.exitFullscreen();
            else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
            return;
        }

        if (window.CosmosEngine) window.CosmosEngine.pause('game');
        if (stage.requestFullscreen) {
            stage.requestFullscreen().catch(function() {});
        } else if (stage.webkitRequestFullscreen) {
            stage.webkitRequestFullscreen();
        }
        ArchiveSFX.openArchive();
    }

    function setGameEmbedLayout(widgetId, layout) {
        var stage = document.getElementById(widgetId + '-stage');
        var switcher = document.getElementById(widgetId + '-switcher');
        if (!stage) return;
        var validLayout = getValidGameLayout(layout);
        stage.classList.remove('layout-portrait', 'layout-landscape', 'layout-square', 'layout-wide', 'layout-custom');
        stage.classList.add('layout-' + validLayout);
        stage.removeAttribute('style');
        if (switcher) {
            switcher.querySelectorAll('.game-layout-btn').forEach(function(btn) {
                btn.classList.toggle('active', btn.dataset.layout === validLayout);
            });
        }
        ArchiveSFX.switchTab();
    }

    function toggleGameEmbed(widgetId, url, title) {
        var stage = document.getElementById(widgetId + '-stage');
        var btn = document.getElementById(widgetId + '-toggle');
        var switcher = document.getElementById(widgetId + '-switcher');
        var wrapper = document.querySelector('[data-game-widget="' + widgetId + '"]');
        if (!stage || !btn) return;
        var isHidden = stage.classList.contains('hidden');
        if (isHidden) {
            var isHeavy = wrapper && wrapper.getAttribute('data-heavy') === '1';
            stage.innerHTML = isHeavy ? buildHeavyGateHtml(widgetId, url, title) : buildGameIframeHtml(url, title);
            stage.classList.remove('hidden');
            if (switcher) switcher.classList.remove('hidden');
            btn.textContent = '✕ OCULTAR';
            btn.setAttribute('aria-pressed', 'true');
            ArchiveSFX.openArchive();
        } else {
            stage.innerHTML = '';
            stage.classList.add('hidden');
            if (switcher) switcher.classList.add('hidden');
            btn.textContent = '◈ INCORPORAR';
            btn.setAttribute('aria-pressed', 'false');
            ArchiveSFX.switchTab();
        }
    }

    /* ------------------------------------------------------------------------
       Immersive Story Reader Engine & Reading Comfort Controls
       ------------------------------------------------------------------------ */
    async function openStory(idOrSlug) {
        if (!idOrSlug) return;

        var story = state.catalog.items.find(function(i) {
            return (i.id === idOrSlug || i.slug === idOrSlug) && (i.type === 'text' || i.type === 'game');
        });

        if (!story) {
            console.error('[Story reader]: História não encontrada para id:', idOrSlug);
            return;
        }

        // Stop any active narration before switching story
        stopStoryTTS();

        // Save previously focused element for accessible return
        state.lastFocusedEl = document.activeElement;
        state.activeStory = story;
        ArchiveSFX.openArchive();

        // CRITICAL REQUIREMENT: Pause cosmos canvas during reading (and additionally for active games)
        if (window.CosmosEngine) {
            window.CosmosEngine.pause('reading');
            if (story.type === 'game' && story.embedGame && !story.heavyGame) {
                window.CosmosEngine.pause('game');
            }
        }
        if (window.MultiverseOS && typeof window.MultiverseOS.onMediaPlaybackStart === 'function' && story.type === 'game' && story.embedGame && !story.heavyGame) {
            window.MultiverseOS.onMediaPlaybackStart('game');
        }

        // Show Story Reader Popup Modal (do NOT hide underlying catalog section)
        updateReaderNowReading(story);
        var readerModal = document.getElementById('story-reader');
        if (readerModal) readerModal.classList.remove('hidden');
        document.body.classList.add('story-modal-open');
        syncModalBodyFlag();

        // Move focus into the reader close control
        var closeExt = document.getElementById('btn-reader-close-ext');
        var closeInline = document.getElementById('btn-reader-close-inline');
        setTimeout(function() {
            if (window.innerWidth <= 960 && closeInline) closeInline.focus();
            else if (closeExt) closeExt.focus();
        }, 60);

        // Reset scroll position of popup dialog smoothly to top & trigger Matrix reveal
        var dialog = document.getElementById('story-popup-dialog');
        if (dialog) {
            dialog.scrollTo({ top: 0, behavior: 'smooth' });
            dialog.classList.remove('matrix-switching');
            void dialog.offsetWidth;
            dialog.classList.add('matrix-switching');
        }

        // Fetch and Render Markdown Content via Tri-Tier loader
        var bodyContainer = document.getElementById('story-body');
        if (bodyContainer) {
            bodyContainer.innerHTML = '<p class="empty-message">Carregando registro e decodificando glifos dimensionais...</p>';

            var mdContent = await fetchMarkdownFile(story.file);
            if (mdContent) {
                // Safeguard: normalize maltuk1/maltuk2/conselho_solar_01 png/jpg to webp
                mdContent = mdContent
                    .replace(/images\/maltuk1\.(png|jpg)/gi, 'images/maltuk1.webp')
                    .replace(/images\/maltuk2\.(png|jpg)/gi, 'images/maltuk2.webp')
                    .replace(/images\/conselho_solar_01\.(png|jpg)/gi, 'images/conselho_solar_01.webp');

                // Expand inline [game:...] shortcodes into full narrative game widgets
                var expanded = expandGameShortcodes(mdContent, story);
                var renderedHtml = converter.makeHtml(expanded.markdown);
                expanded.widgets.forEach(function(w) {
                    renderedHtml = renderedHtml.replace(w.token, w.html);
                });

                // Render top panel ONLY if no inline [game:...] widgets were placed in the text
                renderGamePanel(story, expanded.widgets.length > 0);

                bodyContainer.innerHTML = renderedHtml;

                // Inject Draft status banner right after <h1> when item is flagged as isDraft
                if (story.isDraft) {
                    var draftBannerHtml =
                        '<div class="story-draft-banner" role="status">' +
                            '<span class="draft-banner-tag">RASCUNHO</span>' +
                            '<span>Este material ainda está em elaboração e pode receber alterações.</span>' +
                        '</div>';
                    var draftH1 = bodyContainer.querySelector('h1');
                    if (draftH1) draftH1.insertAdjacentHTML('afterend', draftBannerHtml);
                    else bodyContainer.insertAdjacentHTML('afterbegin', draftBannerHtml);
                }

                // Inject optional Game Specs technical bar right after <h1> for game posts
                if (story.type === 'game') {
                    var specsHtml = renderGameSpecsBar(story);
                    if (specsHtml) {
                        var h1El = bodyContainer.querySelector('h1');
                        if (h1El) h1El.insertAdjacentHTML('afterend', specsHtml);
                        else bodyContainer.insertAdjacentHTML('afterbegin', specsHtml);
                    }
                }

                // Auto-wrap consecutive screenshots into a horizontal carousel
                enhanceStoryImageCarousel(bodyContainer);

                // Notify MultiverseOS (marks decoded in Sincronia & auto-links Codex terms)
                if (window.MultiverseOS && typeof window.MultiverseOS.onRecordOpened === 'function') {
                    window.MultiverseOS.onRecordOpened(story, bodyContainer);
                }

                // Smooth Matrix reveal on rendered story content
                bodyContainer.classList.remove('matrix-switching');
                void bodyContainer.offsetWidth;
                bodyContainer.classList.add('matrix-switching');

                // Attach click listeners to all rendered images to trigger high-res lightbox
                bodyContainer.querySelectorAll('img').forEach(function(img) {
                    img.addEventListener('click', function(e) {
                        e.stopPropagation();
                        openLightbox(img.src, img.alt || story.title);
                    });
                });
            } else {
                bodyContainer.innerHTML = '<p class="empty-message">Não foi possível carregar o conteúdo deste registro (' + escapeHtml(story.file) + ').</p>';
            }
        }

        // Render Related Items Block (relatedIds)
        var relatedSection = document.getElementById('story-related-section');
        var relatedGrid = document.getElementById('story-related-grid');
        if (relatedSection && relatedGrid) {
            if (Array.isArray(story.relatedIds) && story.relatedIds.length > 0) {
                var relatedItems = state.catalog.items.filter(function(i) {
                    return story.relatedIds.includes(i.id) || story.relatedIds.includes(i.slug);
                });

                if (relatedItems.length > 0) {
                    relatedGrid.innerHTML = relatedItems.map(function(item, rIdx) {
                        return renderCardHTML(item, rIdx + 1);
                    }).join('');
                    relatedSection.classList.remove('hidden');
                } else {
                    relatedSection.classList.add('hidden');
                }
            } else {
                relatedSection.classList.add('hidden');
            }
        }

        // Update URL Hash for direct link sharing
        if (history.replaceState) {
            history.replaceState(null, null, '#story=' + (story.slug || story.id));
        } else {
            window.location.hash = 'story=' + (story.slug || story.id);
        }

        // Reset progress bar
        updateReadingProgress();
    }

    function closeStory() {
        if (!state.activeStory) return;
        stopStoryTTS();
        state.activeStory = null;

        // Stop any embedded game iframe immediately
        var gamePanel = document.getElementById('story-game-panel');
        if (gamePanel) {
            gamePanel.innerHTML = '';
            gamePanel.classList.add('hidden');
        }

        // Hide Reader Modal
        var readerModal = document.getElementById('story-reader');
        if (readerModal) readerModal.classList.add('hidden');
        document.body.classList.remove('story-modal-open');
        syncModalBodyFlag();

        if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
            state.lastFocusedEl.focus();
            state.lastFocusedEl = null;
        }

        // CRITICAL REQUIREMENT: Automatically resume Cosmos animation on exit
        if (window.CosmosEngine) {
            window.CosmosEngine.resume('game');
            window.CosmosEngine.resume('reading');
        }
        if (window.MultiverseOS && typeof window.MultiverseOS.onMediaPlaybackStop === 'function') {
            window.MultiverseOS.onMediaPlaybackStop('game');
        }

        // Reset progress bar
        var bar = document.getElementById('reading-progress-bar');
        if (bar) {
            bar.style.width = '0%';
            bar.setAttribute('aria-valuenow', 0);
        }

        // Restore URL hash to active section
        if (history.replaceState) {
            history.replaceState(null, null, '#section=' + (state.activeSection || 'textos'));
        }
    }

    /* ------------------------------------------------------------------------
       Reading Comfort Toolbar Controls
       ------------------------------------------------------------------------ */
    function adjustStoryFontSize(delta) {
        var newSize = Math.min(28, Math.max(14, state.readerPrefs.fontSize + delta * 2));
        state.readerPrefs.fontSize = newSize;

        document.documentElement.style.setProperty('--reading-font-size', newSize + 'px');
        var display = document.getElementById('font-size-display');
        if (display) display.textContent = newSize + 'px';

        saveReaderPreferences();
    }

    function setStoryFontFamily(fontKey) {
        state.readerPrefs.font = fontKey;
        document.body.setAttribute('data-reading-font', fontKey);
        saveReaderPreferences();
    }

    function setStoryColumnWidth(widthKey) {
        state.readerPrefs.width = widthKey;
        document.body.setAttribute('data-reading-width', widthKey);
        saveReaderPreferences();
    }

    function setStoryContrastTheme(themeKey) {
        state.readerPrefs.contrast = themeKey;
        document.body.setAttribute('data-reading-theme', themeKey);
        saveReaderPreferences();
    }

    function saveReaderPreferences() {
        try {
            localStorage.setItem('ee_reader_prefs', JSON.stringify(state.readerPrefs));
        } catch (e) {
            // Ignore quota errors
        }
    }

    function loadReaderPreferences() {
        try {
            var raw = localStorage.getItem('ee_reader_prefs');
            if (raw) {
                var parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object' && parsed.prefsVersion === 2) {
                    if (typeof parsed.fontSize === 'number') state.readerPrefs.fontSize = parsed.fontSize;
                    if (typeof parsed.font === 'string') state.readerPrefs.font = parsed.font;
                    if (typeof parsed.width === 'string') state.readerPrefs.width = parsed.width;
                    if (typeof parsed.contrast === 'string') state.readerPrefs.contrast = parsed.contrast;
                } else {
                    saveReaderPreferences();
                }
            }
        } catch (e) {
            // Fallback to defaults
        }

        // Apply to DOM
        document.documentElement.style.setProperty('--reading-font-size', state.readerPrefs.fontSize + 'px');
        document.body.setAttribute('data-reading-font', state.readerPrefs.font);
        document.body.setAttribute('data-reading-width', state.readerPrefs.width);
        document.body.setAttribute('data-reading-theme', state.readerPrefs.contrast);

        // Sync Toolbar Form Elements
        var display = document.getElementById('font-size-display');
        var fontSelect = document.getElementById('reader-font-select');
        var widthSelect = document.getElementById('reader-width-select');
        var contrastSelect = document.getElementById('reader-contrast-select');

        if (display) display.textContent = state.readerPrefs.fontSize + 'px';
        if (fontSelect) fontSelect.value = state.readerPrefs.font;
        if (widthSelect) widthSelect.value = state.readerPrefs.width;
        if (contrastSelect) contrastSelect.value = state.readerPrefs.contrast;
    }

    /* ------------------------------------------------------------------------
       Story Link & Social Sharing Controls
       ------------------------------------------------------------------------ */
    function getStoryShareUrl() {
        if (!state.activeStory) return window.location.href;
        var slug = state.activeStory.slug || state.activeStory.id;
        var isProdHost = window.location.protocol === 'https:' &&
            window.location.hostname !== 'localhost' &&
            window.location.hostname !== '127.0.0.1';
        if (isProdHost) {
            return window.location.origin + '/arquivo/' + encodeURIComponent(slug);
        }
        var base = window.location.protocol + '//' + window.location.host + window.location.pathname;
        return base + '#story=' + slug;
    }

    function copyStoryLink() {
        var url = getStoryShareUrl();
        var btnEl = document.getElementById('btn-copy-link');
        var iconDefault = document.getElementById('copy-link-icon-default');
        var iconCheck = document.getElementById('copy-link-icon-check');

        function onCopied() {
            if (btnEl) btnEl.classList.add('is-copied');
            if (iconDefault) iconDefault.classList.add('hidden');
            if (iconCheck) iconCheck.classList.remove('hidden');
            setTimeout(function() {
                if (btnEl) btnEl.classList.remove('is-copied');
                if (iconDefault) iconDefault.classList.remove('hidden');
                if (iconCheck) iconCheck.classList.add('hidden');
            }, 2000);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(onCopied).catch(function() {
                fallbackCopyText(url);
                onCopied();
            });
        } else {
            fallbackCopyText(url);
            onCopied();
        }
    }

    function fallbackCopyText(text) {
        var textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
        } catch (e) {
            // Ignore
        }
        document.body.removeChild(textarea);
    }

    function shareStory(platform) {
        if (!state.activeStory) return;
        var url = getStoryShareUrl();
        var title = state.activeStory.title || 'Esquizofrenia Estelar';
        var shareText = title + ' — Os Arquivos do Multiverso';
        var shareTarget = '';

        if (platform === 'whatsapp') {
            shareTarget = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(shareText + ' ' + url);
        } else if (platform === 'x' || platform === 'twitter') {
            shareTarget = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(shareText) + '&url=' + encodeURIComponent(url);
        } else if (platform === 'facebook') {
            shareTarget = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
        } else if (platform === 'telegram') {
            shareTarget = 'https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(shareText);
        }

        if (shareTarget) {
            window.open(shareTarget, '_blank', 'noopener,noreferrer,width=600,height=480');
        }
    }

    /* ------------------------------------------------------------------------
       Reading Progress Bar Tracker
       ------------------------------------------------------------------------ */
    function updateReadingProgress() {
        var bar = document.getElementById('reading-progress-bar');
        if (!bar) return;

        if (!state.activeStory) {
            bar.style.width = '0%';
            bar.setAttribute('aria-valuenow', 0);
            return;
        }

        var dialog = document.getElementById('story-popup-dialog');
        if (!dialog) return;

        var scrollTop = dialog.scrollTop;
        var scrollHeight = dialog.scrollHeight - dialog.clientHeight;

        var progress = scrollHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / scrollHeight) * 100))) : 0;
        bar.style.width = progress + '%';
        bar.setAttribute('aria-valuenow', progress);
    }

    /* ------------------------------------------------------------------------
       High-Resolution Image Lightbox Modal
       ------------------------------------------------------------------------ */
    function openLightbox(src, caption) {
        var modal = document.getElementById('image-lightbox');
        var img = document.getElementById('lightbox-img');
        var cap = document.getElementById('lightbox-caption');
        if (!modal || !img) return;

        state.lastFocusedEl = document.activeElement;
        ArchiveSFX.openArchive();
        img.src = src;
        img.alt = caption || '';
        if (cap) cap.textContent = caption || '';
        modal.classList.remove('hidden');
        syncModalBodyFlag();

        var closeBtn = document.getElementById('btn-lightbox-close');
        if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
        var modal = document.getElementById('image-lightbox');
        if (modal) modal.classList.add('hidden');
        syncModalBodyFlag();
        if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
            state.lastFocusedEl.focus();
            state.lastFocusedEl = null;
        }
    }

    /* ------------------------------------------------------------------------
       Search Overlay Modal Engine
       ------------------------------------------------------------------------ */
    function openSearchOverlay() {
        var overlay = document.getElementById('search-overlay');
        var input = document.getElementById('overlay-search-input');
        if (!overlay) return;

        state.lastFocusedEl = document.activeElement;
        ArchiveSFX.switchTab();
        overlay.classList.remove('hidden');
        syncModalBodyFlag();
        if (input) {
            input.focus();
            if (input.value.trim()) {
                handleOverlaySearch(input.value.trim());
            } else {
                var resultsContainer = document.getElementById('search-overlay-results');
                if (resultsContainer) {
                    resultsContainer.innerHTML = '<div class="search-empty-state">Digite um termo para pesquisar em todos os registros do multiverso...</div>';
                }
            }
        }
    }

    function closeSearchOverlay() {
        var overlay = document.getElementById('search-overlay');
        var input = document.getElementById('overlay-search-input');
        if (overlay) overlay.classList.add('hidden');
        if (input) input.value = '';
        syncModalBodyFlag();
        if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
            state.lastFocusedEl.focus();
            state.lastFocusedEl = null;
        }
    }

    function handleOverlaySearch(query) {
        var resultsContainer = document.getElementById('search-overlay-results');
        if (!resultsContainer) return;

        var q = (query || '').trim().toLowerCase();
        if (!q) {
            resultsContainer.innerHTML = '<div class="search-empty-state">Digite um termo para pesquisar em todos os registros do multiverso...</div>';
            return;
        }

        var matches = state.catalog.items.filter(function(item) {
            var searchIn = (
                (item.title || '') + ' ' +
                (item.summary || '') + ' ' +
                (item.category || '') + ' ' +
                (item.saga || '') + ' ' +
                (item.tags || []).join(' ')
            ).toLowerCase();

            return searchIn.indexOf(q) !== -1;
        });

        if (matches.length === 0) {
            resultsContainer.innerHTML = '<div class="search-empty-state">Nenhum registro encontrado para "' + escapeHtml(query) + '".</div>';
            return;
        }

        resultsContainer.innerHTML = matches.map(function(item) {
            var typeLabel = item.type === 'text' ? 'Texto' : (item.type === 'audio' ? 'Áudio' : (item.type === 'game' ? 'Jogo' : 'Vídeo'));
            var typeClass = 'type-' + item.type;
            var targetParam = escapeHtml(item.slug || item.id);

            return '<button type="button" class="search-result-item" onclick="onSearchResultClick(\'' + item.type + '\', \'' + targetParam + '\')">' +
                '<span class="search-result-top">' +
                    '<span class="search-result-title">' + escapeHtml(item.title) + '</span>' +
                    '<span class="search-result-type ' + typeClass + '">' + typeLabel + '</span>' +
                '</span>' +
                (item.summary ? '<span class="search-result-summary">' + escapeHtml(item.summary) + '</span>' : '') +
            '</button>';
        }).join('');
    }

    function onSearchResultClick(type, idOrSlug) {
        closeSearchOverlay();
        if (type === 'text' || type === 'game') {
            openStory(idOrSlug);
        } else if (type === 'audio') {
            navigateTo('audios');
        } else if (type === 'video') {
            navigateTo('videos');
        }
    }

    /* ------------------------------------------------------------------------
       Navigation & Section Routing
       ------------------------------------------------------------------------ */
    function hideAllSections() {
        document.querySelectorAll('.catalog-section').forEach(function(el) {
            el.classList.add('hidden');
            el.classList.remove('matrix-section-enter');
        });
    }

    function navigateTo(sectionId, updateHash) {
        // If story modal is currently open, close it cleanly
        if (state.activeStory) {
            closeStory();
        }
        if (ttsState.source === 'intro' && sectionId !== 'intro') {
            stopStoryTTS();
        }

        // CRITICAL REQUIREMENT: Always resume animated cosmos canvas when navigating sections
        if (window.CosmosEngine) {
            window.CosmosEngine.resume('reading');
        }

        hideAllSections();

        var targetSection = document.getElementById('section-' + sectionId);
        if (!targetSection) {
            targetSection = document.getElementById('section-intro');
            sectionId = 'intro';
        }

        targetSection.classList.remove('hidden');
        state.activeSection = sectionId;

        if (updateHash !== false) {
            ArchiveSFX.switchTab();
        }

        // Update HUD Sector Readout with Matrix glyph-scramble decode
        var readoutEl = document.getElementById('hud-sector-readout');
        if (readoutEl) {
            scrambleText(readoutEl, SECTOR_LABELS[sectionId] || SECTOR_LABELS.intro);
        }

        // Matrix section transition animation
        targetSection.classList.remove('matrix-section-enter');
        void targetSection.offsetWidth;
        targetSection.classList.add('matrix-section-enter');

        // Matrix Header "Suck-In" compact warp collapse when clicking menus
        var isCompact = (sectionId !== 'intro');
        var mainHeader = document.querySelector('.main-header');
        if (mainHeader) {
            mainHeader.classList.toggle('header-compact', isCompact);
        }
        document.body.classList.toggle('header-compact', isCompact);

        // Matrix glow pulse on the orbital emblem
        var emblem = document.querySelector('.emblem-wrapper');
        if (emblem) {
            emblem.classList.remove('emblem-pulse');
            void emblem.offsetWidth;
            emblem.classList.add('emblem-pulse');
        }

        // Subtle Matrix entrance animation for cards in section
        var cards = targetSection.querySelectorAll('.cyber-card');
        if (cards && cards.length > 0) {
            cards.forEach(function(card) {
                card.classList.remove('matrix-entering');
                void card.offsetWidth;
                card.classList.add('matrix-entering');
            });
        }

        // Update active navigation tab (Only Textos, Áudios, Vídeos)
        document.querySelectorAll('.main-nav .nav-tab').forEach(function(tab) {
            var tabId = tab.id.replace('nav-btn-', '');
            tab.classList.toggle('active', tabId === sectionId);
        });

        // Smooth scroll to top of viewport
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Update URL hash
        if (updateHash !== false) {
            if (history.replaceState) {
                history.replaceState(null, null, '#section=' + sectionId);
            } else {
                window.location.hash = 'section=' + sectionId;
            }
        }
    }

    function handleHashRoute() {
        // Support clean shareable OpenGraph routes: /arquivo/<slug>
        if (window.location.pathname && window.location.pathname.indexOf('/arquivo/') === 0) {
            var pathSlug = decodeURIComponent(window.location.pathname.replace(/^\/arquivo\//, '').replace(/\/+$/, ''));
            if (pathSlug) {
                if (history.replaceState) {
                    history.replaceState(null, null, '/#story=' + pathSlug);
                }
                openStory(pathSlug);
                return;
            }
        }

        var hash = window.location.hash.slice(1);
        if (!hash) {
            if (state.activeSection !== 'intro') {
                navigateTo('intro', false);
            }
            return;
        }

        if (hash.indexOf('story=') === 0) {
            var slug = hash.replace('story=', '');
            openStory(slug);
        } else if (hash.indexOf('section=') === 0) {
            var section = hash.replace('section=', '');
            navigateTo(section, false);
        } else if (['intro', 'textos', 'audios', 'videos', 'jogos'].includes(hash)) {
            navigateTo(hash, false);
        }
    }

    /* ------------------------------------------------------------------------
       Global Event Listeners
       ------------------------------------------------------------------------ */
    window.addEventListener('hashchange', handleHashRoute);

    // Keyboard Shortcuts (ESC closes modals/reader; ArrowLeft/Right steps carousel; / or Ctrl+K opens search)
    window.addEventListener('keydown', function(e) {
        var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        var isEditing = (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable));

        if (e.key === 'Escape' || e.key === 'Esc') {
            var searchModal = document.getElementById('search-overlay');
            if (searchModal && !searchModal.classList.contains('hidden')) {
                closeSearchOverlay();
                return;
            }
            var lightbox = document.getElementById('image-lightbox');
            if (lightbox && !lightbox.classList.contains('hidden')) {
                closeLightbox();
                return;
            }
            if (state.activeStory) {
                closeStory();
                return;
            }
            return;
        }

        // Story Reader Carousel Navigation via Arrow Keys
        if (state.activeStory && !isEditing) {
            var lb = document.getElementById('image-lightbox');
            var lbOpen = lb && !lb.classList.contains('hidden');
            var sm = document.getElementById('search-overlay');
            var smOpen = sm && !sm.classList.contains('hidden');

            if (!lbOpen && !smOpen) {
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    prevStory();
                    return;
                }
                if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    nextStory();
                    return;
                }
            }
        }

        // Shortcut: / or Ctrl+K / Cmd+K to open search overlay
        if ((e.key === '/' && !isEditing) || ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K'))) {
            e.preventDefault();
            openSearchOverlay();
        }
    });

    // Attach search input real-time listener
    function initSearchOverlayListeners() {
        var input = document.getElementById('overlay-search-input');
        if (input) {
            input.addEventListener('input', function(e) {
                handleOverlaySearch(e.target.value);
            });
        }
    }

    /* ------------------------------------------------------------------------
       Text-to-Speech (Accessibility Narration via Web Speech API)
       ------------------------------------------------------------------------ */
    var ttsState = {
        source: null, // 'story' | 'intro'
        isSpeaking: false,
        isPaused: false,
        rate: 1.0,
        chunks: [],
        chunkIndex: 0
    };

    function getBestPortugueseVoice() {
        if (!('speechSynthesis' in window)) return null;
        var voices = window.speechSynthesis.getVoices() || [];
        var ptBr = voices.find(function(v) { return /pt[-_]BR/i.test(v.lang); });
        if (ptBr) return ptBr;
        return voices.find(function(v) { return /^pt/i.test(v.lang); }) || null;
    }

    function extractReadableTextFromElement(elId) {
        var el = document.getElementById(elId);
        if (!el) return '';
        var clone = el.cloneNode(true);
        clone.querySelectorAll('.intro-tts-controls, select, button').forEach(function(node) {
            node.remove();
        });
        return (clone.innerText || clone.textContent || '').replace(/\s+/g, ' ').trim();
    }

    function splitTextIntoTTSChunks(text) {
        if (!text) return [];
        var sentences = text.match(/[^.!?]+[.!?]*\s*/g) || [text];
        var chunks = [];
        var buffer = '';

        sentences.forEach(function(sentence) {
            if ((buffer + sentence).length > 220 && buffer.length > 0) {
                chunks.push(buffer.trim());
                buffer = sentence;
            } else {
                buffer += sentence;
            }
        });
        if (buffer.trim()) chunks.push(buffer.trim());
        return chunks;
    }

    function updateSingleTTSUI(prefix, isTargetActive) {
        var toggleBtn = document.getElementById(prefix ? prefix + '-tts-toggle' : 'btn-tts-toggle');
        var stopBtn = document.getElementById(prefix ? prefix + '-tts-stop' : 'btn-tts-stop');
        var rateSelect = document.getElementById(prefix ? prefix + '-tts-rate-select' : 'tts-rate-select');
        var iconPlay = document.getElementById(prefix ? prefix + '-tts-icon-play' : 'tts-icon-play');
        var iconPause = document.getElementById(prefix ? prefix + '-tts-icon-pause' : 'tts-icon-pause');

        var playingNow = isTargetActive && ttsState.isSpeaking && !ttsState.isPaused;
        var activeOrPaused = isTargetActive && (ttsState.isSpeaking || ttsState.isPaused);

        if (toggleBtn) {
            toggleBtn.classList.toggle('is-speaking', playingNow);
            toggleBtn.setAttribute('aria-pressed', playingNow ? 'true' : 'false');
            toggleBtn.setAttribute('aria-label', playingNow ? 'Pausar narração' : (activeOrPaused ? 'Retomar narração' : 'Ouvir texto (narração por voz)'));
            toggleBtn.title = playingNow ? 'Pausar narração' : (activeOrPaused ? 'Retomar narração' : 'Ouvir texto (Text-to-Speech)');
        }
        if (iconPlay) iconPlay.classList.toggle('hidden', playingNow);
        if (iconPause) iconPause.classList.toggle('hidden', !playingNow);
        if (stopBtn) stopBtn.classList.toggle('hidden', !activeOrPaused);
        if (rateSelect) {
            rateSelect.classList.toggle('hidden', !activeOrPaused);
            rateSelect.value = String(ttsState.rate);
        }
    }

    var introAudioEl = null;
    var INTRO_AUDIO_SRC = 'audio/intro_narracao.mp3';

    function formatAudioClock(sec) {
        if (!isFinite(sec) || sec < 0) return '0:00';
        var m = Math.floor(sec / 60);
        var s = Math.floor(sec % 60);
        return m + ':' + (s < 10 ? '0' : '') + s;
    }

    function ensureIntroAudio() {
        if (introAudioEl) return introAudioEl;
        introAudioEl = new Audio(INTRO_AUDIO_SRC);
        introAudioEl.preload = 'metadata';
        introAudioEl.addEventListener('timeupdate', updateIntroAudioTimeUI);
        introAudioEl.addEventListener('loadedmetadata', updateIntroAudioTimeUI);
        introAudioEl.addEventListener('ended', function() {
            stopIntroAudio();
            updateTTSUI();
        });
        introAudioEl.addEventListener('error', function() {
            stopIntroAudio();
            updateTTSUI();
        });
        return introAudioEl;
    }

    function updateIntroAudioTimeUI() {
        var timeEl = document.getElementById('intro-audio-time');
        if (!timeEl || !introAudioEl) return;
        var cur = formatAudioClock(introAudioEl.currentTime);
        var dur = isFinite(introAudioEl.duration) && introAudioEl.duration > 0 ? ' / ' + formatAudioClock(introAudioEl.duration) : '';
        timeEl.textContent = cur + dur;
    }

    function stopIntroAudio() {
        if (introAudioEl) {
            introAudioEl.pause();
            try { introAudioEl.currentTime = 0; } catch (e) {}
        }
        if (ttsState.source === 'intro') {
            ttsState.source = null;
            ttsState.isSpeaking = false;
            ttsState.isPaused = false;
        }
    }

    function updateTTSUI() {
        updateSingleTTSUI('', ttsState.source === 'story');
        var iActive = ttsState.source === 'intro';
        var iPlaying = iActive && ttsState.isSpeaking && !ttsState.isPaused;
        var iVisible = iActive && (ttsState.isSpeaking || ttsState.isPaused);
        var iBtn = document.getElementById('btn-intro-tts-toggle');
        var iPlayIcon = document.getElementById('intro-tts-icon-play');
        var iPauseIcon = document.getElementById('intro-tts-icon-pause');
        var iStopBtn = document.getElementById('btn-intro-tts-stop');
        var iRate = document.getElementById('intro-tts-rate-select');
        var iLabel = document.getElementById('intro-tts-label');
        var iTime = document.getElementById('intro-audio-time');
        if (iBtn) {
            iBtn.classList.toggle('is-speaking', iPlaying);
            iBtn.classList.toggle('is-paused', iActive && ttsState.isPaused);
            iBtn.setAttribute('aria-pressed', iPlaying ? 'true' : 'false');
            iBtn.title = iPlaying ? 'Pausar áudio' : (iVisible ? 'Retomar áudio' : 'Ouvir apresentação (áudio gravado)');
        }
        if (iPlayIcon) iPlayIcon.classList.toggle('hidden', iPlaying);
        if (iPauseIcon) iPauseIcon.classList.toggle('hidden', !iPlaying);
        if (iStopBtn) iStopBtn.classList.toggle('hidden', !iVisible);
        if (iTime) iTime.classList.toggle('hidden', !iVisible);
        if (iLabel) iLabel.textContent = iPlaying ? 'PAUSAR' : (iVisible ? 'RETOMAR' : 'OUVIR');
        if (iRate) {
            iRate.classList.toggle('hidden', !iVisible);
            iRate.value = String(ttsState.rate);
        }
    }

    function speakNextTTSChunk() {
        if (!('speechSynthesis' in window) || !ttsState.isSpeaking || ttsState.isPaused) return;
        if (ttsState.chunkIndex >= ttsState.chunks.length) {
            stopStoryTTS();
            return;
        }

        var chunk = ttsState.chunks[ttsState.chunkIndex];
        var utterance = new SpeechSynthesisUtterance(chunk);
        utterance.lang = 'pt-BR';
        utterance.rate = ttsState.rate;
        var voice = getBestPortugueseVoice();
        if (voice) utterance.voice = voice;

        utterance.onend = function() {
            if (!ttsState.isSpeaking || ttsState.isPaused) return;
            ttsState.chunkIndex++;
            speakNextTTSChunk();
        };

        utterance.onerror = function() {
            stopStoryTTS();
        };

        window.speechSynthesis.speak(utterance);
    }

    function toggleTTSForSource(source, elementId) {
        if (!('speechSynthesis' in window)) {
            alert('Seu navegador não suporta leitura por voz (SpeechSynthesis).');
            return;
        }

        if (ttsState.source === source && ttsState.isSpeaking && !ttsState.isPaused) {
            ttsState.isPaused = true;
            window.speechSynthesis.pause();
            updateTTSUI();
            return;
        }

        if (ttsState.source === source && ttsState.isSpeaking && ttsState.isPaused) {
            ttsState.isPaused = false;
            window.speechSynthesis.resume();
            updateTTSUI();
            return;
        }

        var text = extractReadableTextFromElement(elementId);
        if (!text) return;

        stopIntroAudio();
        window.speechSynthesis.cancel();
        ttsState.source = source;
        ttsState.chunks = splitTextIntoTTSChunks(text);
        ttsState.chunkIndex = 0;
        ttsState.isSpeaking = true;
        ttsState.isPaused = false;
        updateTTSUI();
        speakNextTTSChunk();
    }

    function toggleStoryTTS() {
        toggleTTSForSource('story', 'story-body');
    }

    function toggleIntroTTS() {
        var audio = ensureIntroAudio();

        if (ttsState.source === 'intro' && ttsState.isSpeaking && !ttsState.isPaused) {
            audio.pause();
            ttsState.isPaused = true;
            updateTTSUI();
            return;
        }

        if (ttsState.source === 'intro' && ttsState.isSpeaking && ttsState.isPaused) {
            ttsState.isPaused = false;
            audio.playbackRate = ttsState.rate;
            audio.play().catch(function() {
                stopIntroAudio();
                updateTTSUI();
            });
            updateTTSUI();
            return;
        }

        // Stop any active story speech synthesis first
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        ttsState.source = 'intro';
        ttsState.chunks = [];
        ttsState.chunkIndex = 0;
        ttsState.isSpeaking = true;
        ttsState.isPaused = false;
        audio.playbackRate = ttsState.rate;
        if (window.MultiverseOS && typeof window.MultiverseOS.onMediaPlaybackStart === 'function') {
            window.MultiverseOS.onMediaPlaybackStart('audio');
        }
        updateIntroAudioTimeUI();
        updateTTSUI();
        audio.play().catch(function() {
            stopIntroAudio();
            updateTTSUI();
        });
    }

    function stopStoryTTS() {
        stopIntroAudio();
        ttsState.source = null;
        ttsState.isSpeaking = false;
        ttsState.isPaused = false;
        ttsState.chunks = [];
        ttsState.chunkIndex = 0;
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        updateTTSUI();
    }

    function setStoryTTSRate(rateVal) {
        var parsed = parseFloat(rateVal);
        if (!isNaN(parsed) && parsed > 0) {
            ttsState.rate = parsed;
            if (introAudioEl) {
                introAudioEl.playbackRate = parsed;
            }
            if (ttsState.source === 'story' && ttsState.isSpeaking && !ttsState.isPaused) {
                var savedIdx = ttsState.chunkIndex;
                var savedChunks = ttsState.chunks.slice();
                window.speechSynthesis.cancel();
                ttsState.chunks = savedChunks;
                ttsState.chunkIndex = savedIdx;
                speakNextTTSChunk();
            }
        }
    }

    window.addEventListener('beforeunload', stopStoryTTS);

    /* ------------------------------------------------------------------------
       Public Backward-Compatibility API
       ------------------------------------------------------------------------ */
    global.navigateTo = navigateTo;
    global.openStory = openStory;
    global.closeStory = closeStory;
    global.prevStory = prevStory;
    global.nextStory = nextStory;
    global.scrollStoryToTop = scrollStoryToTop;
    global.openSearchOverlay = openSearchOverlay;
    global.closeSearchOverlay = closeSearchOverlay;
    global.onSearchResultClick = onSearchResultClick;
    global.adjustStoryFontSize = adjustStoryFontSize;
    global.setStoryFontFamily = setStoryFontFamily;
    global.setStoryColumnWidth = setStoryColumnWidth;
    global.setStoryContrastTheme = setStoryContrastTheme;
    global.copyStoryLink = copyStoryLink;
    global.shareStory = shareStory;
    global.toggleStoryTTS = toggleStoryTTS;
    global.toggleIntroTTS = toggleIntroTTS;
    global.stopStoryTTS = stopStoryTTS;
    global.setStoryTTSRate = setStoryTTSRate;
    global.openLightbox = openLightbox;
    global.closeLightbox = closeLightbox;
    global.toggleArchiveSFX = toggleArchiveSFX;
    global.toggleCosmosMotion = toggleCosmosMotion;
    global.openRandomRecord = openRandomRecord;
    global.setSectorFilter = setSectorFilter;
    global.toggleGameEmbed = toggleGameEmbed;
    global.setGameEmbedLayout = setGameEmbedLayout;
    global.loadHeavyGameEmbed = loadHeavyGameEmbed;
    global.toggleGameFullscreen = toggleGameFullscreen;
    global.activateYoutubeFacade = activateYoutubeFacade;

    // Decoupled Bridge API for multiverse-os.js
    global.EEPortal = {
        getCatalog: function() { return state.catalog; },
        getTheme: function() { return state.theme; },
        getActiveSection: function() { return state.activeSection; },
        getActiveStory: function() { return state.activeStory; },
        applyThemePreset: applyThemePreset,
        fetchMarkdownFile: fetchMarkdownFile,
        escapeHtml: escapeHtml,
        navigateTo: navigateTo,
        openStory: openStory,
        openRandomRecord: openRandomRecord,
        toggleCosmosMotion: toggleCosmosMotion,
        syncModalBodyFlag: syncModalBodyFlag,
        getYoutubeId: getYoutubeId,
        sfx: ArchiveSFX
    };

    // Holographic Cursor Sheen & Subtle Hover Sound Listeners
    function initInteractiveEffects() {
        document.addEventListener('pointermove', function(e) {
            var target = e.target && e.target.closest ? e.target.closest('.cyber-card, .deck-module') : null;
            if (!target) return;
            var rect = target.getBoundingClientRect();
            target.style.setProperty('--card-mx', (e.clientX - rect.left) + 'px');
            target.style.setProperty('--card-my', (e.clientY - rect.top) + 'px');
        }, { passive: true });

        document.addEventListener('pointerenter', function(e) {
            if (e.target && e.target.closest && e.target.closest('.nav-tab, .deck-module, .hud-action-btn, .sector-chip')) {
                ArchiveSFX.hover();
            }
        }, true);
    }

    // Legacy wrappers for backward compatibility
    global.loadIntro = function() { navigateTo('intro'); };
    global.loadTextos = function() { navigateTo('textos'); };
    global.loadAudios = function() { navigateTo('audios'); };
    global.loadVideos = function() { navigateTo('videos'); };
    global.showSection = function(id) { navigateTo(id); };
    global.loadTexto = function(filePath) {
        var slug = filePath.replace(/^texts\//, '').replace(/\.md$/, '');
        openStory(slug);
    };

    /* ------------------------------------------------------------------------
       Initialization on DOM Ready
       ------------------------------------------------------------------------ */
    async function initApp() {
        ArchiveSFX.init();
        initInteractiveEffects();
        loadReaderPreferences();
        initSearchOverlayListeners();

        // Attach scroll listener to story popup dialog for progress tracking
        var dialog = document.getElementById('story-popup-dialog');
        if (dialog) {
            dialog.addEventListener('scroll', updateReadingProgress, { passive: true });
        }

        await loadTheme();
        await loadCatalog();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initApp);
    } else {
        initApp();
    }

})(typeof window !== 'undefined' ? window : this);
