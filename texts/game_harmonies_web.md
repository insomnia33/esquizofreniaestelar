# HarmoniesWeb — Adaptação Solo no Navegador

> *Status atual: Versão solo em finalização — publicação no GitHub em breve.*

## Visão Geral

**HarmoniesWeb** é uma adaptação digital **100% client-side** do modo solo do jogo de tabuleiro *Harmonies*. O objetivo é construir paisagens tridimensionais sobre um tabuleiro hexagonal de **23 espaços**, posicionando peças de Água, Montanha, Tronco, Copa, Campo e Construção para formar habitats e atrair animais — com **drag-and-drop fluido**, motor puro e **seeds reproduzíveis**.

<img src="images/harmonies_web_gameplay.webp" alt="HarmoniesWeb — Mesa completa durante a partida solo" width="640"/>

## Principais Funcionalidades

* **Arquitetura Zero-Build:** construído em JavaScript modular nativo (ES Modules), sem bundler e sem backend obrigatório — pronto para rodar direto no navegador.
* **Lógica Pura & Seeds Reproduzíveis:** PRNG determinístico (`mulberry32`), grade hexagonal *flat-top* (`5-4-5-4-5`), validação automática de empilhamento e detecção de padrões nas **6 rotações** sem espelhamento (incluindo *wildcard* de Construção).
* **Pontuação Automática ao Vivo:** cálculo em tempo real para Árvores, Montanhas, Campos, Rios (Lado A) ou Ilhas (Lado B), Construções, Animais e suporte aos **Espíritos da Natureza**.
* **Glossário, Ranking & Regras Integrados:** consulte tokens, regras de pontuação em Sóis e as **42 cartas de animais** (32 base + 10 extras) e **12 espíritos** sem sair da partida, com zoom em alta resolução.

## Galeria — Zoom de Cartas & Glossário

<img src="images/harmonies_web_card_zoom.webp" alt="HarmoniesWeb — Zoom em alta resolução da carta Camelo" width="640"/>

<img src="images/harmonies_web_glossary_tokens.webp" alt="HarmoniesWeb — Glossário de Tokens, Pontuação e Classificação Solo em Sóis" width="640"/>

<img src="images/harmonies_web_glossary_animals.webp" alt="HarmoniesWeb — Glossário de Animais com Base (32) e Pacote Extra (10)" width="640"/>

## Jogar Agora

<div style="margin:1.25rem 0;padding:1.25rem 1.4rem;border:1px dashed rgba(0,240,255,0.4);border-left:3px solid #e6a817;background:rgba(8,16,30,0.72);border-radius:6px;">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.45rem;">
    <span style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;letter-spacing:0.12em;color:#00f0ff;text-transform:uppercase;">◈ TERMINAL DE JOGO · EMBED PREPARADO</span>
    <span style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;letter-spacing:0.08em;color:#fde68a;border:1px solid rgba(230,168,23,0.45);padding:0.18rem 0.5rem;border-radius:3px;">EM BREVE NO GITHUB</span>
  </div>
  <p style="margin:0;color:#cbd5e1;font-size:0.95rem;line-height:1.55;">Espaço reservado para incorporar a versão jogável de <strong>HarmoniesWeb</strong> diretamente aqui assim que o repositório for publicado.</p>
</div>

<!--
Quando publicar no GitHub, substitua o bloco acima por:
[game:https://insomnia33.github.io/HarmoniesWeb/ | layout=wide | title=HarmoniesWeb — Modo Solo | cta=JOGAR AGORA]
-->
