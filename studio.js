/**
 * Esquizofrenia Estelar 2.0 - Local Admin Studio
 * Zero Emojis - 100% Typographic Glyphs & Clean Vector SVGs
 * 
 * Funcionalidades:
 * - Persistência direta via File System Access API (showDirectoryPicker)
 * - Cache local de contingência (localStorage: ee_studio_backup)
 * - Navegação simplificada em 3 abas: Conteúdo, Anotações & Voz, Visual
 * - Criação e edição unificada de Textos, Áudios e Vídeos
 * - Preview ao vivo do post exatamente como aparece no portal público
 * - Ditado por voz nativo contínuo em pt-BR com pontuação falada
 * - 4 Presets artísticos instantâneos e personalização de tema
 * - Regeneração automática de texts.json e media.json
 */

(function() {
  'use strict';

  // =========================================================================
  // DADOS PADRÃO DE INICIALIZAÇÃO
  // =========================================================================

  var DEFAULT_CATALOG = {
    "version": "2.0",
    "updatedAt": new Date().toISOString(),
    "introFile": "texts/intro.md",
    "categories": [
      "Raças & Entidades",
      "Crônicas & Sagas",
      "Transmissões Sonoras",
      "Registros Visuais",
      "Arquivos Técnicos",
      "Arcade & Web Games"
    ],
    "items": [
      {
        "id": "01-os-arquivistas",
        "title": "Os Arquivistas",
        "slug": "os-arquivistas",
        "type": "text",
        "status": "published",
        "isDraft": true,
        "category": "Raças & Entidades",
        "saga": "Cérebro de Matriosca",
        "tags": ["Maltuks", "Quinta Dimensão", "Máquinas Sencientes"],
        "summary": "Apresentação do primeiro contato com um Maltuk e suas canções em vibrações inexplicáveis traduzidas pelas máquinas sencientes zeladoras do Arquivo.",
        "coverImage": "images/maltuk1.webp",
        "file": "texts/01_os_arquivistas.md",
        "readingTime": 2,
        "createdAt": "2025-01-15",
        "relatedIds": ["02-metamorphis"]
      },
      {
        "id": "02-metamorphis",
        "title": "A Saga Metamorphis",
        "slug": "a-saga-metamorphis",
        "type": "text",
        "status": "published",
        "isDraft": true,
        "category": "Crônicas & Sagas",
        "saga": "Conselho Solar da Nova Era",
        "tags": ["Conselho Solar", "Maltuks", "Thyrexianos", "Prelúdio do Caos"],
        "summary": "Prelúdio do Caos: registros sobre a formação, ascensão e declínio do Conselho Solar da Nova Era e as tensões entre Maltuks e Thyrexianos mecanos.",
        "coverImage": "images/conselho_solar_01.webp",
        "file": "texts/02_metamorphis.md",
        "readingTime": 2,
        "createdAt": "2025-02-10",
        "relatedIds": ["01-os-arquivistas"]
      },
      {
        "id": "video-ilya-breshov",
        "title": "Ilya Breshov - dlya nashego zdorov'ya",
        "slug": "ilya-breshov-dlya-nashego-zdorovya",
        "type": "video",
        "status": "published",
        "category": "Registros Visuais",
        "saga": "Transmissões Terrestres",
        "tags": ["Registro Audiovisual", "Ilya Breshov", "Histórico"],
        "summary": "Registro audiovisual histórico resgatado dos arquivos terrestres antigos.",
        "url": "https://youtu.be/VeegmvsqbcQ",
        "createdAt": "2024-12-05",
        "relatedIds": []
      },
      {
        "id": "video-common-side-effects-johnny-remember-me",
        "title": "Common Side Effects - S01E04 - Johnny Remember Me",
        "slug": "common-side-effects-s01e04-johnny-remember-me",
        "type": "video",
        "status": "published",
        "category": "Registros Visuais",
        "saga": "Transmissões Musicais",
        "tags": ["Common Side Effects", "Trilha Sonora", "Registro Audiovisual"],
        "summary": "Trecho musical de Common Side Effects (S01E04 — Johnny Remember Me) arquivado nas transmissões visuais.",
        "url": "https://youtu.be/znbHZavXucI",
        "createdAt": "2026-12-21",
        "relatedIds": []
      },
      {
        "id": "video-midnight-gospel-ep5-musica-dublada",
        "title": "The Midnight Gospel - Episódio 5 - Música Dublada",
        "slug": "the-midnight-gospel-episodio-5-musica-dublada",
        "type": "video",
        "status": "published",
        "category": "Registros Visuais",
        "saga": "Transmissões Musicais",
        "tags": ["The Midnight Gospel", "Música Dublada", "Animação"],
        "summary": "Trecho musical dublado do Episódio 5 de The Midnight Gospel.",
        "url": "https://youtu.be/TnrLkOcAA1I",
        "createdAt": "2026-12-21",
        "relatedIds": []
      },
      {
        "id": "video-midnight-gospel-ep2-musica-dublada",
        "title": "The Midnight Gospel - Episódio 2 - Música Dublada",
        "slug": "the-midnight-gospel-episodio-2-musica-dublada",
        "type": "video",
        "status": "published",
        "category": "Registros Visuais",
        "saga": "Transmissões Musicais",
        "tags": ["The Midnight Gospel", "Música Dublada", "Animação"],
        "summary": "Trecho musical dublado do Episódio 2 de The Midnight Gospel.",
        "url": "https://youtu.be/x9IvI0Y31RA",
        "createdAt": "2026-12-21",
        "relatedIds": []
      },
      {
        "id": "game-couple-tennis-1999",
        "title": "CoupleTennis 1999",
        "slug": "couple-tennis-1999",
        "type": "game",
        "status": "published",
        "category": "Arcade & Web Games",
        "saga": "Millenium Tournament",
        "tags": ["Arcade", "Tênis", "Web Game", "1999"],
        "summary": "Millenium Tournament Arcade Tennis — jogo arcade de tênis para navegador. Acesse para jogar, ver capturas e acompanhar notas do desenvolvimento.",
        "coverImage": "images/couple_tennis_1999.svg",
        "file": "texts/game_couple_tennis.md",
        "url": "https://coupletennis.pcesar333.workers.dev/",
        "embedGame": true,
        "heavyGame": false,
        "embedLayout": "portrait",
        "embedWidth": "",
        "embedHeight": "",
        "ctaLabel": "JOGAR AGORA",
        "gameSpecs": {
          "platform": "Web / Navegador",
          "status": "Jogável",
          "version": "1999 Arcade",
          "controls": "Teclado / Toque"
        },
        "readingTime": 1,
        "createdAt": "2026-12-21",
        "relatedIds": []
      },
      {
        "id": "game-awww2",
        "title": "AWWW2",
        "slug": "awww2",
        "type": "game",
        "status": "published",
        "isDraft": true,
        "category": "Estratégia & Tática",
        "saga": "Teatro de Operações HD-2D",
        "tags": ["Tático", "WW2", "FEB", "HD-2D", "Three.js"],
        "summary": "Estratégia tática em turnos HD-2D inspirada em Advance Wars e Fire Emblem, estrelando a FEB em Monte Castello (1944–1945).",
        "coverImage": "images/awww2_monte_castello.webp",
        "file": "texts/game_awww2.md",
        "url": "",
        "embedGame": false,
        "heavyGame": false,
        "embedLayout": "landscape",
        "embedWidth": "",
        "embedHeight": "",
        "ctaLabel": "EM DESENVOLVIMENTO",
        "gameSpecs": {
          "platform": "Web / Three.js HD-2D",
          "status": "Em desenvolvimento",
          "version": "Vertical Slice C1",
          "controls": "Mouse / Teclado"
        },
        "readingTime": 2,
        "createdAt": "2026-12-23",
        "relatedIds": []
      },
      {
        "id": "game-daati-travessia-abismo",
        "title": "Daati e a Travessia do Abismo",
        "slug": "daati-e-a-travessia-do-abismo",
        "type": "game",
        "status": "published",
        "isDraft": true,
        "category": "Roguelite & Cardgame",
        "saga": "Projeto Daati",
        "tags": ["Tarot", "Deckbuilder", "Roguelite", "Místico", "Concept Art"],
        "summary": "Cardgame roguelite místico com todos os arcanos do Tarot: deck rotativo de 3 Arcanos Maiores e 12 Menores com passivas, ativas e combos de Ultimate.",
        "coverImage": "images/daati_travessia_abismo.svg",
        "file": "texts/game_daati.md",
        "url": "",
        "embedGame": false,
        "heavyGame": false,
        "embedLayout": "landscape",
        "embedWidth": "",
        "embedHeight": "",
        "ctaLabel": "EM CONCEITO",
        "gameSpecs": {
          "platform": "A definir",
          "status": "Conceito / Pré-produção",
          "version": "Projeto Daati",
          "controls": "Cartas / Turnos"
        },
        "readingTime": 2,
        "createdAt": "2026-12-23",
        "relatedIds": []
      },
      {
        "id": "game-defenda-a-fazenda",
        "title": "Defenda a Fazenda",
        "slug": "defenda-a-fazenda",
        "type": "game",
        "status": "published",
        "isDraft": true,
        "category": "Base Defense & Co-op",
        "saga": "Mechas Agrícolas",
        "tags": ["Co-op", "Base Defense", "Mechas", "Godot", "Blender", "Concept Art"],
        "summary": "Defesa de base isométrica co-op (1–5 jogadores) com mechas modulares, estética cel-shading industrial-agrícola e ondas de hordas insetídeas.",
        "coverImage": "images/defenda_fazenda_key_art.webp",
        "file": "texts/game_defenda_a_fazenda.md",
        "url": "",
        "embedGame": false,
        "heavyGame": false,
        "embedLayout": "landscape",
        "embedWidth": "",
        "embedHeight": "",
        "ctaLabel": "EM DESENVOLVIMENTO",
        "gameSpecs": {
          "platform": "PC / Console / Mobile (Godot 4.8)",
          "status": "Vertical Slice em dev",
          "version": "VS 1.0",
          "controls": "Teclado / Mouse / Controle"
        },
        "readingTime": 3,
        "createdAt": "2026-12-27",
        "relatedIds": []
      },
      {
        "id": "game-harmonies-web",
        "title": "HarmoniesWeb",
        "slug": "harmonies-web",
        "type": "game",
        "status": "published",
        "category": "Boardgame & Puzzle",
        "saga": "Adaptações Web",
        "tags": ["Boardgame", "Solo", "Hexágonos", "ES Modules", "Zero-Build"],
        "summary": "Adaptação web 100% client-side do modo solo de Harmonies, com drag-and-drop, seeds reproduzíveis, pontuação ao vivo, glossário integrado e 42 cartas de animais.",
        "coverImage": "images/harmonies_web_gameplay.webp",
        "file": "texts/game_harmonies_web.md",
        "url": "",
        "embedGame": false,
        "heavyGame": false,
        "embedLayout": "wide",
        "embedWidth": "",
        "embedHeight": "",
        "ctaLabel": "EM BREVE NO GITHUB",
        "gameSpecs": {
          "platform": "Web / Navegador (ES Modules)",
          "status": "Em preparo para GitHub",
          "version": "v1.0 Solo",
          "controls": "Mouse / Drag-and-drop"
        },
        "readingTime": 2,
        "createdAt": "2026-12-27",
        "relatedIds": []
      }
    ],
    "notes": [],
    "profile": {
      "name": "Insomnia",
      "role": "Criador — Esquizofrenia Estelar",
      "bio": "Arquivos narrativos, experimentos audiovisuais e jogos autorais.",
      "links": [
        { "label": "YouTube", "url": "https://www.youtube.com/watch?v=znbHZavXucI" },
        { "label": "GitHub", "url": "https://github.com/insomnia33" },
        { "label": "CoupleTennis 1999", "url": "https://coupletennis.pcesar333.workers.dev/" }
      ]
    }
  };

  var DEFAULT_THEME = {
    "activePreset": "matrioshka-amber",
    "colors": {
      "bgPrimary": "#050609",
      "bgSecondary": "#0b0e16",
      "bgSurface": "rgba(12, 17, 26, 0.82)",
      "textPrimary": "#e6edf5",
      "textSecondary": "#8b9bb4",
      "accentPrimary": "#e6a817",
      "accentSecondary": "#00f0ff",
      "matrixGlow": "#00ff9d",
      "border": "rgba(230, 168, 23, 0.28)"
    },
    "typography": {
      "fontDisplay": "'Orbitron', sans-serif",
      "fontBody": "'Space Grotesk', sans-serif",
      "fontReading": "'Merriweather', Georgia, serif",
      "fontMono": "'JetBrains Mono', monospace",
      "baseSizePx": 18,
      "lineHeight": 1.75
    },
    "cosmos": {
      "starCount": 150,
      "matrixStreamCount": 32,
      "speed": 0.45,
      "nebulaOpacity": 0.35,
      "matrixOpacity": 0.18,
      "pauseOnReading": true
    },
    "presets": {
      "matrioshka-amber": {
        "name": "Matrioshka Amber",
        "description": "Ouro quente e âmbar estelar inspirado no núcleo de energia do Cérebro de Matriosca.",
        "colors": {
          "bgPrimary": "#050609",
          "bgSecondary": "#0b0e16",
          "bgSurface": "rgba(12, 17, 26, 0.82)",
          "textPrimary": "#e6edf5",
          "textSecondary": "#8b9bb4",
          "accentPrimary": "#e6a817",
          "accentSecondary": "#00f0ff",
          "matrixGlow": "#00ff9d",
          "border": "rgba(230, 168, 23, 0.28)"
        },
        "cosmos": {
          "starCount": 150,
          "matrixStreamCount": 32,
          "speed": 0.45,
          "nebulaOpacity": 0.35,
          "matrixOpacity": 0.18
        }
      },
      "matrix-emerald": {
        "name": "Matrix Emerald",
        "description": "Terminal bio-cyber e fluxo denso de dados quânticos dos Zeladores.",
        "colors": {
          "bgPrimary": "#030806",
          "bgSecondary": "#06130c",
          "bgSurface": "rgba(6, 19, 12, 0.85)",
          "textPrimary": "#e0f8ed",
          "textSecondary": "#72a98f",
          "accentPrimary": "#00ff88",
          "accentSecondary": "#38ef7d",
          "matrixGlow": "#00ff66",
          "border": "rgba(0, 255, 136, 0.28)"
        },
        "cosmos": {
          "starCount": 120,
          "matrixStreamCount": 48,
          "speed": 0.55,
          "nebulaOpacity": 0.25,
          "matrixOpacity": 0.28
        }
      },
      "cyber-nebula-cyan": {
        "name": "Cyber Nebula Cyan",
        "description": "Resfriamento criogênico e radiação Cerenkov dos condutores quânticos.",
        "colors": {
          "bgPrimary": "#040914",
          "bgSecondary": "#081326",
          "bgSurface": "rgba(8, 19, 38, 0.82)",
          "textPrimary": "#e0f2fe",
          "textSecondary": "#7dd3fc",
          "accentPrimary": "#00f0ff",
          "accentSecondary": "#7000ff",
          "matrixGlow": "#38bdf8",
          "border": "rgba(0, 240, 255, 0.28)"
        },
        "cosmos": {
          "starCount": 180,
          "matrixStreamCount": 28,
          "speed": 0.4,
          "nebulaOpacity": 0.4,
          "matrixOpacity": 0.16
        }
      },
      "crimson-singularity": {
        "name": "Crimson Singularity",
        "description": "Horizonte de eventos de buraco negro e dobra dimensional dos Thyrexianos.",
        "colors": {
          "bgPrimary": "#0c0406",
          "bgSecondary": "#18080c",
          "bgSurface": "rgba(24, 8, 12, 0.85)",
          "textPrimary": "#ffe4e6",
          "textSecondary": "#fb7185",
          "accentPrimary": "#ff2a5f",
          "accentSecondary": "#f59e0b",
          "matrixGlow": "#ff0055",
          "border": "rgba(255, 42, 95, 0.3)"
        },
        "cosmos": {
          "starCount": 140,
          "matrixStreamCount": 26,
          "speed": 0.5,
          "nebulaOpacity": 0.45,
          "matrixOpacity": 0.2
        }
      }
    }
  };

  var DEFAULT_TEXT_FILES = {
    "texts/intro.md": "# Bem-vindo aos Arquivos do Multiverso\n\nDiante de você, o futuro da humanidade desdobra-se — um cosmos onde o familiar dissolve-se no extraordinário. Imagine a luz de um sol artificial filtrando-se pelas frestas de uma megaestrutura, tão colossal que, à distância, confunde-se com uma constelação feita pela mão humana.\n\nNo coração desse universo pulsante, ergue-se o Computador no Fim do Universo, um Cérebro de Matriosca, obra-prima da engenhosidade da vida, uma catedral de neurônios sintéticos que abriga trilhões de mentes vivendo incontáveis cenários.",
    "texts/01_os_arquivistas.md": "# Os Arquivistas\n\n* Apresentação do primeiro contato com um Maltuk (O Arquivista)\n* Contar a história dos Maltuks e seu propósito\n* Os Maltuks cantam canções em vibrações inexplicáveis, somente presenciando tal proeza para compreender esse fenômeno. Aqui é uma tradução descritiva auxiliada pelas máquinas sencientes, o sistema que permite a interação entre nós seres vivos dessa dimensão, e os arautos do fim do mundo.\n\nMaltuk Arquivista\n<img src=\"images/maltuk1.webp\" alt=\"Maltuk e seu manto\" width=\"333\"/>\n\nMaltuk Priestess\n<img src=\"images/maltuk2.webp\" alt=\"Maltuk Priestess\" width=\"333\"/>",
    "texts/02_metamorphis.md": "# A Saga Metamorphis\n\n## Prelúdio do Caos\n\n* Transcrever aqui as notas do papel sobre a história da formação, ascensão e declínio do Conselho Solar da Nova Era.\n\nEsboço inicial do banner:\n* Os Maltuks ao centro deveriam ser mais insetídeos\n* Os Thyrexianos mecanos da esquerda ao meio são mais reptilianos tecnológicos\n\n<img src=\"images/conselho_solar_01.webp\" alt=\"Conselho Solar\" width=\"333\"/>",
    "texts/game_couple_tennis.md": "# CoupleTennis 1999 — Millenium Tournament Arcade Tennis\n\n## Sobre o Jogo\n\n*Espaço reservado para apresentar a proposta, a inspiração retrô e os controles de CoupleTennis 1999.*\n\n## Capturas de Tela\n\n*Adicione prints e imagens do jogo aqui pelo Studio utilizando o botão **+ Imagem**.*\n\n## Jogar Agora\n\n[game:https://coupletennis.pcesar333.workers.dev/ | layout=portrait | title=CoupleTennis 1999 — Millenium Tournament | cta=JOGAR AGORA]\n\n## Bastidores & Notas de Desenvolvimento\n\n*Registre aqui ideias, mecânicas, atualizações do torneio ou curiosidades sobre a produção. Você também pode inserir outros trechos ou demos jogáveis em qualquer ponto do texto usando o botão **+ Jogo** no Studio.*"
  };

  // =========================================================================
  // ESTADO GLOBAL DO STUDIO
  // =========================================================================

  var state = {
    dirHandle: null,
    savedDirHandle: null,
    catalog: JSON.parse(JSON.stringify(DEFAULT_CATALOG)),
    theme: JSON.parse(JSON.stringify(DEFAULT_THEME)),
    markdownFiles: Object.assign({}, DEFAULT_TEXT_FILES),
    images: [
      { name: "maltuk1.webp", path: "images/maltuk1.webp", url: "images/maltuk1.webp" },
      { name: "maltuk2.webp", path: "images/maltuk2.webp", url: "images/maltuk2.webp" },
      { name: "conselho_solar_01.webp", path: "images/conselho_solar_01.webp", url: "images/conselho_solar_01.webp" },
      { name: "awww2_monte_castello.webp", path: "images/awww2_monte_castello.webp", url: "images/awww2_monte_castello.webp" },
      { name: "couple_tennis_1999.svg", path: "images/couple_tennis_1999.svg", url: "images/couple_tennis_1999.svg" },
      { name: "daati_travessia_abismo.svg", path: "images/daati_travessia_abismo.svg", url: "images/daati_travessia_abismo.svg" },
      { name: "defenda_fazenda_key_art.webp", path: "images/defenda_fazenda_key_art.webp", url: "images/defenda_fazenda_key_art.webp" },
      { name: "defenda_fazenda_dia.webp", path: "images/defenda_fazenda_dia.webp", url: "images/defenda_fazenda_dia.webp" },
      { name: "defenda_fazenda_noite.webp", path: "images/defenda_fazenda_noite.webp", url: "images/defenda_fazenda_noite.webp" },
      { name: "defenda_fazenda_mapa.webp", path: "images/defenda_fazenda_mapa.webp", url: "images/defenda_fazenda_mapa.webp" },
      { name: "defenda_fazenda_mechas.webp", path: "images/defenda_fazenda_mechas.webp", url: "images/defenda_fazenda_mechas.webp" },
      { name: "defenda_fazenda_insetideos.webp", path: "images/defenda_fazenda_insetideos.webp", url: "images/defenda_fazenda_insetideos.webp" },
      { name: "defenda_fazenda_render_strider.webp", path: "images/defenda_fazenda_render_strider.webp", url: "images/defenda_fazenda_render_strider.webp" },
      { name: "defenda_fazenda_render_arquetipos.webp", path: "images/defenda_fazenda_render_arquetipos.webp", url: "images/defenda_fazenda_render_arquetipos.webp" },
      { name: "harmonies_web_gameplay.webp", path: "images/harmonies_web_gameplay.webp", url: "images/harmonies_web_gameplay.webp" },
      { name: "harmonies_web_card_zoom.webp", path: "images/harmonies_web_card_zoom.webp", url: "images/harmonies_web_card_zoom.webp" },
      { name: "harmonies_web_glossary_tokens.webp", path: "images/harmonies_web_glossary_tokens.webp", url: "images/harmonies_web_glossary_tokens.webp" },
      { name: "harmonies_web_glossary_animals.webp", path: "images/harmonies_web_glossary_animals.webp", url: "images/harmonies_web_glossary_animals.webp" }
    ],
    activeItemId: "01-os-arquivistas",
    activeFilter: "all",
    searchQuery: "",
    previewMode: "reader", // "reader" ou "card"
    isSaving: false,
    hasUnsavedChanges: false,

    // Web Speech State
    speechRecognition: null,
    isRecordingVoiceTab: false,
    isRecordingEditorCursor: false,
    audioContext: null,
    analyserNode: null,
    mediaStream: null,
    voiceAnimId: null,

    // Showdown converter
    converter: null
  };

  // =========================================================================
  // INICIALIZAÇÃO
  // =========================================================================

  document.addEventListener('DOMContentLoaded', function() {
    initShowdown();
    initThemeFromConfig();
    bindEvents();
    loadLocalBackupOrFetch();
    tryRestoreSavedDirectoryHandle();
  });

  function initShowdown() {
    if (typeof showdown !== 'undefined') {
      state.converter = new showdown.Converter({
        tables: true,
        strikethrough: true,
        simplifiedAutoLink: true,
        openLinksInNewWindow: true,
        tasklists: true
      });
    } else {
      state.converter = {
        makeHtml: function(text) {
          if (!text) return '';
          return text
            .replace(/^# (.*$)/gim, '<h1>$1</h1>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n\n/g, '<p></p>');
        }
      };
    }
  }

  // =========================================================================
  // CARGA DE DADOS & PERSISTÊNCIA
  // =========================================================================

  function loadLocalBackupOrFetch() {
    // 1. Tentar ler do localStorage
    try {
      var cached = localStorage.getItem('ee_studio_backup');
      if (cached) {
        var parsed = JSON.parse(cached);
        if (parsed.catalog && Array.isArray(parsed.catalog.items)) {
          state.catalog = parsed.catalog;
        }
        if (parsed.theme) {
          state.theme = parsed.theme;
        }
        if (parsed.markdownFiles) {
          state.markdownFiles = Object.assign({}, DEFAULT_TEXT_FILES, parsed.markdownFiles);
        }
      }
    } catch (e) {
      console.warn('Erro ao ler cache local:', e);
    }

    // 2. Tentar ler arquivos locais se estiver sob HTTP
    if (window.location.protocol.startsWith('http')) {
      Promise.all([
        fetch('catalog.json').then(function(r) { return r.ok ? r.json() : null; }).catch(function() { return null; }),
        fetch('theme.json').then(function(r) { return r.ok ? r.json() : null; }).catch(function() { return null; }),
        fetch('texts/intro.md').then(function(r) { return r.ok ? r.text() : null; }).catch(function() { return null; }),
        fetch('texts/01_os_arquivistas.md').then(function(r) { return r.ok ? r.text() : null; }).catch(function() { return null; }),
        fetch('texts/02_metamorphis.md').then(function(r) { return r.ok ? r.text() : null; }).catch(function() { return null; }),
        fetch('texts/game_couple_tennis.md').then(function(r) { return r.ok ? r.text() : null; }).catch(function() { return null; }),
        fetch('texts/game_awww2.md').then(function(r) { return r.ok ? r.text() : null; }).catch(function() { return null; }),
        fetch('texts/game_daati.md').then(function(r) { return r.ok ? r.text() : null; }).catch(function() { return null; })
      ]).then(function(results) {
        var cat = results[0];
        var thm = results[1];
        var txtIntro = results[2];
        var txt1 = results[3];
        var txt2 = results[4];
        var txtGame = results[5];
        var txtAwww2 = results[6];
        var txtDaati = results[7];

        if (cat && cat.items) state.catalog = cat;
        if (thm && thm.colors) state.theme = thm;
        if (txtIntro) state.markdownFiles['texts/intro.md'] = txtIntro;
        if (txt1) state.markdownFiles['texts/01_os_arquivistas.md'] = txt1;
        if (txt2) state.markdownFiles['texts/02_metamorphis.md'] = txt2;
        if (txtGame) state.markdownFiles['texts/game_couple_tennis.md'] = txtGame;
        if (txtAwww2) state.markdownFiles['texts/game_awww2.md'] = txtAwww2;
        if (txtDaati) state.markdownFiles['texts/game_daati.md'] = txtDaati;

        applyTheme(state.theme);
        renderAll();
      }).catch(function() {
        applyTheme(state.theme);
        renderAll();
      });
    } else {
      applyTheme(state.theme);
      renderAll();
    }
  }

  // =========================================================================
  // FILE SYSTEM ACCESS API + PERSISTÊNCIA DO HANDLE VIA INDEXEDDB
  // =========================================================================

  var HANDLE_DB_NAME = 'ee_studio_handles';
  var HANDLE_STORE_NAME = 'handles';
  var HANDLE_KEY = 'projectDir';

  function openHandleDB() {
    return new Promise(function(resolve, reject) {
      if (!('indexedDB' in window)) {
        reject(new Error('IndexedDB indisponível'));
        return;
      }
      var req = indexedDB.open(HANDLE_DB_NAME, 1);
      req.onupgradeneeded = function(e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains(HANDLE_STORE_NAME)) {
          db.createObjectStore(HANDLE_STORE_NAME);
        }
      };
      req.onsuccess = function(e) { resolve(e.target.result); };
      req.onerror = function() { reject(req.error); };
    });
  }

  async function saveDirHandleToDB(handle) {
    try {
      var db = await openHandleDB();
      await new Promise(function(resolve, reject) {
        var tx = db.transaction(HANDLE_STORE_NAME, 'readwrite');
        tx.objectStore(HANDLE_STORE_NAME).put(handle, HANDLE_KEY);
        tx.oncomplete = resolve;
        tx.onerror = function() { reject(tx.error); };
      });
      db.close();
    } catch (e) {
      console.warn('Não foi possível salvar o handle da pasta no IndexedDB:', e);
    }
  }

  async function loadDirHandleFromDB() {
    try {
      var db = await openHandleDB();
      var handle = await new Promise(function(resolve, reject) {
        var tx = db.transaction(HANDLE_STORE_NAME, 'readonly');
        var req = tx.objectStore(HANDLE_STORE_NAME).get(HANDLE_KEY);
        req.onsuccess = function() { resolve(req.result || null); };
        req.onerror = function() { reject(req.error); };
      });
      db.close();
      return handle;
    } catch (e) {
      return null;
    }
  }

  async function hydrateFromDirectoryHandle(dirHandle, skipOverwriteIfDirty) {
    state.dirHandle = dirHandle;
    state.savedDirHandle = dirHandle;

    var shouldReadData = !(skipOverwriteIfDirty && state.hasUnsavedChanges);
    if (shouldReadData) {
      // 1. Ler catalog.json se existir
      try {
        var catFileHandle = await dirHandle.getFileHandle('catalog.json');
        var catFile = await catFileHandle.getFile();
        var catText = await catFile.text();
        state.catalog = JSON.parse(catText);
      } catch (e) {
        console.log('catalog.json novo ou mantido');
      }

      // 2. Ler theme.json se existir
      try {
        var thmFileHandle = await dirHandle.getFileHandle('theme.json');
        var thmFile = await thmFileHandle.getFile();
        var thmText = await thmFile.text();
        state.theme = JSON.parse(thmText);
      } catch (e) {
        console.log('theme.json novo ou mantido');
      }

      // 3. Ler arquivos .md na pasta texts/
      try {
        var textsDir = await dirHandle.getDirectoryHandle('texts');
        for await (var entry of textsDir.values()) {
          if (entry.kind === 'file' && entry.name.endsWith('.md')) {
            var f = await entry.getFile();
            var text = await f.text();
            state.markdownFiles['texts/' + entry.name] = text;
          }
        }
      } catch (e) {
        console.log('texts/ lido');
      }
    }

    // 4. Listar imagens em images/
    try {
      var imagesDir = await dirHandle.getDirectoryHandle('images');
      var foundImages = [];
      for await (var imgEntry of imagesDir.values()) {
        if (imgEntry.kind === 'file' && /\.(png|jpe?g|webp|gif|svg)$/i.test(imgEntry.name)) {
          var imgFile = await imgEntry.getFile();
          var objUrl = URL.createObjectURL(imgFile);
          foundImages.push({
            name: imgEntry.name,
            path: 'images/' + imgEntry.name,
            url: objUrl
          });
        }
      }
      if (foundImages.length > 0) {
        state.images = foundImages;
      }
    } catch (e) {
      console.log('images/ lido');
    }

    updateConnectionStatus(true, dirHandle.name);
    applyTheme(state.theme);
    renderAll();
  }

  async function tryRestoreSavedDirectoryHandle() {
    if (!('showDirectoryPicker' in window)) return;
    var saved = await loadDirHandleFromDB();
    if (!saved) return;

    state.savedDirHandle = saved;
    try {
      var perm = await saved.queryPermission({ mode: 'readwrite' });
      if (perm === 'granted') {
        await hydrateFromDirectoryHandle(saved, true);
        showToast('Pasta reconectada automaticamente: ' + saved.name.toUpperCase(), 'success');
      } else {
        updateConnectionStatus(false, saved.name);
      }
    } catch (e) {
      console.warn('Falha ao checar permissão da pasta salva:', e);
    }
  }

  async function connectProjectDirectory(evt) {
    if (!('showDirectoryPicker' in window)) {
      showToast('Navegador sem suporte à File System Access API. Cache local ativo!', 'warning');
      return;
    }

    var forceNewPicker = (evt && evt.shiftKey) || !!state.dirHandle;
    try {
      var dirHandle = null;
      var opts = { mode: 'readwrite' };

      // Se já temos a pasta salva no IndexedDB (e não pediu troca com Shift+Clique), apenas pede permissão sem abrir o explorador!
      if (!forceNewPicker && state.savedDirHandle) {
        var reqPerm = await state.savedDirHandle.requestPermission(opts);
        if (reqPerm === 'granted') {
          dirHandle = state.savedDirHandle;
        } else {
          showToast('Permissão negada para a pasta salva.', 'error');
          return;
        }
      } else {
        dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
        if ((await dirHandle.queryPermission(opts)) !== 'granted') {
          if ((await dirHandle.requestPermission(opts)) !== 'granted') {
            showToast('Permissão de gravação negada para a pasta.', 'error');
            return;
          }
        }
      }

      await saveDirHandleToDB(dirHandle);
      await hydrateFromDirectoryHandle(dirHandle, !forceNewPicker && state.hasUnsavedChanges);
      showToast('Pasta conectada: ' + dirHandle.name.toUpperCase(), 'success');

    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Erro ao conectar pasta:', err);
        showToast('Erro ao acessar a pasta: ' + err.message, 'error');
      }
    }
  }

  function updateConnectionStatus(isConnected, folderName) {
    var indicator = document.getElementById('connection-indicator');
    var label = document.getElementById('connection-status-text');
    var btnLabel = document.getElementById('btn-connect-dir-label');
    var btn = document.getElementById('btn-connect-dir');

    if (isConnected) {
      indicator.className = 'status-dot mode-fs';
      label.textContent = 'Pasta Conectada: ' + (folderName || 'esquizofreniaestelar');
      if (btnLabel) btnLabel.textContent = 'Trocar Pasta';
      if (btn) btn.title = 'Pasta conectada (' + (folderName || 'esquizofreniaestelar') + '). Clique para escolher outra pasta.';
    } else if (state.savedDirHandle) {
      var savedName = folderName || state.savedDirHandle.name || 'esquizofreniaestelar';
      indicator.className = 'status-dot mode-local';
      label.textContent = 'Pasta Salva: ' + savedName + ' (clique p/ liberar)';
      if (btnLabel) btnLabel.textContent = 'Reconectar Pasta';
      if (btn) btn.title = 'Reautorizar acesso direto à pasta ' + savedName + ' sem precisar navegar (Shift+Clique para escolher outra pasta).';
    } else {
      indicator.className = 'status-dot mode-local';
      label.textContent = 'Cache Local';
      if (btnLabel) btnLabel.textContent = 'Conectar Pasta';
      if (btn) btn.title = 'Conectar pasta esquizofreniaestelar no disco (Shift+Clique para trocar de pasta)';
    }
  }

  // =========================================================================
  // SALVAR NO PROJETO (AÇÃO PRINCIPAL)
  // =========================================================================

  async function saveAllToProject() {
    saveActiveItemFromUI();
    state.catalog.updatedAt = new Date().toISOString();

    // 1. Salvar no localStorage
    try {
      localStorage.setItem('ee_studio_backup', JSON.stringify({
        catalog: state.catalog,
        theme: state.theme,
        markdownFiles: state.markdownFiles,
        timestamp: state.catalog.updatedAt
      }));
    } catch (e) {
      console.warn('Erro ao salvar no localStorage:', e);
    }

    // 1.5. Se ainda não estiver conectada nesta aba mas houver pasta salva no IndexedDB, pedir permissão direto (sem abrir o explorador)
    if (!state.dirHandle && state.savedDirHandle && 'showDirectoryPicker' in window) {
      try {
        var reqPerm = await state.savedDirHandle.requestPermission({ mode: 'readwrite' });
        if (reqPerm === 'granted') {
          state.dirHandle = state.savedDirHandle;
          updateConnectionStatus(true, state.dirHandle.name);
        }
      } catch (permErr) {
        console.warn('Não foi possível reautorizar a pasta salva:', permErr);
      }
    }

    // 2. Se houver pasta conectada via File System Access API, gravar no disco
    if (state.dirHandle) {
      try {
        state.isSaving = true;

        // A. Gravar catalog.json
        var catHandle = await state.dirHandle.getFileHandle('catalog.json', { create: true });
        var catWritable = await catHandle.createWritable();
        await catWritable.write(JSON.stringify(state.catalog, null, 2));
        await catWritable.close();

        // B. Gravar theme.json
        var thmHandle = await state.dirHandle.getFileHandle('theme.json', { create: true });
        var thmWritable = await thmHandle.createWritable();
        await thmWritable.write(JSON.stringify(state.theme, null, 2));
        await thmWritable.close();

        // C. Gravar arquivos .md na pasta texts/
        var textsDir = await state.dirHandle.getDirectoryHandle('texts', { create: true });
        for (var filePath in state.markdownFiles) {
          if (Object.prototype.hasOwnProperty.call(state.markdownFiles, filePath)) {
            var fileName = filePath.replace(/^texts\//, '');
            var content = state.markdownFiles[filePath];
            var fHandle = await textsDir.getFileHandle(fileName, { create: true });
            var fWritable = await fHandle.createWritable();
            await fWritable.write(content);
            await fWritable.close();
          }
        }

        // D. Gravar imagens novas na pasta images/
        var imagesDir = await state.dirHandle.getDirectoryHandle('images', { create: true });
        for (var i = 0; i < state.images.length; i++) {
          var img = state.images[i];
          if (img.isNew && img.blob) {
            var imgHandle = await imagesDir.getFileHandle(img.name, { create: true });
            var imgWritable = await imgHandle.createWritable();
            await imgWritable.write(img.blob);
            await imgWritable.close();
            img.isNew = false;
          }
        }

        // E. REGENERAR texts.json (Compatibilidade com index.html)
        var publishedTexts = ["intro.md"];
        state.catalog.items.forEach(function(item) {
          if (item.type === 'text' && item.status === 'published' && item.file) {
            var rawName = item.file.replace(/^texts\//, '');
            if (publishedTexts.indexOf(rawName) === -1) {
              publishedTexts.push(rawName);
            }
          }
        });

        var textsJsonHandle = await state.dirHandle.getFileHandle('texts.json', { create: true });
        var textsJsonWritable = await textsJsonHandle.createWritable();
        await textsJsonWritable.write(JSON.stringify(publishedTexts, null, 4));
        await textsJsonWritable.close();

        // F. REGENERAR media.json (Compatibilidade com index.html)
        var publishedMedia = [];
        state.catalog.items.forEach(function(item) {
          if ((item.type === 'video' || item.type === 'audio') && item.status === 'published') {
            publishedMedia.push({
              type: item.type,
              title: item.title,
              url: item.url
            });
          }
        });

        var mediaJsonHandle = await state.dirHandle.getFileHandle('media.json', { create: true });
        var mediaJsonWritable = await mediaJsonHandle.createWritable();
        await mediaJsonWritable.write(JSON.stringify(publishedMedia, null, 4));
        await mediaJsonWritable.close();

        state.isSaving = false;
        markDirty(false);
        updateSaveStatus('Salvo no disco');
        showToast('Projeto salvo no disco com sucesso', 'success');
        return;

      } catch (err) {
        state.isSaving = false;
        console.error('Erro ao gravar no disco:', err);
        showToast('Falha ao gravar no disco: ' + err.message, 'error');
        return;
      }
    }

    markDirty(false);
    updateSaveStatus('Salvo no cache local');
    showToast('Salvo no cache local. Conecte a pasta para gravar no disco.', 'info');
  }

  function markDirty(isDirty) {
    state.hasUnsavedChanges = !!isDirty;
    var saveBtn = document.getElementById('btn-save-project');
    if (saveBtn) saveBtn.classList.toggle('has-unsaved', state.hasUnsavedChanges);
    if (state.hasUnsavedChanges) updateSaveStatus('Alterações não salvas');
  }

  function updateSaveStatus(text) {
    var el = document.getElementById('stat-save-status');
    if (el) el.textContent = text;
  }

  // =========================================================================
  // GESTÃO DE RENDERIZAÇÃO
  // =========================================================================

  function renderAll() {
    renderSidebarRecordsList();
    renderActiveEditor();
    renderNotesGrid();
    renderThemeControls();
    updateCoverSelectors();
  }

  // =========================================================================
  // ABA 1: CONTEÚDO (BARRA LATERAL E LISTA UNIFICADA)
  // =========================================================================

  function renderSidebarRecordsList() {
    var listEl = document.getElementById('records-list');
    var counterEl = document.getElementById('records-counter');
    if (!listEl) return;

    var items = state.catalog.items.filter(function(item) {
      if (state.activeFilter === 'text' && item.type !== 'text') return false;
      if (state.activeFilter === 'audio' && item.type !== 'audio') return false;
      if (state.activeFilter === 'video' && item.type !== 'video') return false;
      if (state.activeFilter === 'game' && item.type !== 'game') return false;
      if (state.activeFilter === 'draft' && item.status !== 'draft') return false;

      if (state.searchQuery) {
        var q = state.searchQuery.toLowerCase();
        var matchTitle = (item.title || '').toLowerCase().indexOf(q) !== -1;
        var matchSummary = (item.summary || '').toLowerCase().indexOf(q) !== -1;
        var matchCategory = (item.category || '').toLowerCase().indexOf(q) !== -1;
        return matchTitle || matchSummary || matchCategory;
      }
      return true;
    });

    if (counterEl) {
      counterEl.textContent = items.length;
    }

    listEl.innerHTML = '';

    // Pinned editable Intro item (edits texts/intro.md without polluting catalog.items)
    if (state.activeFilter === 'all' || state.activeFilter === 'text') {
      var introEl = document.createElement('div');
      introEl.className = 'record-item record-item-intro' + (state.activeItemId === '__intro__' ? ' active' : '');
      introEl.dataset.id = '__intro__';
      introEl.innerHTML =
        '<div class="record-item-top">' +
          '<div class="record-item-badges">' +
            '<span class="badge badge-cyan">INTRO</span>' +
            '<span class="badge badge-emerald">FIXO</span>' +
          '</div>' +
        '</div>' +
        '<div class="record-item-title">Apresentação do Portal (intro.md)</div>';
      introEl.addEventListener('click', function() { selectItem('__intro__'); });
      listEl.appendChild(introEl);
    }

    if (items.length === 0) {
      var emptyEl = document.createElement('div');
      emptyEl.style.padding = '20px 10px';
      emptyEl.style.textAlign = 'center';
      emptyEl.style.color = 'var(--text-muted)';
      emptyEl.style.fontSize = '0.75rem';
      emptyEl.textContent = 'Nenhum registro encontrado.';
      listEl.appendChild(emptyEl);
      return;
    }

    items.forEach(function(item) {
      var isHidden = item.status === 'draft';
      var itemEl = document.createElement('div');
      itemEl.className = 'record-item' + (item.id === state.activeItemId ? ' active' : '') + (isHidden ? ' is-hidden-post' : '');
      itemEl.dataset.id = item.id;

      var typeBadgeClass = item.type === 'text' ? 'badge-cyan' : (item.type === 'audio' ? 'badge-amber' : (item.type === 'game' ? 'badge-gold' : 'badge-purple'));
      var typeLabel = item.type === 'text' ? 'LER' : (item.type === 'audio' ? 'OUVIR' : (item.type === 'game' ? 'JOGAR' : 'ASSISTIR'));

      var statusBadgeClass = isHidden ? 'badge-hidden-post' : 'badge-emerald';
      var statusLabel = isHidden ? 'OCULTO' : 'PUB';
      var draftFlagHtml = item.isDraft ? '<span class="badge badge-draft-flag" title="Exibe selo RASCUNHO no portal">DRAFT</span>' : '';

      var eyeSvg = isHidden
        ? '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'
        : '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
      var eyeTitle = isHidden ? 'Post oculto — clique para exibir no portal' : 'Ocultar post do portal';

      itemEl.innerHTML =
        '<div class="record-item-top">' +
          '<div class="record-item-badges">' +
            '<span class="badge ' + typeBadgeClass + '">' + typeLabel + '</span>' +
            '<span class="badge ' + statusBadgeClass + '">' + statusLabel + '</span>' +
            draftFlagHtml +
          '</div>' +
          '<div class="record-item-actions">' +
            '<button class="btn-item-visibility' + (isHidden ? ' is-hidden' : '') + '" data-toggle-vis="' + item.id + '" type="button" title="' + eyeTitle + '" aria-label="' + eyeTitle + '">' + eyeSvg + '</button>' +
            '<button class="btn-item-move" data-move-up="' + item.id + '" type="button" title="Mover para cima">&uarr;</button>' +
            '<button class="btn-item-move" data-move-down="' + item.id + '" type="button" title="Mover para baixo">&darr;</button>' +
            '<button class="btn-item-delete" data-delete-id="' + item.id + '" type="button" title="Excluir item">&times;</button>' +
          '</div>' +
        '</div>' +
        '<div class="record-item-title">' + escapeHtml(item.title || '(Sem título)') + '</div>';

      itemEl.addEventListener('click', function(e) {
        if (e.target.closest('.btn-item-visibility')) {
          e.stopPropagation();
          toggleItemVisibility(item.id);
          return;
        }
        if (e.target.closest('.btn-item-move')) {
          e.stopPropagation();
          var upBtn = e.target.closest('[data-move-up]');
          moveItemOrder(item.id, upBtn ? -1 : 1);
          return;
        }
        if (e.target.closest('.btn-item-delete')) {
          e.stopPropagation();
          deleteItem(item.id);
          return;
        }
        selectItem(item.id);
      });

      listEl.appendChild(itemEl);
    });
  }

  function toggleItemVisibility(itemId) {
    var item = state.catalog.items.find(function(i) { return i.id === itemId; });
    if (!item) return;

    var willHide = item.status !== 'draft';
    item.status = willHide ? 'draft' : 'published';

    if (state.activeItemId === itemId) {
      var metaStatusEl = document.getElementById('meta-status');
      var mediaStatusEl = document.getElementById('media-status');
      if (metaStatusEl) metaStatusEl.value = item.status;
      if (mediaStatusEl) mediaStatusEl.value = item.status;
    }

    markDirty(true);
    renderSidebarRecordsList();
    showToast(
      willHide
        ? 'Post "' + (item.title || 'Sem título') + '" ocultado — clique em Salvar para aplicar.'
        : 'Post "' + (item.title || 'Sem título') + '" visível novamente — clique em Salvar para aplicar.',
      willHide ? 'info' : 'success'
    );
  }

  function moveItemOrder(itemId, delta) {
    var idx = state.catalog.items.findIndex(function(i) { return i.id === itemId; });
    if (idx === -1) return;
    var target = idx + delta;
    if (target < 0 || target >= state.catalog.items.length) return;
    var temp = state.catalog.items[idx];
    state.catalog.items[idx] = state.catalog.items[target];
    state.catalog.items[target] = temp;
    markDirty(true);
    renderSidebarRecordsList();
  }

  function selectItem(itemId) {
    if (state.activeItemId === itemId) return;
    saveActiveItemFromUI();
    state.activeItemId = itemId;
    renderSidebarRecordsList();
    renderActiveEditor();
  }

  function deleteItem(itemId) {
    var item = state.catalog.items.find(function(i) { return i.id === itemId; });
    if (!item) return;

    if (confirm('Deseja excluir o registro "' + item.title + '" do catálogo?')) {
      state.catalog.items = state.catalog.items.filter(function(i) { return i.id !== itemId; });
      if (state.activeItemId === itemId) {
        state.activeItemId = state.catalog.items.length > 0 ? state.catalog.items[0].id : null;
      }
      renderSidebarRecordsList();
      renderActiveEditor();
      showToast('Registro excluído do catálogo', 'info');
    }
  }

  function createNewItem(type) {
    saveActiveItemFromUI();
    var timestamp = Date.now();
    var dateStr = new Date().toISOString().slice(0, 10);
    var newItem;

    if (type === 'text') {
      var slug = 'novo-texto-' + timestamp;
      var filePath = 'texts/' + slug + '.md';
      newItem = {
        id: 'text-' + timestamp,
        title: 'Novo Texto',
        slug: slug,
        type: 'text',
        status: 'draft',
        category: 'Crônicas & Sagas',
        saga: 'Cérebro de Matriosca',
        tags: [],
        summary: '',
        coverImage: '',
        file: filePath,
        readingTime: 1,
        createdAt: dateStr,
        relatedIds: []
      };
      state.markdownFiles[filePath] = '# Novo Texto\n\nEscreva sua narrativa aqui...';
    } else if (type === 'audio') {
      newItem = {
        id: 'audio-' + timestamp,
        title: 'Nova Transmissão Sonora',
        slug: 'nova-transmissao-' + timestamp,
        type: 'audio',
        status: 'draft',
        category: 'Transmissões Sonoras',
        saga: 'Ecos da Quinta Dimensão',
        tags: ['Podcast', 'Transmissão'],
        summary: '',
        url: '',
        createdAt: dateStr,
        relatedIds: []
      };
    } else if (type === 'video') {
      newItem = {
        id: 'video-' + timestamp,
        title: 'Novo Registro Visual',
        slug: 'novo-registro-' + timestamp,
        type: 'video',
        status: 'draft',
        category: 'Registros Visuais',
        saga: 'Arquivos do Multiverso',
        tags: ['Registro Visual'],
        summary: '',
        url: '',
        createdAt: dateStr,
        relatedIds: []
      };
    } else if (type === 'game') {
      var gameSlug = 'novo-jogo-' + timestamp;
      var gameFile = 'texts/' + gameSlug + '.md';
      newItem = {
        id: 'game-' + timestamp,
        title: 'Novo Jogo',
        slug: gameSlug,
        type: 'game',
        status: 'draft',
        category: 'Arcade & Web Games',
        saga: 'Jogos & Produções',
        tags: ['Web Game'],
        summary: '',
        coverImage: '',
        file: gameFile,
        url: '',
        embedGame: true,
        heavyGame: false,
        embedLayout: 'landscape',
        embedWidth: '',
        embedHeight: '',
        ctaLabel: 'JOGAR AGORA',
        readingTime: 1,
        createdAt: dateStr,
        relatedIds: []
      };
      state.markdownFiles[gameFile] = '# Novo Jogo\n\n## Sobre o Jogo\n\nDescreva seu jogo aqui...\n\n## Capturas de Tela\n\nAdicione prints utilizando o botão **+ Imagem**.';
    }

    state.catalog.items.unshift(newItem);
    state.activeItemId = newItem.id;
    renderSidebarRecordsList();
    renderActiveEditor();
    showToast('Novo ' + type.toUpperCase() + ' criado (Rascunho)', 'success');
  }

  // =========================================================================
  // ÁREA DE EDIÇÃO DINÂMICA (TEXTO VS MÍDIA)
  // =========================================================================

  function renderActiveEditor() {
    var textEditorView = document.getElementById('text-editor-view');
    var mediaEditorView = document.getElementById('media-editor-view');
    var emptyEditorView = document.getElementById('empty-editor-view');

    var introItem = state.activeItemId === '__intro__' ? {
      id: '__intro__',
      title: 'Apresentação do Portal',
      type: 'text',
      status: 'published',
      file: state.catalog.introFile || 'texts/intro.md',
      isIntro: true
    } : null;

    var item = introItem || state.catalog.items.find(function(i) { return i.id === state.activeItemId; });

    if (!item) {
      if (textEditorView) textEditorView.classList.add('hidden');
      if (mediaEditorView) mediaEditorView.classList.add('hidden');
      if (emptyEditorView) emptyEditorView.classList.remove('hidden');
      return;
    }

    if (emptyEditorView) emptyEditorView.classList.add('hidden');

    if (item.type === 'text' || item.type === 'game') {
      if (mediaEditorView) mediaEditorView.classList.add('hidden');
      if (textEditorView) textEditorView.classList.remove('hidden');
      loadTextItemToEditor(item);
    } else {
      if (textEditorView) textEditorView.classList.add('hidden');
      if (mediaEditorView) mediaEditorView.classList.remove('hidden');
      loadMediaItemToEditor(item);
    }
  }

  function loadTextItemToEditor(item) {
    var isIntro = !!item.isIntro;
    document.getElementById('meta-title').value = item.title || '';
    document.getElementById('meta-status').value = item.status || 'published';
    document.getElementById('meta-summary').value = item.summary || '';

    var extMetaRow = document.getElementById('extended-meta-row');
    if (extMetaRow) {
      extMetaRow.classList.toggle('hidden', isIntro);
      if (!isIntro) {
        var dl = document.getElementById('categories-datalist');
        if (dl && Array.isArray(state.catalog.categories)) {
          dl.innerHTML = state.catalog.categories.map(function(c) {
            return '<option value="' + escapeHtml(c) + '"></option>';
          }).join('');
        }
        var catIn = document.getElementById('meta-category');
        var sagaIn = document.getElementById('meta-saga');
        var tagsIn = document.getElementById('meta-tags');
        var relIn = document.getElementById('meta-related');
        if (catIn) catIn.value = item.category || '';
        if (sagaIn) sagaIn.value = item.saga || '';
        if (tagsIn) tagsIn.value = Array.isArray(item.tags) ? item.tags.join(', ') : '';
        if (relIn) relIn.value = Array.isArray(item.relatedIds) ? item.relatedIds.join(', ') : '';
      }
    }
    var draftCheckbox = document.getElementById('meta-is-draft');
    if (draftCheckbox) {
      draftCheckbox.checked = !isIntro && !!item.isDraft;
      draftCheckbox.disabled = isIntro;
    }

    var gameMetaRow = document.getElementById('game-meta-row');
    if (gameMetaRow) {
      var isGame = !isIntro && item.type === 'game';
      gameMetaRow.classList.toggle('hidden', !isGame);
      if (isGame) {
        var gUrl = document.getElementById('meta-game-url');
        var gCta = document.getElementById('meta-game-cta');
        var gEmbed = document.getElementById('meta-game-embed');
        var gHeavy = document.getElementById('meta-game-heavy');
        var gLayout = document.getElementById('meta-game-layout');
        var gWidth = document.getElementById('meta-game-width');
        var gHeight = document.getElementById('meta-game-height');
        var gCustomGroup = document.getElementById('game-custom-size-group');
        var specs = item.gameSpecs || {};
        var gPlat = document.getElementById('meta-game-platform');
        var gStat = document.getElementById('meta-game-status-spec');
        var gVer = document.getElementById('meta-game-version');
        var gCtrl = document.getElementById('meta-game-controls');
        if (gUrl) gUrl.value = item.url || '';
        if (gCta) gCta.value = item.ctaLabel || 'JOGAR AGORA';
        if (gEmbed) gEmbed.checked = item.embedGame !== false;
        if (gHeavy) gHeavy.checked = !!item.heavyGame;
        if (gLayout) gLayout.value = item.embedLayout || 'landscape';
        if (gWidth) gWidth.value = item.embedWidth || '';
        if (gHeight) gHeight.value = item.embedHeight || '';
        if (gPlat) gPlat.value = specs.platform || '';
        if (gStat) gStat.value = specs.status || '';
        if (gVer) gVer.value = specs.version || '';
        if (gCtrl) gCtrl.value = specs.controls || '';
        if (gCustomGroup) gCustomGroup.classList.toggle('hidden', (item.embedLayout || 'landscape') !== 'custom');
      }
    }

    updateCoverSelectors(item.coverImage || '');
    var coverSelect = document.getElementById('meta-cover');
    if (coverSelect) {
      coverSelect.value = item.coverImage || '';
    }

    // Carregar markdown
    var mdInput = document.getElementById('markdown-input');
    var content = state.markdownFiles[item.file] || '';
    if (mdInput) {
      mdInput.value = content;
      updateEditorMetrics(content);
    }

    var fileInfo = document.getElementById('stat-file-info');
    if (fileInfo) fileInfo.textContent = 'Arquivo: ' + (item.file || 'texts/...') + '  ·  Dica: Ctrl+V cola prints direto no texto';

    updateTextLivePreview();
  }

  function loadMediaItemToEditor(item) {
    var urlInput = document.getElementById('media-url');
    var titleInput = document.getElementById('media-title');
    var statusSelect = document.getElementById('media-status');
    var summaryInput = document.getElementById('media-summary');
    var badge = document.getElementById('media-form-type-badge');
    var heading = document.getElementById('media-form-heading');

    if (urlInput) urlInput.value = item.url || '';
    if (titleInput) titleInput.value = item.title || '';
    if (statusSelect) statusSelect.value = item.status || 'published';
    if (summaryInput) summaryInput.value = item.summary || '';

    if (badge) {
      badge.textContent = item.type === 'audio' ? 'ÁUDIO' : 'VÍDEO';
      badge.className = 'badge ' + (item.type === 'audio' ? 'badge-amber' : 'badge-cyan');
    }

    if (heading) {
      heading.textContent = item.type === 'audio' ? 'TRANSMISSÃO SONORA (SPOTIFY)' : 'REGISTRO VISUAL (YOUTUBE)';
    }

    updateMediaLivePreview();
  }

  function saveActiveItemFromUI() {
    if (state.activeItemId === '__intro__') {
      var introMdInput = document.getElementById('markdown-input');
      if (introMdInput) {
        state.markdownFiles[state.catalog.introFile || 'texts/intro.md'] = introMdInput.value;
      }
      return;
    }

    var item = state.catalog.items.find(function(i) { return i.id === state.activeItemId; });
    if (!item) return;

    if (item.type === 'text' || item.type === 'game') {
      var titleInput = document.getElementById('meta-title');
      var statusSelect = document.getElementById('meta-status');
      var coverSelect = document.getElementById('meta-cover');
      var summaryInput = document.getElementById('meta-summary');
      var mdInput = document.getElementById('markdown-input');

      if (titleInput) item.title = titleInput.value.trim();
      if (statusSelect) item.status = statusSelect.value;
      if (coverSelect) item.coverImage = coverSelect.value;
      if (summaryInput) item.summary = summaryInput.value.trim();

      var catIn = document.getElementById('meta-category');
      var sagaIn = document.getElementById('meta-saga');
      var tagsIn = document.getElementById('meta-tags');
      var relIn = document.getElementById('meta-related');
      if (catIn) item.category = catIn.value.trim();
      if (sagaIn) item.saga = sagaIn.value.trim();
      if (tagsIn) {
        item.tags = tagsIn.value.split(',').map(function(s) { return s.trim(); }).filter(Boolean);
      }
      if (relIn) {
        item.relatedIds = relIn.value.split(',').map(function(s) { return s.trim(); }).filter(Boolean);
      }
      var draftCheckbox = document.getElementById('meta-is-draft');
      if (draftCheckbox) {
        item.isDraft = !!draftCheckbox.checked;
      }

      if (item.type === 'game') {
        var gUrl = document.getElementById('meta-game-url');
        var gCta = document.getElementById('meta-game-cta');
        var gEmbed = document.getElementById('meta-game-embed');
        var gHeavy = document.getElementById('meta-game-heavy');
        var gLayout = document.getElementById('meta-game-layout');
        var gWidth = document.getElementById('meta-game-width');
        var gHeight = document.getElementById('meta-game-height');
        var gPlat = document.getElementById('meta-game-platform');
        var gStat = document.getElementById('meta-game-status-spec');
        var gVer = document.getElementById('meta-game-version');
        var gCtrl = document.getElementById('meta-game-controls');
        if (gUrl) item.url = gUrl.value.trim();
        if (gCta) item.ctaLabel = gCta.value.trim() || 'JOGAR AGORA';
        if (gEmbed) item.embedGame = !!gEmbed.checked;
        if (gHeavy) item.heavyGame = !!gHeavy.checked;
        if (gLayout) item.embedLayout = gLayout.value || 'landscape';
        if (gWidth) item.embedWidth = gWidth.value.trim();
        if (gHeight) item.embedHeight = gHeight.value.trim();
        item.gameSpecs = {
          platform: gPlat ? gPlat.value.trim() : '',
          status: gStat ? gStat.value.trim() : '',
          version: gVer ? gVer.value.trim() : '',
          controls: gCtrl ? gCtrl.value.trim() : ''
        };
      }

      if (mdInput) {
        var text = mdInput.value;
        if (!item.file) {
          var slug = generateSlug(item.title);
          item.slug = slug;
          item.file = 'texts/' + slug + '.md';
        }
        state.markdownFiles[item.file] = text;
        item.readingTime = calculateReadingTime(text);
      }
    } else {
      var mediaUrlInput = document.getElementById('media-url');
      var mediaTitleInput = document.getElementById('media-title');
      var mediaStatusSelect = document.getElementById('media-status');
      var mediaSummaryInput = document.getElementById('media-summary');

      if (mediaUrlInput) item.url = mediaUrlInput.value.trim();
      if (mediaTitleInput) item.title = mediaTitleInput.value.trim();
      if (mediaStatusSelect) item.status = mediaStatusSelect.value;
      if (mediaSummaryInput) item.summary = mediaSummaryInput.value.trim();

      // Auto detecção de tipo por URL
      if (item.url) {
        if (/spotify\.com/i.test(item.url)) {
          item.type = 'audio';
          item.category = 'Transmissões Sonoras';
        } else if (/youtu(be|\.be)/i.test(item.url)) {
          item.type = 'video';
          item.category = 'Registros Visuais';
        }
      }
    }
  }

  // =========================================================================
  // PRÉVIA AO VIVO DE TEXTO (LEITURA VS CARD)
  // =========================================================================

  function updateTextLivePreview() {
    var container = document.getElementById('live-preview-container');
    if (!container) return;

    var isIntroItem = state.activeItemId === '__intro__';
    var item = isIntroItem
      ? { id: '__intro__', title: 'Apresentação do Portal', type: 'text', category: 'Portal', file: state.catalog.introFile || 'texts/intro.md' }
      : state.catalog.items.find(function(i) { return i.id === state.activeItemId; });
    if (!item || (item.type !== 'text' && item.type !== 'game')) return;

    var isGame = item.type === 'game';
    var gUrlInput = document.getElementById('meta-game-url');
    var gCtaInput = document.getElementById('meta-game-cta');
    var gEmbedInput = document.getElementById('meta-game-embed');
    var gHeavyInput = document.getElementById('meta-game-heavy');
    var gLayoutInput = document.getElementById('meta-game-layout');
    var gWidthInput = document.getElementById('meta-game-width');
    var gHeightInput = document.getElementById('meta-game-height');
    var gameUrl = (isGame && gUrlInput) ? gUrlInput.value.trim() : (item.url || '');
    var gameCta = (isGame && gCtaInput && gCtaInput.value.trim()) ? gCtaInput.value.trim() : (item.ctaLabel || 'JOGAR AGORA');
    var gameEmbed = (isGame && gEmbedInput) ? !!gEmbedInput.checked : !!item.embedGame;
    var gameHeavy = (isGame && gHeavyInput) ? !!gHeavyInput.checked : !!item.heavyGame;
    var gameLayout = (isGame && gLayoutInput) ? gLayoutInput.value : (item.embedLayout || 'landscape');
    var gameWidth = (isGame && gWidthInput) ? gWidthInput.value.trim() : (item.embedWidth || '');
    var gameHeight = (isGame && gHeightInput) ? gHeightInput.value.trim() : (item.embedHeight || '');

    var title = document.getElementById('meta-title').value || item.title || 'Título do Texto';
    var coverSelectEl = document.getElementById('meta-cover');
    var cover = coverSelectEl ? coverSelectEl.value : (item.coverImage || '');
    var coverPreviewSrc = cover ? resolveImagePreviewUrl(cover) : '';
    var summary = document.getElementById('meta-summary').value || item.summary;
    var mdInput = document.getElementById('markdown-input');
    var mdContent = mdInput ? mdInput.value : (state.markdownFiles[item.file] || '');
    var readingTime = calculateReadingTime(mdContent);

    if (state.previewMode === 'card') {
      // PREVIEW DO CARD (EXATAMENTE COMO APARECE NO INDEX.HTML)
      var excerpt = summary.trim() ? summary.trim() : generateExcerpt(mdContent);
      var coverHtml = '';
      if (coverPreviewSrc) {
        coverHtml =
          '<div class="card-cover-wrapper">' +
            '<img src="' + escapeHtml(coverPreviewSrc) + '" alt="' + escapeHtml(title) + '" class="card-cover-img">' +
            '<div class="card-scanline-overlay"></div>' +
          '</div>';
      } else {
        coverHtml =
          '<div class="card-cover-wrapper">' +
            '<div class="card-placeholder-art">' +
              '<span class="placeholder-glyph">ƎƎ</span>' +
              '<span class="placeholder-label">ARQUIVO DE TEXTO</span>' +
            '</div>' +
            '<div class="card-scanline-overlay"></div>' +
          '</div>';
      }

      var tagsHtml = (item.tags || []).map(function(t) {
        return '<span class="card-tag">#' + escapeHtml(t) + '</span>';
      }).join('');

      var draftCheckboxEl = document.getElementById('meta-is-draft');
      var previewIsDraft = !isIntroItem && (draftCheckboxEl ? !!draftCheckboxEl.checked : !!item.isDraft);
      var previewDraftPill = previewIsDraft ? '<span class="meta-pill draft-pill">RASCUNHO</span>' : '';

      container.innerHTML =
        '<div style="max-width: 380px; margin: 0 auto;">' +
          '<article class="cyber-card">' +
            coverHtml +
            '<div class="card-body">' +
              '<div class="card-meta-row">' +
                previewDraftPill +
                '<span class="meta-pill category-pill">' + escapeHtml(item.category || 'Crônicas & Sagas') + '</span>' +
                '<span class="meta-pill time-pill">~' + readingTime + ' MIN LEITURA</span>' +
              '</div>' +
              '<h3 class="card-title">' + escapeHtml(title) + '</h3>' +
              '<p class="card-summary">' + escapeHtml(excerpt) + '</p>' +
              (tagsHtml ? '<div class="card-tags">' + tagsHtml + '</div>' : '') +
              '<div class="card-footer-action">' +
                '<button class="card-access-btn" type="button">' +
                  '<span>ACESSAR REGISTRO [ // ]</span>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</article>' +
        '</div>';

    } else {
      // PREVIEW DA LEITURA (EXATAMENTE COMO APARECE NO LEITOR DO PORTAL)
      var hasInlineGame = /\[game(?::[^\]]*)?\]/i.test(mdContent);
      var previewWidgets = [];
      var previewMd = String(mdContent).replace(/\[game(?::([^\]|]+))?([^\]]*)\]/gi, function(match, rawUrl, rawParams) {
        var wUrl = (rawUrl || gameUrl || '').trim();
        var wLayout = gameLayout;
        var wTitle = title;
        var wHeavy = gameHeavy;
        if (rawParams) {
          rawParams.split('|').forEach(function(part) {
            var eqIdx = part.indexOf('=');
            if (eqIdx === -1) return;
            var k = part.slice(0, eqIdx).trim().toLowerCase();
            var v = part.slice(eqIdx + 1).trim();
            if (k === 'layout') wLayout = v;
            else if (k === 'title') wTitle = v;
            else if (k === 'heavy') wHeavy = (v === 'true' || v === '1' || v === 'sim');
          });
        }
        if (!wUrl) return match;
        var st = wLayout === 'portrait' ? 'max-width:340px;aspect-ratio:9/16;margin:0.65rem auto 0 auto;'
          : (wLayout === 'square' ? 'max-width:460px;aspect-ratio:4/3;margin:0.65rem auto 0 auto;'
          : (wLayout === 'wide' ? 'width:100%;height:420px;margin-top:0.65rem;' : 'width:100%;aspect-ratio:16/9;margin-top:0.65rem;'));
        var token = '<!--STUDIO_GAME_' + previewWidgets.length + '-->';
        previewWidgets.push({
          token: token,
          html: '<div style="margin:1rem 0;padding:0.75rem;border:1px solid rgba(230,168,23,0.4);border-left:3px solid var(--accent-primary);background:rgba(8,16,30,0.75);border-radius:4px;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">' +
              '<span style="font-family:var(--font-mono);font-size:0.7rem;color:#c084fc;">◈ ' + escapeHtml(wTitle) + ' · ' + escapeHtml(wLayout.toUpperCase()) + (wHeavy ? ' · PESADO' : '') + '</span>' +
              '<a href="' + escapeHtml(wUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-cyber btn-small btn-primary" style="text-decoration:none;">' + escapeHtml(gameCta) + ' ↗</a>' +
            '</div>' +
            (wHeavy
              ? '<div style="' + st + 'display:flex;align-items:center;justify-content:center;background:#04070d;border:1px dashed rgba(230,168,23,0.45);border-radius:3px;color:#fde68a;font-family:var(--font-mono);font-size:0.72rem;padding:1rem;text-align:center;">JOGO PESADO — CARREGA SOMENTE APÓS CLIQUE</div>'
              : '<div style="' + st + 'background:#04070d;border:1px solid rgba(0,240,255,0.28);border-radius:3px;overflow:hidden;"><iframe src="' + escapeHtml(wUrl) + '" style="width:100%;height:100%;border:none;" loading="lazy"></iframe></div>') +
          '</div>'
        });
        return '\n\n' + token + '\n\n';
      });

      var htmlContent = state.converter ? state.converter.makeHtml(previewMd) : previewMd;
      previewWidgets.forEach(function(w) { htmlContent = htmlContent.replace(w.token, w.html); });

      // Substitute newly pasted/uploaded images with in-memory blob URLs so preview shows immediately
      state.images.forEach(function(imgObj) {
        if (imgObj.url && imgObj.url.indexOf('blob:') === 0 && imgObj.path) {
          var escapedPath = imgObj.path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          htmlContent = htmlContent.replace(new RegExp(escapedPath, 'g'), imgObj.url);
        }
      });

      var coverReaderHtml = coverPreviewSrc ?
        '<div class="preview-reader-cover"><img src="' + escapeHtml(coverPreviewSrc) + '" alt="' + escapeHtml(title) + '"></div>' : '';

      var gameActionPreview = '';
      if (isGame && gameUrl && !hasInlineGame) {
        var pStageStyle = '';
        if (gameLayout === 'portrait') pStageStyle = 'max-width:340px;aspect-ratio:9/16;margin:0.65rem auto 0 auto;';
        else if (gameLayout === 'square') pStageStyle = 'max-width:460px;aspect-ratio:4/3;margin:0.65rem auto 0 auto;';
        else if (gameLayout === 'wide') pStageStyle = 'width:100%;height:420px;margin-top:0.65rem;';
        else if (gameLayout === 'custom') pStageStyle = 'margin:0.65rem auto 0 auto;max-width:100%;' + (gameWidth ? 'width:' + escapeHtml(gameWidth) + ';' : '') + (gameHeight ? 'height:' + escapeHtml(gameHeight) + ';' : 'height:420px;');
        else pStageStyle = 'width:100%;aspect-ratio:16/9;margin-top:0.65rem;';

        var pStageBody = '';
        if (gameEmbed) {
          pStageBody = gameHeavy
            ? '<div style="' + pStageStyle + 'display:flex;align-items:center;justify-content:center;background:#04070d;border:1px dashed rgba(230,168,23,0.45);border-radius:3px;color:#fde68a;font-family:var(--font-mono);font-size:0.72rem;padding:1rem;text-align:center;">JOGO PESADO — CARREGA SOMENTE APÓS CLIQUE</div>'
            : '<div style="' + pStageStyle + 'background:#04070d;border:1px solid rgba(0,240,255,0.28);border-radius:3px;overflow:hidden;"><iframe src="' + escapeHtml(gameUrl) + '" style="width:100%;height:100%;border:none;" loading="lazy"></iframe></div>';
        }

        gameActionPreview =
          '<div style="margin: 1rem 0; padding: 0.75rem; border: 1px solid rgba(230,168,23,0.4); border-left: 3px solid var(--accent-primary); background: rgba(8,16,30,0.75); border-radius: 4px;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">' +
              '<span style="font-family:var(--font-mono);font-size:0.7rem;color:#c084fc;">TERMINAL DE JOGO · ' + escapeHtml(gameLayout.toUpperCase()) + (gameHeavy ? ' · PESADO' : (gameEmbed ? ' · EMBED ATIVO' : '')) + '</span>' +
              '<a href="' + escapeHtml(gameUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-cyber btn-small btn-primary" style="text-decoration:none;">' + escapeHtml(gameCta) + ' ↗</a>' +
            '</div>' +
            pStageBody +
          '</div>';
      }

      var rDraftCheckboxEl = document.getElementById('meta-is-draft');
      var rIsDraft = !isIntroItem && (rDraftCheckboxEl ? !!rDraftCheckboxEl.checked : !!item.isDraft);
      var rDraftPill = rIsDraft ? '<span class="meta-pill draft-pill">RASCUNHO</span>' : '';
      var rDraftBanner = rIsDraft
        ? '<div style="margin:0.6rem 0 1rem 0;padding:0.5rem 0.75rem;border:1px dashed rgba(245,158,11,0.55);border-left:3px solid #f59e0b;background:rgba(245,158,11,0.08);border-radius:4px;font-family:var(--font-mono);font-size:0.72rem;color:#fde68a;">RASCUNHO — Este material ainda está em elaboração e pode receber alterações.</div>'
        : '';

      container.innerHTML =
        '<div class="preview-reader-card">' +
          coverReaderHtml +
          '<div class="preview-reader-header">' +
            '<div class="card-meta-row">' +
              rDraftPill +
              '<span class="meta-pill category-pill">' + escapeHtml(item.category || (isGame ? 'Arcade & Web Games' : 'Crônicas & Sagas')) + '</span>' +
              '<span class="meta-pill time-pill">~' + readingTime + ' MIN LEITURA</span>' +
            '</div>' +
            '<h1 class="preview-reader-title">' + escapeHtml(title) + '</h1>' +
          '</div>' +
          rDraftBanner +
          gameActionPreview +
          '<article class="markdown-content">' + htmlContent + '</article>' +
        '</div>';
    }
  }

  // =========================================================================
  // PRÉVIA AO VIVO DE MÍDIA (ÁUDIO OU VÍDEO COM PLAYER RESPONSIVO)
  // =========================================================================

  function updateMediaLivePreview() {
    var container = document.getElementById('media-live-preview-card');
    if (!container) return;

    var item = state.catalog.items.find(function(i) { return i.id === state.activeItemId; });
    if (!item) return;

    var urlInput = document.getElementById('media-url');
    var titleInput = document.getElementById('media-title');
    var summaryInput = document.getElementById('media-summary');

    var url = urlInput ? urlInput.value.trim() : (item.url || '');
    var title = titleInput ? titleInput.value.trim() : (item.title || 'Título da Transmissão');
    var summary = summaryInput ? summaryInput.value.trim() : (item.summary || '');

    var isAudio = item.type === 'audio' || /spotify\.com/i.test(url);
    var isVideo = item.type === 'video' || /youtu(be|\.be)/i.test(url);

    var mediaHtml = '';

    if (isAudio && url) {
      var spotifyEmbed = getSpotifyEmbedUrl(url);
      mediaHtml =
        '<div class="media-embed-frame spotify-embed-container">' +
          '<iframe src="' + escapeHtml(spotifyEmbed) + '" width="100%" height="152" allow="encrypted-media" loading="lazy"></iframe>' +
        '</div>';
    } else if (isVideo && url) {
      var ytId = getYoutubeId(url);
      if (ytId) {
        mediaHtml =
          '<div class="media-embed-frame video-embed-container">' +
            '<iframe src="https://www.youtube.com/embed/' + escapeHtml(ytId) + '?rel=0" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>' +
          '</div>';
      } else {
        mediaHtml =
          '<div class="card-cover-wrapper">' +
            '<div class="card-placeholder-art">' +
              '<span class="placeholder-glyph">VÍDEO</span>' +
              '<span class="placeholder-label">URL NÃO RECONHECIDA</span>' +
            '</div>' +
          '</div>';
      }
    } else {
      mediaHtml =
        '<div class="card-cover-wrapper">' +
          '<div class="card-placeholder-art">' +
            '<span class="placeholder-glyph">' + (isAudio ? 'ÁUDIO' : 'VÍDEO') + '</span>' +
            '<span class="placeholder-label">INSIRA UMA URL VÁLIDA</span>' +
          '</div>' +
        '</div>';
    }

    container.innerHTML =
      '<article class="cyber-card">' +
        mediaHtml +
        '<div class="card-body">' +
          '<div class="card-meta-row">' +
            '<span class="meta-pill category-pill">' + escapeHtml(item.category || (isAudio ? 'Transmissões Sonoras' : 'Registros Visuais')) + '</span>' +
            '<span class="meta-pill time-pill">' + (isAudio ? 'ÁUDIO' : 'VÍDEO') + '</span>' +
          '</div>' +
          '<h3 class="card-title">' + escapeHtml(title || '(Sem título)') + '</h3>' +
          (summary ? '<p class="card-summary">' + escapeHtml(summary) + '</p>' : '') +
        '</div>' +
      '</article>';
  }

  // =========================================================================
  // ABA 2: ANOTAÇÕES & VOZ (WEB SPEECH API NATIVA)
  // =========================================================================

  function initSpeechEngine(targetMode) {
    var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Navegador sem suporte à Web Speech API. Use Chrome, Edge ou Brave.', 'error');
      return null;
    }

    var recognition = new SpeechRec();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'pt-BR';

    recognition.onstart = function() {
      if (targetMode === 'tab') {
        state.isRecordingVoiceTab = true;
        updateVoiceTabUI(true);
        startVoiceLevelBar();
      } else if (targetMode === 'cursor') {
        state.isRecordingEditorCursor = true;
        updateCursorVoiceUI(true);
      }
      showToast('Captação de voz iniciada em pt-BR', 'info');
    };

    recognition.onresult = function(event) {
      var finalTranscript = '';
      var interimTranscript = '';

      for (var i = event.resultIndex; i < event.results.length; ++i) {
        var piece = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += piece;
        } else {
          interimTranscript += piece;
        }
      }

      if (finalTranscript) {
        finalTranscript = applyVoicePunctuation(finalTranscript);
      }

      if (targetMode === 'tab') {
        var outputBox = document.getElementById('voice-transcript-output');
        var interimEl = document.getElementById('voice-interim-text');
        if (finalTranscript && outputBox) {
          outputBox.value += (outputBox.value ? ' ' : '') + finalTranscript.trim();
        }
        if (interimEl) {
          interimEl.textContent = interimTranscript;
        }
      } else if (targetMode === 'cursor') {
        if (finalTranscript) {
          insertTextAtCursor(' ' + finalTranscript.trim());
        }
      }
    };

    recognition.onerror = function(event) {
      if (event.error !== 'no-speech') {
        console.warn('Erro SpeechRecognition:', event.error);
        showToast('Erro no reconhecimento de voz: ' + event.error, 'error');
      }
    };

    recognition.onend = function() {
      if (targetMode === 'tab') {
        state.isRecordingVoiceTab = false;
        updateVoiceTabUI(false);
        stopVoiceLevelBar();
      } else if (targetMode === 'cursor') {
        state.isRecordingEditorCursor = false;
        updateCursorVoiceUI(false);
      }
    };

    return recognition;
  }

  function toggleMainVoiceRecording() {
    if (state.isRecordingVoiceTab && state.speechRecognition) {
      state.speechRecognition.stop();
      return;
    }
    state.speechRecognition = initSpeechEngine('tab');
    if (state.speechRecognition) {
      try {
        state.speechRecognition.start();
      } catch (e) {
        console.error('Falha ao iniciar SpeechRecognition:', e);
      }
    }
  }

  function toggleEditorCursorVoice() {
    if (state.isRecordingEditorCursor && state.speechRecognition) {
      state.speechRecognition.stop();
      return;
    }
    state.speechRecognition = initSpeechEngine('cursor');
    if (state.speechRecognition) {
      try {
        state.speechRecognition.start();
      } catch (e) {
        console.error('Falha ao iniciar SpeechRecognition:', e);
      }
    }
  }

  function updateVoiceTabUI(isRecording) {
    var btn = document.getElementById('btn-toggle-main-voice');
    var label = document.getElementById('voice-toggle-label');
    var badge = document.getElementById('voice-status-badge');

    if (btn && label && badge) {
      if (isRecording) {
        btn.classList.add('recording');
        label.textContent = 'Parar Ditado';
        badge.className = 'badge badge-emerald';
        badge.textContent = 'OUVINDO (pt-BR)...';
      } else {
        btn.classList.remove('recording');
        label.textContent = 'Iniciar Ditado';
        badge.className = 'badge badge-amber';
        badge.textContent = 'MICROFONE INATIVO';
      }
    }
  }

  function updateCursorVoiceUI(isRecording) {
    var btn = document.getElementById('btn-dictate-in-editor');
    var label = document.getElementById('btn-dictate-text');

    if (btn && label) {
      if (isRecording) {
        btn.classList.add('recording');
        label.textContent = 'Parar Ditado';
      } else {
        btn.classList.remove('recording');
        label.textContent = 'Ditar (Voz)';
      }
    }
  }

  function applyVoicePunctuation(text) {
    if (!text) return '';
    return text
      .replace(/\s*ponto final\b/gi, '.')
      .replace(/\s*vírgula\b/gi, ',')
      .replace(/\s*ponto de interrogação\b/gi, '?')
      .replace(/\s*ponto de exclamação\b/gi, '!')
      .replace(/\s*dois pontos\b/gi, ':')
      .replace(/\s*ponto e vírgula\b/gi, ';')
      .replace(/\s*(novo parágrafo|nova linha)\b/gi, '\n\n')
      .replace(/\s*reticências\b/gi, '...');
  }

  function startVoiceLevelBar() {
    var bar = document.getElementById('voice-level-bar');
    if (!bar) return;

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function(stream) {
        state.mediaStream = stream;
        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        state.audioContext = new AudioCtx();
        var source = state.audioContext.createMediaStreamSource(stream);
        state.analyserNode = state.audioContext.createAnalyser();
        state.analyserNode.fftSize = 64;
        source.connect(state.analyserNode);

        var dataArray = new Uint8Array(state.analyserNode.frequencyBinCount);
        function updateMeter() {
          if (!state.isRecordingVoiceTab) return;
          state.analyserNode.getByteFrequencyData(dataArray);
          var sum = 0;
          for (var i = 0; i < dataArray.length; i++) sum += dataArray[i];
          var avg = sum / dataArray.length;
          var pct = Math.min(100, Math.max(8, (avg / 128) * 100));
          bar.style.width = pct + '%';
          state.voiceAnimId = requestAnimationFrame(updateMeter);
        }
        updateMeter();
      }).catch(function() {
        // Fallback sutil de animação
        bar.style.width = '70%';
      });
    }
  }

  function stopVoiceLevelBar() {
    var bar = document.getElementById('voice-level-bar');
    if (bar) bar.style.width = '0%';
    if (state.voiceAnimId) cancelAnimationFrame(state.voiceAnimId);
    if (state.mediaStream) {
      state.mediaStream.getTracks().forEach(function(t) { t.stop(); });
      state.mediaStream = null;
    }
    if (state.audioContext) {
      state.audioContext.close();
      state.audioContext = null;
    }
  }

  function renderNotesGrid() {
    var grid = document.getElementById('notes-grid');
    var counter = document.getElementById('notes-counter');
    if (!grid) return;

    var notes = state.catalog.notes || [];
    if (counter) counter.textContent = notes.length;

    grid.innerHTML = '';

    if (notes.length === 0) {
      grid.innerHTML = '<div style="grid-column: 1/-1; padding: 2rem; text-align: center; color: var(--text-muted); font-size: 0.85rem;">Nenhuma anotação registrada no momento.</div>';
      return;
    }

    notes.forEach(function(note) {
      var noteEl = document.createElement('div');
      noteEl.className = 'note-card';

      noteEl.innerHTML =
        '<div class="note-card-top">' +
          '<h4 class="note-card-title">' + escapeHtml(note.title || 'Anotação') + '</h4>' +
          '<span class="note-card-date">' + escapeHtml(note.createdAt || '') + '</span>' +
        '</div>' +
        '<p class="note-card-content">' + escapeHtml(note.content || '') + '</p>' +
        '<div class="note-card-actions">' +
          '<button class="btn btn-tiny btn-cyber btn-convert-note" data-note-id="' + note.id + '" type="button">Transformar em Texto</button>' +
          '<button class="btn-item-delete btn-delete-note" data-note-id="' + note.id + '" type="button" title="Excluir anotação">&times;</button>' +
        '</div>';

      noteEl.querySelector('.btn-convert-note').addEventListener('click', function() {
        createStoryFromNote(note);
      });

      noteEl.querySelector('.btn-delete-note').addEventListener('click', function() {
        deleteNote(note.id);
      });

      grid.appendChild(noteEl);
    });
  }

  function createStoryFromNote(note) {
    var timestamp = Date.now();
    var slug = generateSlug(note.title || 'nota-' + timestamp);
    var filePath = 'texts/' + slug + '.md';

    var newItem = {
      id: 'text-' + timestamp,
      title: note.title || 'Novo Texto de Lore',
      slug: slug,
      type: 'text',
      status: 'draft',
      category: note.category || 'Crônicas & Sagas',
      saga: 'Cérebro de Matriosca',
      tags: note.tags || [],
      summary: (note.content || '').slice(0, 150),
      coverImage: '',
      file: filePath,
      readingTime: calculateReadingTime(note.content || ''),
      createdAt: new Date().toISOString().slice(0, 10),
      relatedIds: []
    };

    state.markdownFiles[filePath] = '# ' + (note.title || 'Novo Texto') + '\n\n' + (note.content || '');
    state.catalog.items.unshift(newItem);
    state.activeItemId = newItem.id;

    switchTab('content');
    renderSidebarRecordsList();
    renderActiveEditor();
    showToast('Anotação convertida em novo rascunho de Texto', 'success');
  }

  function deleteNote(noteId) {
    if (confirm('Deseja excluir esta anotação permanentemente?')) {
      state.catalog.notes = (state.catalog.notes || []).filter(function(n) { return n.id !== noteId; });
      renderNotesGrid();
      showToast('Anotação excluída', 'info');
    }
  }

  // =========================================================================
  // ABA 3: VISUAL (PRESETS & CONTROLES ESSENCIAIS)
  // =========================================================================

  function renderThemeControls() {
    var theme = state.theme || DEFAULT_THEME;

    // Presets cards
    var presetCards = document.querySelectorAll('.preset-card');
    presetCards.forEach(function(card) {
      if (card.dataset.preset === theme.activePreset) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });

    // Cores
    var colors = theme.colors || {};
    setColorVal('color-accentPrimary', 'val-accentPrimary', colors.accentPrimary || '#e6a817');
    setColorVal('color-accentSecondary', 'val-accentSecondary', colors.accentSecondary || '#00f0ff');
    setColorVal('color-bgPrimary', 'val-bgPrimary', colors.bgPrimary || '#050609');
    setColorVal('color-textPrimary', 'val-textPrimary', colors.textPrimary || '#e6edf5');
    setColorVal('color-matrixGlow', 'val-matrixGlow', colors.matrixGlow || '#00ff9d');

    // Tipografia
    var typo = theme.typography || {};
    var typoReading = document.getElementById('typo-reading');
    if (typoReading && typo.fontReading) typoReading.value = typo.fontReading;
    setSliderVal('typo-size', 'val-baseSize', typo.baseSizePx || 18, 'px');

    // Cosmos
    var cosmos = theme.cosmos || {};
    setSliderVal('cosmos-stars', 'val-starCount', cosmos.starCount || 150, '');
    setSliderVal('cosmos-streams', 'val-streamCount', cosmos.matrixStreamCount || 32, '');
    setSliderVal('cosmos-speed', 'val-speed', cosmos.speed || 0.45, '');
    setSliderVal('cosmos-nebula', 'val-nebula', cosmos.nebulaOpacity || 0.35, '');
    setSliderVal('cosmos-matrix', 'val-matrix', cosmos.matrixOpacity || 0.18, '');

    var pauseCheck = document.getElementById('cosmos-pauseOnReading');
    if (pauseCheck) pauseCheck.checked = !!cosmos.pauseOnReading;
  }

  function setColorVal(inputId, labelId, val) {
    var inp = document.getElementById(inputId);
    var lbl = document.getElementById(labelId);
    if (inp) inp.value = val;
    if (lbl) lbl.textContent = val;
  }

  function setSliderVal(sliderId, labelId, val, unit) {
    var sl = document.getElementById(sliderId);
    var lbl = document.getElementById(labelId);
    if (sl) sl.value = val;
    if (lbl) lbl.textContent = val + (unit || '');
  }

  function applyPreset(presetKey) {
    var presets = state.theme.presets || DEFAULT_THEME.presets;
    var target = presets[presetKey];
    if (!target) return;

    state.theme.activePreset = presetKey;
    state.theme.colors = Object.assign({}, state.theme.colors, target.colors);
    state.theme.cosmos = Object.assign({}, state.theme.cosmos, target.cosmos);

    applyTheme(state.theme);
    renderThemeControls();
    updateTextLivePreview();
    showToast('Preset aplicado: ' + target.name.toUpperCase(), 'success');
  }

  function initThemeFromConfig() {
    applyTheme(state.theme);
  }

  function applyTheme(theme) {
    if (!theme) return;
    var root = document.documentElement;

    if (theme.colors) {
      root.style.setProperty('--bg-primary', theme.colors.bgPrimary);
      root.style.setProperty('--bg-secondary', theme.colors.bgSecondary);
      root.style.setProperty('--accent-primary', theme.colors.accentPrimary);
      root.style.setProperty('--accent-secondary', theme.colors.accentSecondary);
      root.style.setProperty('--matrix-glow', theme.colors.matrixGlow);
      root.style.setProperty('--text-primary', theme.colors.textPrimary);
      root.style.setProperty('--text-secondary', theme.colors.textSecondary);
      root.style.setProperty('--border-color', theme.colors.border || 'rgba(230, 168, 23, 0.28)');
    }

    if (theme.typography) {
      if (theme.typography.fontReading) root.style.setProperty('--font-reading', theme.typography.fontReading);
      if (theme.typography.baseSizePx) {
        root.style.setProperty('--base-size', theme.typography.baseSizePx + 'px');
        root.style.setProperty('--reading-font-size', theme.typography.baseSizePx + 'px');
      }
    }

    if (window.CosmosEngine && typeof window.CosmosEngine.updateConfig === 'function') {
      var mergedCosmos = Object.assign({}, theme.colors, theme.cosmos);
      window.CosmosEngine.updateConfig(mergedCosmos);
    }
  }

  function collectThemeFromInputs() {
    var colors = {
      bgPrimary: document.getElementById('color-bgPrimary').value,
      bgSecondary: state.theme.colors.bgSecondary || '#0b0e16',
      bgSurface: state.theme.colors.bgSurface || 'rgba(12, 17, 26, 0.82)',
      textPrimary: document.getElementById('color-textPrimary').value,
      textSecondary: state.theme.colors.textSecondary || '#8b9bb4',
      accentPrimary: document.getElementById('color-accentPrimary').value,
      accentSecondary: document.getElementById('color-accentSecondary').value,
      matrixGlow: document.getElementById('color-matrixGlow').value,
      border: 'rgba(' + hexToRgb(document.getElementById('color-accentPrimary').value) + ', 0.28)'
    };

    var typo = {
      fontDisplay: state.theme.typography.fontDisplay || "'Orbitron', sans-serif",
      fontBody: state.theme.typography.fontBody || "'Space Grotesk', sans-serif",
      fontReading: document.getElementById('typo-reading').value,
      fontMono: state.theme.typography.fontMono || "'JetBrains Mono', monospace",
      baseSizePx: parseInt(document.getElementById('typo-size').value, 10),
      lineHeight: state.theme.typography.lineHeight || 1.75
    };

    var cosmos = {
      starCount: parseInt(document.getElementById('cosmos-stars').value, 10),
      matrixStreamCount: parseInt(document.getElementById('cosmos-streams').value, 10),
      speed: parseFloat(document.getElementById('cosmos-speed').value),
      nebulaOpacity: parseFloat(document.getElementById('cosmos-nebula').value),
      matrixOpacity: parseFloat(document.getElementById('cosmos-matrix').value),
      pauseOnReading: document.getElementById('cosmos-pauseOnReading').checked
    };

    state.theme.colors = colors;
    state.theme.typography = typo;
    state.theme.cosmos = cosmos;

    applyTheme(state.theme);
    updateTextLivePreview();
  }

  function hexToRgb(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex[0]+hex[0] + hex[1]+hex[1] + hex[2]+hex[2];
    var num = parseInt(hex, 16);
    return ((num >> 16) & 255) + ', ' + ((num >> 8) & 255) + ', ' + (num & 255);
  }

  // =========================================================================
  // GESTÃO DE IMAGENS & CAPAS
  // =========================================================================

  /**
   * Otimiza e redimensiona imagem para WebP via Canvas offscreen.
   * Mantém arquivos vetoriais (.svg) e animados (.gif) intactos.
   *
   * @param {File} file
   * @param {number} [maxDimension=1600]
   * @param {number} [quality=0.84]
   * @returns {Promise<{blob: Blob, name: string, originalSize: number, optimizedSize: number, optimized: boolean}>}
   */
  function optimizeImageToWebP(file, maxDimension = 1600, quality = 0.84) {
    return new Promise(function(resolve) {
      if (!file) {
        resolve({ blob: file, name: '', originalSize: 0, optimizedSize: 0, optimized: false });
        return;
      }

      var isSvgOrGif = file.type === 'image/svg+xml' || file.type === 'image/gif' || /\.(svg|gif)$/i.test(file.name);
      if (isSvgOrGif) {
        resolve({
          blob: file,
          name: file.name,
          originalSize: file.size,
          optimizedSize: file.size,
          optimized: false
        });
        return;
      }

      var img = new Image();
      var objectUrl = URL.createObjectURL(file);

      img.onload = function() {
        URL.revokeObjectURL(objectUrl);

        var width = img.naturalWidth || img.width;
        var height = img.naturalHeight || img.height;

        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        var canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(function(blob) {
          if (!blob) {
            resolve({
              blob: file,
              name: file.name,
              originalSize: file.size,
              optimizedSize: file.size,
              optimized: false
            });
            return;
          }

          var baseName = file.name.replace(/\.[^/.]+$/, '');
          var newFileName = baseName + '.webp';

          resolve({
            blob: blob,
            name: newFileName,
            originalSize: file.size,
            optimizedSize: blob.size,
            optimized: true
          });
        }, 'image/webp', quality);
      };

      img.onerror = function() {
        URL.revokeObjectURL(objectUrl);
        resolve({
          blob: file,
          name: file.name,
          originalSize: file.size,
          optimizedSize: file.size,
          optimized: false
        });
      };

      img.src = objectUrl;
    });
  }

  async function handleEditorImagePaste(file) {
    if (!file) return;
    try {
      var activeItem = state.catalog.items.find(function(i) { return i.id === state.activeItemId; });
      var prefix = activeItem && activeItem.slug ? activeItem.slug : (state.activeItemId === '__intro__' ? 'intro' : 'imagem');
      var now = new Date();
      var stamp = now.getFullYear() +
        String(now.getMonth() + 1).padStart(2, '0') +
        String(now.getDate()).padStart(2, '0') + '-' +
        String(now.getHours()).padStart(2, '0') +
        String(now.getMinutes()).padStart(2, '0') +
        String(now.getSeconds()).padStart(2, '0');
      var ext = (file.type && file.type.indexOf('gif') !== -1) ? '.gif' : '.png';
      var namedFile = new File([file], prefix + '-print-' + stamp + ext, { type: file.type || 'image/png' });

      var result = await optimizeImageToWebP(namedFile, 1600, 0.84);
      var finalBlob = result.blob;
      var fileName = result.name;
      var filePath = 'images/' + fileName;
      var blobUrl = URL.createObjectURL(finalBlob);

      state.images.push({
        name: fileName,
        path: filePath,
        url: blobUrl,
        blob: finalBlob,
        isNew: true
      });

      updateCoverSelectors();
      renderImageModalGallery();
      insertTextAtCursor('\n\n<img src="' + filePath + '" alt="Captura" width="640"/>\n\n');
      markDirty(true);

      var sizeKb = Math.round(result.optimizedSize / 1024);
      var origKb = Math.round(result.originalSize / 1024);
      var reduction = origKb > 0 ? Math.round(((origKb - sizeKb) / origKb) * 100) : 0;
      var reductionText = (result.optimized && reduction > 0) ? ' (-' + reduction + '%)' : '';
      showToast('Print colado e otimizado: ' + fileName + ' (' + sizeKb + ' KB' + reductionText + ')', 'success');
    } catch (err) {
      console.error('Erro ao colar imagem:', err);
      showToast('Falha ao colar imagem: ' + err.message, 'error');
    }
  }

  function resolveImagePreviewUrl(imgPath) {
    if (!imgPath) return '';
    var normalized = String(imgPath).trim();
    var match = state.images.find(function(imgObj) {
      return imgObj.path === normalized || imgObj.name === normalized;
    });
    if (match && match.url) return match.url;
    return normalized;
  }

  function updateCoverSelectors(preferredValue) {
    var coverSelect = document.getElementById('meta-cover');
    if (!coverSelect) return;

    var targetVal = (typeof preferredValue === 'string') ? preferredValue : coverSelect.value;
    coverSelect.innerHTML = '<option value="">(Sem Capa)</option>';

    var seen = {};
    state.images.forEach(function(img) {
      if (!img || !img.path || seen[img.path]) return;
      seen[img.path] = true;
      var opt = document.createElement('option');
      opt.value = img.path;
      opt.textContent = img.path;
      coverSelect.appendChild(opt);
    });

    if (targetVal && !seen[targetVal]) {
      var customOpt = document.createElement('option');
      customOpt.value = targetVal;
      customOpt.textContent = targetVal;
      coverSelect.appendChild(customOpt);
    }

    coverSelect.value = targetVal || '';
  }

  async function handleImageUpload(file, isCover) {
    if (!file) return;

    try {
      var result = await optimizeImageToWebP(file, 1600, 0.84);
      var finalBlob = result.blob;
      var fileName = result.name;
      var filePath = 'images/' + fileName;
      var blobUrl = URL.createObjectURL(finalBlob);

      var newImg = {
        name: fileName,
        path: filePath,
        url: blobUrl,
        blob: finalBlob,
        isNew: true
      };

      // Substituir ou adicionar
      var existingIdx = state.images.findIndex(function(i) { return i.name === fileName; });
      if (existingIdx !== -1) {
        state.images[existingIdx] = newImg;
      } else {
        state.images.push(newImg);
      }

      updateCoverSelectors();

      if (isCover) {
        var coverSelect = document.getElementById('meta-cover');
        if (coverSelect) coverSelect.value = filePath;
        var activeItem = state.catalog.items.find(function(i) { return i.id === state.activeItemId; });
        if (activeItem) activeItem.coverImage = filePath;
        updateTextLivePreview();
      } else {
        var selectedPathInput = document.getElementById('img-selected-path');
        if (selectedPathInput) selectedPathInput.value = filePath;
        updateImageModalPreview(blobUrl);
      }

      renderImageModalGallery();

      var sizeKb = Math.round(result.optimizedSize / 1024);
      if (result.optimized) {
        var origKb = Math.round(result.originalSize / 1024);
        var reduction = origKb > 0 ? Math.round(((origKb - sizeKb) / origKb) * 100) : 0;
        var reductionText = reduction > 0 ? ' (-' + reduction + '%)' : '';
        showToast('Imagem otimizada para WebP: ' + sizeKb + ' KB' + reductionText, 'success');
      } else if (isCover) {
        showToast('Imagem de capa adicionada: ' + fileName, 'success');
      } else {
        showToast('Imagem carregada no acervo: ' + fileName, 'success');
      }
    } catch (err) {
      console.error('Erro ao processar imagem:', err);
      showToast('Erro ao processar imagem: ' + err.message, 'error');
    }
  }

  function renderImageModalGallery() {
    var grid = document.getElementById('modal-image-grid');
    if (!grid) return;

    grid.innerHTML = '';
    var selectedPathInput = document.getElementById('img-selected-path');
    var currentPath = selectedPathInput ? selectedPathInput.value : '';

    state.images.forEach(function(img) {
      var item = document.createElement('div');
      item.className = 'img-thumb-item' + (img.path === currentPath ? ' selected' : '');
      item.innerHTML = '<img src="' + escapeHtml(img.url || img.path) + '" alt="' + escapeHtml(img.name) + '">';

      item.addEventListener('click', function() {
        grid.querySelectorAll('.img-thumb-item').forEach(function(el) { el.classList.remove('selected'); });
        item.classList.add('selected');
        if (selectedPathInput) selectedPathInput.value = img.path;
        updateImageModalPreview(img.url || img.path);
      });

      grid.appendChild(item);
    });

    if (state.images.length > 0 && !currentPath) {
      selectedPathInput.value = state.images[0].path;
      updateImageModalPreview(state.images[0].url || state.images[0].path);
    }
  }

  function updateImageModalPreview(src) {
    var box = document.getElementById('img-modal-preview');
    if (!box) return;
    box.innerHTML = '<img src="' + escapeHtml(src) + '" alt="Prévia">';
  }

  // =========================================================================
  // FERRAMENTAS DO EDITOR MARKDOWN
  // =========================================================================

  function formatSelection(before, after) {
    var textarea = document.getElementById('markdown-input');
    if (!textarea) return;

    var start = textarea.selectionStart;
    var end = textarea.selectionEnd;
    var selected = textarea.value.substring(start, end);

    var replacement = before + (selected || '') + after;
    textarea.value = textarea.value.substring(0, start) + replacement + textarea.value.substring(end);
    textarea.focus();
    textarea.setSelectionRange(start + before.length, start + before.length + (selected ? selected.length : 0));

    updateTextLivePreview();
    updateEditorMetrics(textarea.value);
  }

  function insertTextAtCursor(text) {
    var textarea = document.getElementById('markdown-input');
    if (!textarea) return;

    var start = textarea.selectionStart;
    var end = textarea.selectionEnd;

    textarea.value = textarea.value.substring(0, start) + text + textarea.value.substring(end);
    textarea.focus();
    textarea.setSelectionRange(start + text.length, start + text.length);

    updateTextLivePreview();
    updateEditorMetrics(textarea.value);
  }

  function updateEditorMetrics(text) {
    var words = (text || '').trim().split(/\s+/).filter(Boolean).length;
    var wordsEl = document.getElementById('stat-words');
    var timeEl = document.getElementById('stat-time');

    if (wordsEl) wordsEl.textContent = words;
    if (timeEl) timeEl.textContent = '~' + Math.max(1, Math.ceil(words / 200)) + ' min';
  }

  function calculateReadingTime(text) {
    var words = (text || '').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  }

  function generateExcerpt(mdText) {
    if (!mdText) return '';
    var clean = mdText
      .replace(/!\[.*?\]\(.*?\)/g, '')
      .replace(/<img.*?>/gi, '')
      .replace(/\[.*?\]\(.*?\)/g, '$1')
      .replace(/#+\s*/g, '')
      .replace(/[*_`>~-]/g, '')
      .replace(/\n+/g, ' ')
      .trim();

    if (clean.length > 160) {
      return clean.slice(0, 160) + '...';
    }
    return clean;
  }

  function generateSlug(str) {
    if (!str) return 'texto-' + Date.now();
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || ('texto-' + Date.now());
  }

  function convertHtmlToCleanMarkdown(html) {
    if (!html) return '';
    var temp = document.createElement('div');
    temp.innerHTML = html;

    function parseNode(node) {
      if (node.nodeType === Node.TEXT_NODE) return node.textContent;
      if (node.nodeType !== Node.ELEMENT_NODE) return '';

      var tag = node.tagName.toLowerCase();
      var children = Array.from(node.childNodes).map(parseNode).join('');

      switch (tag) {
        case 'h1': return '\n\n# ' + children.trim() + '\n\n';
        case 'h2': return '\n\n## ' + children.trim() + '\n\n';
        case 'h3': return '\n\n### ' + children.trim() + '\n\n';
        case 'p': return '\n\n' + children.trim() + '\n\n';
        case 'strong':
        case 'b': return '**' + children + '**';
        case 'em':
        case 'i': return '*' + children + '*';
        case 'blockquote': return '\n\n> ' + children.trim() + '\n\n';
        case 'ul': return '\n\n' + children + '\n\n';
        case 'ol': return '\n\n' + children + '\n\n';
        case 'li': return '* ' + children.trim() + '\n';
        case 'code': return '`' + children + '`';
        case 'pre': return '\n\n```\n' + children.trim() + '\n```\n\n';
        case 'hr': return '\n\n---\n\n';
        case 'br': return '\n';
        case 'a':
          var href = node.getAttribute('href') || '#';
          return '[' + children + '](' + href + ')';
        case 'img':
          var src = node.getAttribute('src') || '';
          var alt = node.getAttribute('alt') || '';
          var width = node.getAttribute('width');
          if (width) {
            return '<img src="' + src + '" alt="' + alt + '" width="' + width + '"/>';
          }
          return '![' + alt + '](' + src + ')';
        default:
          return children;
      }
    }

    var result = parseNode(temp);
    return result.replace(/\n{3,}/g, '\n\n').trim();
  }

  // =========================================================================
  // SISTEMA DE MODAIS
  // =========================================================================

  function openModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('hidden');

    if (modalId === 'modal-link') {
      populateInternalLinkSelect();
    } else if (modalId === 'modal-image') {
      renderImageModalGallery();
    }
  }

  function closeModal(modalId) {
    var modal = document.getElementById(modalId);
    if (modal) modal.classList.add('hidden');
  }

  function populateInternalLinkSelect() {
    var select = document.getElementById('link-internal-select');
    if (!select) return;

    select.innerHTML = '';
    state.catalog.items.forEach(function(item) {
      var opt = document.createElement('option');
      opt.value = item.slug || item.id;
      opt.textContent = '[' + item.type.toUpperCase() + '] ' + item.title;
      select.appendChild(opt);
    });
  }

  // =========================================================================
  // EXPORTAÇÕES & DOWNLOADS
  // =========================================================================

  function downloadJson(filename, obj) {
    var blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    downloadBlob(filename, blob);
  }

  function downloadText(filename, text) {
    var blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    downloadBlob(filename, blob);
  }

  function downloadBlob(filename, blob) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
  }

  // =========================================================================
  // TOAST HUD
  // =========================================================================

  function showToast(message, type) {
    var container = document.getElementById('toast-container');
    if (!container) return;

    var toast = document.createElement('div');
    toast.className = 'toast toast-' + (type || 'info');
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(function() {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(function() {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    }, 3500);
  }

  // =========================================================================
  // UTILITÁRIOS & HELPERS
  // =========================================================================

  function switchTab(tabId) {
    var navTabs = document.querySelectorAll('.nav-tab');
    var tabPanels = document.querySelectorAll('.tab-panel');

    navTabs.forEach(function(tab) {
      if (tab.dataset.tab === tabId) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    tabPanels.forEach(function(panel) {
      if (panel.id === 'panel-' + tabId) {
        panel.classList.add('active');
      } else {
        panel.classList.remove('active');
      }
    });
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function getYoutubeId(url) {
    if (!url) return null;
    var regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    var match = String(url).match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  }

  function getSpotifyEmbedUrl(url) {
    if (!url) return '';
    try {
      var parsed = new URL(url);
      var cleanPath = parsed.pathname.replace(/^\/+|\/+$/g, '');
      return 'https://open.spotify.com/embed/' + cleanPath + '?utm_source=generator&theme=0';
    } catch (e) {
      return url;
    }
  }

  // =========================================================================
  // BIND DE EVENTOS DA INTERFACE
  // =========================================================================

  function bindEvents() {
    // 1. Barra Superior (Workspace Bar)
    document.getElementById('btn-connect-dir').addEventListener('click', connectProjectDirectory);
    document.getElementById('btn-save-project').addEventListener('click', saveAllToProject);
    document.getElementById('btn-export-menu').addEventListener('click', function() {
      openModal('modal-export');
    });
    document.getElementById('btn-view-portal').addEventListener('click', async function() {
      await saveAllToProject();
      window.open('index.html', '_blank');
    });

    // 2. Abas do Studio
    document.querySelectorAll('.nav-tab').forEach(function(tab) {
      tab.addEventListener('click', function() {
        switchTab(tab.dataset.tab);
      });
    });

    // 3. Criação de Conteúdo na Barra Lateral
    document.getElementById('btn-create-text').addEventListener('click', function() { createNewItem('text'); });
    document.getElementById('btn-create-audio').addEventListener('click', function() { createNewItem('audio'); });
    document.getElementById('btn-create-video').addEventListener('click', function() { createNewItem('video'); });
    var btnCreateGame = document.getElementById('btn-create-game');
    if (btnCreateGame) btnCreateGame.addEventListener('click', function() { createNewItem('game'); });

    // 4. Busca e Filtros
    var searchInput = document.getElementById('filter-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function() {
        state.searchQuery = searchInput.value.trim();
        renderSidebarRecordsList();
      });
    }

    document.querySelectorAll('.filter-chips .chip').forEach(function(chip) {
      chip.addEventListener('click', function() {
        document.querySelectorAll('.filter-chips .chip').forEach(function(c) { c.classList.remove('active'); });
        chip.classList.add('active');
        state.activeFilter = chip.dataset.filter;
        renderSidebarRecordsList();
      });
    });

    // 5. Linha Mínima de Metadados de Texto
    var metaTitle = document.getElementById('meta-title');
    var metaStatus = document.getElementById('meta-status');
    var metaCover = document.getElementById('meta-cover');
    var metaSummary = document.getElementById('meta-summary');
    var uploadCoverBtn = document.getElementById('btn-upload-cover');
    var coverFileInput = document.getElementById('input-cover-file');

    if (metaTitle) metaTitle.addEventListener('input', updateTextLivePreview);
    if (metaStatus) {
      metaStatus.addEventListener('change', function() {
        var activeItem = state.catalog.items.find(function(i) { return i.id === state.activeItemId; });
        if (activeItem) {
          activeItem.status = metaStatus.value;
          renderSidebarRecordsList();
        }
        updateTextLivePreview();
      });
    }
    if (metaCover) {
      metaCover.addEventListener('change', function() {
        var activeItem = state.catalog.items.find(function(i) { return i.id === state.activeItemId; });
        if (activeItem) activeItem.coverImage = metaCover.value;
        updateTextLivePreview();
      });
    }
    if (metaSummary) metaSummary.addEventListener('input', updateTextLivePreview);

    var metaGameUrl = document.getElementById('meta-game-url');
    var metaGameCta = document.getElementById('meta-game-cta');
    var metaGameEmbed = document.getElementById('meta-game-embed');
    var metaGameHeavy = document.getElementById('meta-game-heavy');
    var metaGameLayout = document.getElementById('meta-game-layout');
    var metaGameWidth = document.getElementById('meta-game-width');
    var metaGameHeight = document.getElementById('meta-game-height');
    if (metaGameUrl) metaGameUrl.addEventListener('input', updateTextLivePreview);
    if (metaGameCta) metaGameCta.addEventListener('input', updateTextLivePreview);
    if (metaGameEmbed) metaGameEmbed.addEventListener('change', updateTextLivePreview);
    if (metaGameHeavy) metaGameHeavy.addEventListener('change', updateTextLivePreview);
    if (metaGameLayout) {
      metaGameLayout.addEventListener('change', function() {
        var customGroup = document.getElementById('game-custom-size-group');
        if (customGroup) customGroup.classList.toggle('hidden', metaGameLayout.value !== 'custom');
        updateTextLivePreview();
      });
    }
    if (metaGameWidth) metaGameWidth.addEventListener('input', updateTextLivePreview);
    if (metaGameHeight) metaGameHeight.addEventListener('input', updateTextLivePreview);

    if (uploadCoverBtn && coverFileInput) {
      uploadCoverBtn.addEventListener('click', function() {
        coverFileInput.click();
      });
      coverFileInput.addEventListener('change', function(e) {
        if (e.target.files && e.target.files[0]) {
          handleImageUpload(e.target.files[0], true);
          e.target.value = '';
        }
      });
    }

    // 6. Barra de Ferramentas de Formatação
    document.querySelectorAll('[data-tool]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var tool = btn.dataset.tool;
        switch (tool) {
          case 'h1': formatSelection('# ', ''); break;
          case 'h2': formatSelection('## ', ''); break;
          case 'bold': formatSelection('**', '**'); break;
          case 'italic': formatSelection('*', '*'); break;
          case 'quote': formatSelection('> ', ''); break;
          case 'list': formatSelection('* ', ''); break;
          case 'divider': insertTextAtCursor('\n\n---\n\n'); break;
        }
      });
    });

    document.getElementById('btn-open-link-modal').addEventListener('click', function() {
      openModal('modal-link');
    });

    document.getElementById('btn-open-image-modal').addEventListener('click', function() {
      openModal('modal-image');
    });

    var btnInsertGameShortcode = document.getElementById('btn-insert-game-shortcode');
    if (btnInsertGameShortcode) {
      btnInsertGameShortcode.addEventListener('click', function() {
        var urlInput = document.getElementById('meta-game-url');
        var layoutInput = document.getElementById('meta-game-layout');
        var ctaInput = document.getElementById('meta-game-cta');
        var titleInput = document.getElementById('meta-title');
        var heavyInput = document.getElementById('meta-game-heavy');

        var defaultUrl = (urlInput && urlInput.value.trim()) ? urlInput.value.trim() : '';
        var targetUrl = prompt('URL do jogo ou demo para incorporar neste ponto do texto:', defaultUrl);
        if (!targetUrl || !targetUrl.trim()) return;

        var chosenLayout = prompt('Formato da área (portrait, landscape, square ou wide):', (layoutInput && layoutInput.value) ? layoutInput.value : 'portrait');
        if (!chosenLayout) chosenLayout = 'portrait';

        var parts = [targetUrl.trim(), 'layout=' + chosenLayout.trim()];
        if (titleInput && titleInput.value.trim()) parts.push('title=' + titleInput.value.trim());
        if (ctaInput && ctaInput.value.trim()) parts.push('cta=' + ctaInput.value.trim());
        if (heavyInput && heavyInput.checked) parts.push('heavy=true');

        insertTextAtCursor('\n\n[game:' + parts.join(' | ') + ']\n\n');
        updateTextLivePreview();
        showToast('Embed de jogo inserido no cursor', 'success');
      });
    }

    document.getElementById('btn-open-convert-modal').addEventListener('click', function() {
      openModal('modal-convert');
    });

    document.getElementById('btn-dictate-in-editor').addEventListener('click', toggleEditorCursorVoice);

    // 7. Textarea Markdown
    var mdInput = document.getElementById('markdown-input');
    if (mdInput) {
      mdInput.addEventListener('input', function() {
        markDirty(true);
        updateEditorMetrics(mdInput.value);
        updateTextLivePreview();
      });

      // Paste image directly from clipboard (Ctrl+V / Print Screen)
      mdInput.addEventListener('paste', function(e) {
        var clip = e.clipboardData || window.clipboardData;
        if (!clip || !clip.items) return;
        for (var i = 0; i < clip.items.length; i++) {
          var item = clip.items[i];
          if (item && item.kind === 'file' && item.type && item.type.indexOf('image/') === 0) {
            e.preventDefault();
            var imgFile = item.getAsFile();
            if (imgFile) handleEditorImagePaste(imgFile);
            return;
          }
        }
      });

      // Drag & Drop image directly onto the Markdown editor
      mdInput.addEventListener('dragover', function(e) {
        if (e.dataTransfer && Array.from(e.dataTransfer.types || []).indexOf('Files') !== -1) {
          e.preventDefault();
          mdInput.classList.add('is-drop-target');
        }
      });
      mdInput.addEventListener('dragleave', function() {
        mdInput.classList.remove('is-drop-target');
      });
      mdInput.addEventListener('drop', function(e) {
        mdInput.classList.remove('is-drop-target');
        if (!e.dataTransfer || !e.dataTransfer.files || e.dataTransfer.files.length === 0) return;
        var file = e.dataTransfer.files[0];
        if (file && file.type && file.type.indexOf('image/') === 0) {
          e.preventDefault();
          handleEditorImagePaste(file);
        }
      });
    }

    // Progressive Disclosure Toggle for Left Sidebar (Focus Mode)
    var btnToggleSidebar = document.getElementById('btn-toggle-sidebar');
    var contentWorkspace = document.querySelector('.content-workspace');
    function setSidebarCollapsed(collapsed) {
      if (!contentWorkspace) return;
      contentWorkspace.classList.toggle('sidebar-collapsed', !!collapsed);
      if (btnToggleSidebar) {
        btnToggleSidebar.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        btnToggleSidebar.setAttribute('title', collapsed ? 'Mostrar menu lateral (Ctrl+B)' : 'Ocultar menu lateral (Ctrl+B)');
        btnToggleSidebar.classList.toggle('is-collapsed', !!collapsed);
      }
      try {
        localStorage.setItem('ee_studio_sidebar_collapsed', collapsed ? '1' : '0');
      } catch (e) {}
    }
    if (btnToggleSidebar && contentWorkspace) {
      try {
        if (localStorage.getItem('ee_studio_sidebar_collapsed') === '1') {
          setSidebarCollapsed(true);
        }
      } catch (e) {}
      btnToggleSidebar.addEventListener('click', function() {
        setSidebarCollapsed(!contentWorkspace.classList.contains('sidebar-collapsed'));
      });
      document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
          var contentPanel = document.getElementById('panel-content');
          if (contentPanel && contentPanel.classList.contains('active')) {
            e.preventDefault();
            setSidebarCollapsed(!contentWorkspace.classList.contains('sidebar-collapsed'));
          }
        }
      });
    }

    // Progressive Disclosure Toggle for Metadata Details Drawer
    var btnToggleDetails = document.getElementById('btn-toggle-editor-details');
    var detailsDrawer = document.getElementById('editor-details-drawer');
    var detailsLabel = document.getElementById('btn-details-label');
    if (btnToggleDetails && detailsDrawer) {
      btnToggleDetails.addEventListener('click', function() {
        var isHidden = detailsDrawer.classList.toggle('hidden');
        btnToggleDetails.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
        if (detailsLabel) detailsLabel.textContent = isHidden ? 'Detalhes' : 'Ocultar';
      });
    }

    // Resizable Split-Pane (Editor vs Preview)
    var splitPaneEl = document.getElementById('editor-split-pane');
    var splitResizerEl = document.getElementById('split-pane-resizer');
    if (splitPaneEl && splitResizerEl) {
      var SPLIT_STORAGE_KEY = 'ee_studio_split_pct';
      var MIN_SPLIT_PCT = 20;
      var MAX_SPLIT_PCT = 88;
      var MIN_EDITOR_PX = 220;
      var MIN_PREVIEW_PX = 140;
      var currentSplitPct = 50;

      function applySplitPct(pct, persist) {
        var clamped = Math.max(MIN_SPLIT_PCT, Math.min(MAX_SPLIT_PCT, pct));
        currentSplitPct = Math.round(clamped * 100) / 100;
        splitPaneEl.style.setProperty('--editor-pane-pct', currentSplitPct + '%');
        splitResizerEl.setAttribute('aria-valuenow', String(Math.round(currentSplitPct)));
        if (persist) {
          try {
            localStorage.setItem(SPLIT_STORAGE_KEY, String(currentSplitPct));
          } catch (e) {}
        }
      }

      try {
        var savedSplit = parseFloat(localStorage.getItem(SPLIT_STORAGE_KEY));
        if (!isNaN(savedSplit) && savedSplit >= MIN_SPLIT_PCT && savedSplit <= MAX_SPLIT_PCT) {
          applySplitPct(savedSplit, false);
        }
      } catch (e) {}

      var isDraggingSplit = false;
      var activePointerId = null;

      function updateSplitFromClientX(clientX) {
        var rect = splitPaneEl.getBoundingClientRect();
        var resizerWidth = splitResizerEl.getBoundingClientRect().width || 6;
        var availableWidth = rect.width - resizerWidth;
        if (availableWidth <= 0) return;

        var rawPx = clientX - rect.left - (resizerWidth / 2);
        var minPx = Math.max(MIN_EDITOR_PX, (MIN_SPLIT_PCT / 100) * availableWidth);
        var maxPx = Math.min(availableWidth - MIN_PREVIEW_PX, (MAX_SPLIT_PCT / 100) * availableWidth);
        if (maxPx < minPx) maxPx = minPx;

        var clampedPx = Math.max(minPx, Math.min(maxPx, rawPx));
        var pct = (clampedPx / rect.width) * 100;
        applySplitPct(pct, false);
      }

      function stopSplitDrag() {
        if (!isDraggingSplit) return;
        isDraggingSplit = false;
        activePointerId = null;
        splitResizerEl.classList.remove('is-dragging');
        splitPaneEl.classList.remove('is-resizing');
        document.body.classList.remove('is-resizing-split');
        applySplitPct(currentSplitPct, true);
      }

      splitResizerEl.addEventListener('pointerdown', function(e) {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        e.preventDefault();
        isDraggingSplit = true;
        activePointerId = e.pointerId;
        splitResizerEl.classList.add('is-dragging');
        splitPaneEl.classList.add('is-resizing');
        document.body.classList.add('is-resizing-split');
        if (splitResizerEl.setPointerCapture) {
          try { splitResizerEl.setPointerCapture(e.pointerId); } catch (err) {}
        }
        updateSplitFromClientX(e.clientX);
      });

      splitResizerEl.addEventListener('pointermove', function(e) {
        if (!isDraggingSplit || (activePointerId !== null && e.pointerId !== activePointerId)) return;
        updateSplitFromClientX(e.clientX);
      });

      splitResizerEl.addEventListener('pointerup', stopSplitDrag);
      splitResizerEl.addEventListener('pointercancel', stopSplitDrag);
      window.addEventListener('blur', stopSplitDrag);

      splitResizerEl.addEventListener('dblclick', function() {
        applySplitPct(50, true);
      });

      splitResizerEl.addEventListener('keydown', function(e) {
        var step = e.shiftKey ? 5 : 2;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          applySplitPct(currentSplitPct - step, true);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          applySplitPct(currentSplitPct + step, true);
        } else if (e.key === 'Home' || e.key === 'Enter') {
          e.preventDefault();
          applySplitPct(50, true);
        }
      });
    }

    ['meta-title', 'meta-status', 'meta-is-draft', 'meta-cover', 'meta-summary', 'meta-category', 'meta-saga', 'meta-tags', 'meta-related', 'meta-game-platform', 'meta-game-status-spec', 'meta-game-version', 'meta-game-controls'].forEach(function(fid) {
      var fel = document.getElementById(fid);
      if (fel) {
        fel.addEventListener('input', function() { markDirty(true); });
        fel.addEventListener('change', function() { markDirty(true); });
      }
    });
    var metaIsDraftEl = document.getElementById('meta-is-draft');
    if (metaIsDraftEl) {
      metaIsDraftEl.addEventListener('change', function() {
        var activeItem = state.catalog.items.find(function(i) { return i.id === state.activeItemId; });
        if (activeItem) activeItem.isDraft = !!metaIsDraftEl.checked;
        renderSidebarRecordsList();
        updateTextLivePreview();
      });
    }

    window.addEventListener('beforeunload', function(e) {
      if (state.hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    });

    // 8. Alternância de Modo de Prévia (Reader vs Card)
    var btnPrevReader = document.getElementById('btn-preview-mode-reader');
    var btnPrevCard = document.getElementById('btn-preview-mode-card');

    if (btnPrevReader && btnPrevCard) {
      btnPrevReader.addEventListener('click', function() {
        btnPrevReader.classList.add('active');
        btnPrevCard.classList.remove('active');
        state.previewMode = 'reader';
        updateTextLivePreview();
      });

      btnPrevCard.addEventListener('click', function() {
        btnPrevCard.classList.add('active');
        btnPrevReader.classList.remove('active');
        state.previewMode = 'card';
        updateTextLivePreview();
      });
    }

    // 9. Formulário de Mídia (Áudio / Vídeo)
    var mediaUrl = document.getElementById('media-url');
    var mediaTitle = document.getElementById('media-title');
    var mediaStatus = document.getElementById('media-status');
    var mediaSummary = document.getElementById('media-summary');

    if (mediaUrl) {
      mediaUrl.addEventListener('input', function() {
        var val = mediaUrl.value.trim();
        var item = state.catalog.items.find(function(i) { return i.id === state.activeItemId; });
        if (item) {
          if (/spotify\.com/i.test(val)) {
            item.type = 'audio';
            item.category = 'Transmissões Sonoras';
            var badge = document.getElementById('media-form-type-badge');
            if (badge) {
              badge.textContent = 'ÁUDIO';
              badge.className = 'badge badge-amber';
            }
          } else if (/youtu(be|\.be)/i.test(val)) {
            item.type = 'video';
            item.category = 'Registros Visuais';
            var badgeV = document.getElementById('media-form-type-badge');
            if (badgeV) {
              badgeV.textContent = 'VÍDEO';
              badgeV.className = 'badge badge-cyan';
            }
          }
        }
        updateMediaLivePreview();
      });
    }

    if (mediaTitle) mediaTitle.addEventListener('input', updateMediaLivePreview);
    if (mediaStatus) {
      mediaStatus.addEventListener('change', function() {
        var activeItem = state.catalog.items.find(function(i) { return i.id === state.activeItemId; });
        if (activeItem) {
          activeItem.status = mediaStatus.value;
          markDirty(true);
          renderSidebarRecordsList();
        }
        updateMediaLivePreview();
      });
    }
    if (mediaSummary) mediaSummary.addEventListener('input', updateMediaLivePreview);

    // 10. Aba de Anotações & Voz
    document.getElementById('btn-toggle-main-voice').addEventListener('click', toggleMainVoiceRecording);

    document.getElementById('btn-clear-transcript').addEventListener('click', function() {
      document.getElementById('voice-transcript-output').value = '';
      document.getElementById('voice-interim-text').textContent = '';
    });

    document.getElementById('btn-save-as-note').addEventListener('click', function() {
      var text = document.getElementById('voice-transcript-output').value.trim();
      if (!text) {
        showToast('Nenhum texto transcrito para arquivar.', 'warning');
        return;
      }
      var newNote = {
        id: 'note-' + Date.now(),
        title: 'Nota de Voz ' + new Date().toLocaleDateString('pt-BR'),
        category: 'Crônicas & Sagas',
        tags: ['Voz', 'Lore'],
        content: text,
        createdAt: new Date().toISOString().slice(0, 10)
      };
      state.catalog.notes = state.catalog.notes || [];
      state.catalog.notes.unshift(newNote);
      renderNotesGrid();
      document.getElementById('voice-transcript-output').value = '';
      showToast('Anotação arquivada em catalog.notes', 'success');
    });

    document.getElementById('btn-create-story-from-voice').addEventListener('click', function() {
      var text = document.getElementById('voice-transcript-output').value.trim();
      if (!text) {
        showToast('Nenhum texto transcrito para criar texto.', 'warning');
        return;
      }
      createStoryFromNote({
        title: 'Novo Texto (Voz)',
        content: text,
        category: 'Crônicas & Sagas'
      });
      document.getElementById('voice-transcript-output').value = '';
    });

    document.getElementById('btn-new-note').addEventListener('click', function() {
      var title = prompt('Título da Anotação:');
      if (!title) return;
      var content = prompt('Conteúdo da Anotação:');
      if (!content) return;

      var newNote = {
        id: 'note-' + Date.now(),
        title: title,
        category: 'Crônicas & Sagas',
        tags: [],
        content: content,
        createdAt: new Date().toISOString().slice(0, 10)
      };
      state.catalog.notes = state.catalog.notes || [];
      state.catalog.notes.unshift(newNote);
      renderNotesGrid();
      showToast('Nova anotação salva', 'success');
    });

    // 11. Presets e Visual
    document.querySelectorAll('.preset-card').forEach(function(card) {
      card.addEventListener('click', function() {
        applyPreset(card.dataset.preset);
      });
    });

    var colorPickers = [
      'color-accentPrimary', 'color-accentSecondary',
      'color-bgPrimary', 'color-textPrimary', 'color-matrixGlow'
    ];
    colorPickers.forEach(function(id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', function() {
          var valLabel = document.getElementById(id.replace('color-', 'val-'));
          if (valLabel) valLabel.textContent = el.value;
          collectThemeFromInputs();
        });
      }
    });

    var typoReading = document.getElementById('typo-reading');
    if (typoReading) typoReading.addEventListener('change', collectThemeFromInputs);

    var typoSize = document.getElementById('typo-size');
    if (typoSize) {
      typoSize.addEventListener('input', function() {
        document.getElementById('val-baseSize').textContent = typoSize.value + 'px';
        collectThemeFromInputs();
      });
    }

    var cosmosInputs = [
      { id: 'cosmos-stars', valId: 'val-starCount', unit: '' },
      { id: 'cosmos-streams', valId: 'val-streamCount', unit: '' },
      { id: 'cosmos-speed', valId: 'val-speed', unit: '' },
      { id: 'cosmos-nebula', valId: 'val-nebula', unit: '' },
      { id: 'cosmos-matrix', valId: 'val-matrix', unit: '' }
    ];
    cosmosInputs.forEach(function(item) {
      var el = document.getElementById(item.id);
      if (el) {
        el.addEventListener('input', function() {
          document.getElementById(item.valId).textContent = el.value + item.unit;
          collectThemeFromInputs();
        });
      }
    });

    var pauseOnReading = document.getElementById('cosmos-pauseOnReading');
    if (pauseOnReading) pauseOnReading.addEventListener('change', collectThemeFromInputs);

    document.getElementById('btn-apply-theme').addEventListener('click', async function() {
      collectThemeFromInputs();
      await saveAllToProject();
      showToast('Visual aplicado e salvo no projeto', 'success');
    });

    document.getElementById('btn-reset-theme').addEventListener('click', function() {
      applyPreset('matrioshka-amber');
    });

    // 12. Modais - Fechamento
    document.querySelectorAll('[data-close-modal]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        closeModal(btn.dataset.closeModal);
      });
    });

    // Modal de Links - Sub-Abas
    var modalTabs = document.querySelectorAll('#modal-link .modal-tab');
    modalTabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        modalTabs.forEach(function(t) { t.classList.remove('active'); });
        tab.classList.add('active');
        document.querySelectorAll('#modal-link .subtab-content').forEach(function(c) { c.classList.remove('active'); });
        var target = document.getElementById('subtab-' + tab.dataset.subtab);
        if (target) target.classList.add('active');
      });
    });

    document.getElementById('btn-insert-link-confirm').addEventListener('click', function() {
      var activeSubtab = document.querySelector('#modal-link .modal-tab.active').dataset.subtab;
      if (activeSubtab === 'internal') {
        var slug = document.getElementById('link-internal-select').value;
        var text = document.getElementById('link-internal-text').value.trim() || 'Ver registro';
        insertTextAtCursor('[' + text + '](#' + slug + ')');
      } else if (activeSubtab === 'external') {
        var url = document.getElementById('link-external-url').value.trim() || 'https://';
        var extText = document.getElementById('link-external-text').value.trim() || 'Link';
        insertTextAtCursor('[' + extText + '](' + url + ')');
      } else if (activeSubtab === 'embed') {
        var embedUrl = document.getElementById('link-embed-url').value.trim();
        if (embedUrl) {
          if (/spotify\.com/i.test(embedUrl)) {
            var spotSrc = getSpotifyEmbedUrl(embedUrl);
            insertTextAtCursor('\n\n<iframe src="' + spotSrc + '" width="100%" height="152" allow="encrypted-media"></iframe>\n\n');
          } else if (/youtu(be|\.be)/i.test(embedUrl)) {
            var yt = getYoutubeId(embedUrl);
            if (yt) {
              insertTextAtCursor('\n\n<iframe src="https://www.youtube.com/embed/' + yt + '?rel=0" width="100%" height="315" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>\n\n');
            }
          }
        }
      }
      closeModal('modal-link');
      showToast('Link inserido no texto', 'success');
    });

    // Modal de Imagem
    var galleryUpload = document.getElementById('gallery-file-upload');
    if (galleryUpload) {
      galleryUpload.addEventListener('change', function(e) {
        if (e.target.files && e.target.files[0]) {
          handleImageUpload(e.target.files[0], false);
          e.target.value = '';
        }
      });
    }

    document.getElementById('btn-insert-image-confirm').addEventListener('click', function() {
      var path = document.getElementById('img-selected-path').value;
      var alt = document.getElementById('img-alt-text').value.trim();
      var width = document.getElementById('img-width-select').value;

      var tag = '<img src="' + path + '" alt="' + alt + '" width="' + width + '"/>';
      insertTextAtCursor('\n\n' + tag + '\n\n');
      closeModal('modal-image');
      showToast('Imagem inserida no texto', 'success');
    });

    // Modal Colar HTML
    document.getElementById('btn-convert-confirm-cursor').addEventListener('click', function() {
      var raw = document.getElementById('convert-input').value;
      var cleanMd = convertHtmlToCleanMarkdown(raw);
      insertTextAtCursor(cleanMd);
      closeModal('modal-convert');
      showToast('HTML convertido e inserido no cursor', 'success');
    });

    document.getElementById('btn-convert-confirm-replace').addEventListener('click', function() {
      if (confirm('Deseja substituir todo o texto do editor?')) {
        var raw = document.getElementById('convert-input').value;
        var cleanMd = convertHtmlToCleanMarkdown(raw);
        var input = document.getElementById('markdown-input');
        if (input) {
          input.value = cleanMd;
          updateEditorMetrics(cleanMd);
          updateTextLivePreview();
        }
        closeModal('modal-convert');
        showToast('Texto do editor substituído', 'success');
      }
    });

    // Modal de Exportações
    document.getElementById('btn-download-catalog').addEventListener('click', function() {
      downloadJson('catalog.json', state.catalog);
    });

    document.getElementById('btn-download-theme').addEventListener('click', function() {
      downloadJson('theme.json', state.theme);
    });

    document.getElementById('btn-download-active-md').addEventListener('click', function() {
      var item = state.catalog.items.find(function(i) { return i.id === state.activeItemId; });
      if (item && item.type === 'text') {
        var content = state.markdownFiles[item.file] || '';
        var filename = (item.file || 'story.md').replace(/^texts\//, '');
        downloadText(filename, content);
      } else {
        showToast('Nenhum texto ativo selecionado para baixar.', 'warning');
      }
    });

    document.getElementById('btn-download-legacy').addEventListener('click', function() {
      var publishedTexts = ["intro.md"];
      state.catalog.items.forEach(function(item) {
        if (item.type === 'text' && item.status === 'published' && item.file) {
          var rawName = item.file.replace(/^texts\//, '');
          if (publishedTexts.indexOf(rawName) === -1) publishedTexts.push(rawName);
        }
      });
      downloadJson('texts.json', publishedTexts);

      var publishedMedia = [];
      state.catalog.items.forEach(function(item) {
        if ((item.type === 'video' || item.type === 'audio') && item.status === 'published') {
          publishedMedia.push({ type: item.type, title: item.title, url: item.url });
        }
      });
      downloadJson('media.json', publishedMedia);
    });

    document.getElementById('btn-download-bundle').addEventListener('click', function() {
      var bundle = {
        catalog: state.catalog,
        theme: state.theme,
        markdownFiles: state.markdownFiles,
        timestamp: new Date().toISOString()
      };
      downloadJson('ee_studio_backup_bundle.json', bundle);
    });
  }

})();
