# Zukan — Enciclopédia Cobblemon & Pixelmon

Portal estático (HTML, CSS e JavaScript puro, sem necessidade de build) com:

- **Pokédex completa (Gerações 1–9)** via PokéAPI v2, com modo Shiny, cries e guias de spawn/evolução para **Cobblemon** e **Pixelmon** (com alternador global `Ambos / Cobble / Pixel`).
- **Wiki de Itens & Crafting** com 59 verbetes detalhados, receitas 3x3 e 155 sprites pixel-art em `assets/items/`.
- **Montador de Times Pro** com múltiplos times salvos, templates competitivos, editor de EVs/Natureza/Item/Golpes, importação/exportação no formato Pokémon Showdown e análise de fraquezas/cobertura.
- **Guias & Calculadoras** (Calculadora de Captura com ranking de Pokébolas, tabela de Naturezas e guia de EVs), **Comparador** e **Quiz**.

## Como rodar localmente

Por usar ES Modules (`type="module"`), abra através de um servidor HTTP local (não diretamente via `file://`):

```bash
python3 -m http.server 3000
```

Depois acesse `http://localhost:3000`.

## Como publicar no GitHub + GitHub Pages

1. Crie um repositório vazio no GitHub (ex.: `zukan-cobblemon-pixelmon`).
2. Dentro desta pasta, rode:

```bash
git init
git add .
git commit -m "Versão inicial do Zukan Cobblemon & Pixelmon"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/zukan-cobblemon-pixelmon.git
git push -u origin main
```

3. No repositório no GitHub, vá em **Settings → Pages → Build and deployment → Source: Deploy from a branch**, escolha `main` e `/ (root)`, e salve. Em ~1 minuto o site estará no ar.
