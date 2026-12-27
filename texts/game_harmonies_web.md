# HarmoniesWeb — Adaptação Solo no Navegador

> *Status atual: Versão solo jogável localmente (ES Modules nativos, zero build). Deploy público em Cloudflare Workers planejado.*

## Visão Geral

**HarmoniesWeb** é uma adaptação digital **100% client-side** do modo solo do jogo de tabuleiro *Harmonies*. O objetivo é construir paisagens tridimensionais sobre um tabuleiro hexagonal de **23 espaços**, posicionando peças de Água, Montanha, Tronco, Copa, Campo e Construção para formar habitats e atrair animais — tudo com **drag-and-drop fluido**, motor puro e imutável e **seeds reproduzíveis**.

<img src="images/harmonies_web_midgame.webp" alt="HarmoniesWeb — Partida solo em andamento no tema Board Game Arena (BGA)" width="640"/>

## Principais Funcionalidades

* **Arquitetura Zero-Build:** construído em JavaScript modular nativo (ES Modules), sem bundler e sem backend obrigatório — pronto para hospedagem estática no Cloudflare Workers.
* **Lógica Pura & Seeds Reproduzíveis:** PRNG determinístico (`mulberry32`), grade hexagonal *flat-top* (`5-4-5-4-5`), validação automática de empilhamento e detecção de padrões nas **6 rotações** sem espelhamento (incluindo *wildcard* de Construção).
* **Pontuação Automática ao Vivo:** cálculo em tempo real para Árvores, Montanhas, Campos, Rios (Lado A) ou Ilhas (Lado B), Construções, Animais e suporte às **10 Cartas de Espíritos da Natureza**.
* **Dois Temas Visuais Intercambiáveis:** alterne em tempo real entre o visual **Board Game Arena (BGA)** com sprites calibrados e o tema vetorial **Printables 2.5D**.

## Galeria — Mesa & Temas Visuais

<img src="images/harmonies_web_mesa.webp" alt="HarmoniesWeb — Mesa inicial com mercado de cartas, tabuleiro central e espírito ativo" width="640"/>

<img src="images/harmonies_web_25d.webp" alt="HarmoniesWeb — Mesmo estado de partida no tema vetorial Printables 2.5D" width="640"/>

## Estrutura Técnica

* **Dataset Auditado:** 120 peças na bolsa, 32 Cartas de Animais base e 10 Espíritos da Natureza extraídos via script Python/Pillow.
* **Ferramentas de Teste:** modo de debug integrado (`Config & Testes`) com seed fixa, coordenadas nos hexágonos, *auto-jogar 1 turno* e simulação completa até o fim da partida.
* **Testes Automatizados:** suíte própria (`tests/engine.test.js`) com **49 testes** cobrindo regras, rotações, pontuação e simulações solo completas.
