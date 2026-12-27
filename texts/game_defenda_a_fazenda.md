# Defenda a Fazenda — Mecha Co-op Base Defense

> *Status atual: Vertical Slice em desenvolvimento ativo (Godot 4.8 — GDScript & Blender PBR). Playtest público ainda não disponível.*

## Visão Geral

**Defenda a Fazenda** (título de trabalho) é um jogo **co-op isométrico de defesa de base** com elementos de *bullet-hell* legível e construção modular de mechas (*1 a 5 jogadores*), combinando o ritmo defensivo radial clássico (*Warcraft III*) com buildcrafting por peças (*Monster Hunter*) e estética industrial-agrícola em **cel-shading**.

A premissa coloca o esquadrão ao redor do **Celeiro Fortificado** e do **Reator da Redoma** — um perímetro hexagonal dividido em 6 setores externos e 6 comportas — enfrentando ondas crescentes de hordas insetídeas enquanto gerencia munição, torretas, drones e o *Courier* de suprimentos.

<img src="images/defenda_fazenda_key_art.webp" alt="Key Art — Defenda a Fazenda" width="640"/>

## Conceito Visual & Atmosfera

O projeto aposta em forte contraste cromático para manter legibilidade em combate intenso: mechas em tons quentes e industriais (oliva, laranja, cobre, aço) contra inimigos insetídeos frios e ácidos, com *telegraphs* claros e transição dinâmica entre dia ensolarado e tempestade noturna.

<img src="images/defenda_fazenda_dia.webp" alt="Concept Art — Fazenda durante o dia" width="640"/>

<img src="images/defenda_fazenda_noite.webp" alt="Concept Art — Cerco noturno com tempestade" width="640"/>

## Mapa Tático — 6 Setores & Redoma

O campo de batalha é um anel defensivo hexagonal radial (raio de ~95 m) que conecta 6 setores distintos diretamente às comportas da Redoma:

* **Pátio dos Silos (N)**, **Milharal Denso (NE)**, **Colina dos Moinhos (SE)**, **Canal de Irrigação (S)**, **Oficina / Ferro-Velho (SO)** e **Pasto Rochoso (NO)**.
* **Núcleo Central:** Celeiro Fortificado (5.000 HP base) e Reator da Redoma (alimenta o escudo perimetral, comportas e torretas energéticas).
* **Logística:** Anel interno do *Courier*, 4 baias de drones e hardpoints de torretas para contenção.

<img src="images/defenda_fazenda_mapa.webp" alt="Concept Art — Mapa tático dos 6 setores da fazenda" width="640"/>

## Mechas Modulares & Inimigos

Trocar uma única peça do mecha altera sua função tática (Tanque, Suporte, Dano ou builds híbridas), suas passivas e sua silhueta visual — sem obrigar reset de classe.

<img src="images/defenda_fazenda_mechas.webp" alt="Concept Art — Lineup de trajes e mechas agrícolas modulares" width="640"/>

<img src="images/defenda_fazenda_insetideos.webp" alt="Concept Art — Folha de inimigos insetídeos" width="640"/>

## Renders 3D — Pipeline Blender (Fase Inicial)

Os modelos e materiais PBR estão sendo desenvolvidos em Blender para exportação otimizada para Godot 4.8 (Mobile renderer), com foco em leitura limpa de silhueta em câmera isométrica.

<img src="images/defenda_fazenda_render_strider.webp" alt="Render 3D Blender — Mecha Strider" width="640"/>

<img src="images/defenda_fazenda_render_arquetipos.webp" alt="Render 3D Blender — Três arquétipos modulares" width="640"/>

## Estado Atual do Desenvolvimento

* **Engine:** Godot v4.8-stable (GDScript + shaders customizados + arquitetura data-driven em JSON).
* **Loop já implementado no Vertical Slice:** defesa radial, 5 Ultimates, combate corpo a corpo, Dash, draft Roguelite, extração e painel administrativo interno.
* **Próxima etapa:** Sprint de estabilização (pathfinding e separação de horda, oclusão de projéteis no Celeiro, pausa durante modais, otimização de *draw calls* para 90+ inimigos e refinamento de UX cross-platform).
