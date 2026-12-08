# Ajuste de cores – nova identidade visual Agile Brazil 2026

Este pacote aplica um conjunto restrito de mudanças de cor no frontend Angular (`frontend/src`).
As cores das trilhas da programação **não** mudam.

Arquivos deste pacote:
- `cores-id-2026.patch` – diff pronto para aplicar (16 arquivos, só em `frontend/src`).
- `INSTRUCOES-CORES.md` – este arquivo.

## O que muda

| Item | Antes | Depois |
|---|---|---|
| Azul global: banners (home, inscrição, inclusão), horários e palcos da programação, cabeçalho e cards da Arena Comunidades, botões do painel admin (`/atualizar-programacao`), tag `#tecnologia` | `#063676`, `#00008b`, `#004AAD` | `#2F1CE8` |
| Keynotes na programação | verde `#147332` | `#2F1CE8` |
| Botões Dia 12 / Dia 13 | `#147332` (selecionado) / `#063676` | `#2F1CE8` (selecionado) / `#010E9B` |
| Botão "propostas" do popup (home, comunidades, rodapé) | `#f7a600`, hover `#e09600`, texto preto | `#2F1CE8`, hover `#010E9B`, texto branco |
| Balão ao passar o mouse na comunidade (`/comunidades`) | `#f2a65d` | fundo `#27D367`, texto `#010E9B` |
| Links do header e do menu lateral | brancos, sem hover | continuam brancos; hover e página atual em `#27D367` |
| Azul escuro do site: fundo do header, menu lateral e rodapé, `.button.primary`, `--primary`, títulos de seção, ícones sociais, borda no Código de Conduta | `#010E9B` (e `#010E9B87`) | `#2F1CE8` (e `#2F1CE887`) |

As cores ficam centralizadas em variáveis CSS, que o patch cria no `:root` de `frontend/src/styles.css`:

```css
--ab-azul: #2F1CE8;
--ab-verde: #27D367;
--ab-azul-escuro: #010E9B;
```

`--ab-azul-escuro` (`#010E9B`) fica em só três pontos, para diferenciar estados:
- o botão do dia não selecionado na programação;
- o hover do botão "propostas";
- o texto do balão de comunidade.

## Como aplicar no seu branch

1. Coloque `cores-id-2026.patch` na raiz do repositório (`agilebrazil-site-2026/`).
2. Confira se o patch aplica sem conflito:
   ```bash
   git apply --check cores-id-2026.patch
   ```
3. Se a conferência não mostrar erros, aplique:
   ```bash
   git apply cores-id-2026.patch
   ```
   Se der conflito, porque o seu branch mexeu nos mesmos trechos, aplique o que for possível e veja os pedaços rejeitados nos arquivos `.rej`:
   ```bash
   git apply --3way cores-id-2026.patch   # ou: git apply --reject cores-id-2026.patch
   ```
   Depois resolva à mão seguindo a seção "Aplicação manual".
4. Rode o build:
   ```bash
   cd frontend && npx ng build
   ```
   Os avisos de tamanho (limite de 6 kB) em `program.component.scss` e `speaker.component.scss` já existiam antes; não são erro.

## Aplicação manual (se o patch não aplicar)

1. **`frontend/src/styles.css`**: no início do bloco `:root`, acrescente as três variáveis mostradas acima.
2. **Banners**: em `app/home/home.component.html`, `app/ticket/ticket.component.html` e `app/inclusion/inclusion.component.html`, troque `background-color: #00008b;` por `background-color: var(--ab-azul);`.
3. **`app/alter-program/alter-program.component.html`**: troque `'#063676'` por `'var(--ab-azul)'` (2 ocorrências).
4. **`app/program/program.component.scss` e `app/speaker/speaker.component.scss`**: faça as mesmas três mudanças nos dois arquivos.
   - `$trilha-metrica: #004AAD;` → `$trilha-metrica: var(--ab-azul);`
   - `$default: #063676;` → `$default: var(--ab-azul);`
   - Dentro de `&.keynote { ... }`, troque `background-color: $trilha-raizes !important;` por `background-color: $default !important;`.
   - **Não** altere `$trilha-raizes`, `$trilha-lideranca`, `$trilha-cliente`, `$trilha-futuro` nem `$trilha-executivo`.
5. **Tag `#tecnologia`**: em `app/program/program.component.scss` e `app/community/community.component.scss`, dentro de `.hastag-speakers.tecnologia`, troque `#004AAD` por `var(--ab-azul)`.
6. **`app/program/program.component.html`**:
   - Botões de dia: troque `currentDay === 12 ? '#147332' : '#063676'` por `currentDay === 12 ? 'var(--ab-azul)' : 'var(--ab-azul-escuro)'`, e faça o mesmo para o dia 13.
   - Arena Comunidades: troque as outras ocorrências de `#063676` por `var(--ab-azul)`.
7. **Botão "propostas"**: em `app/home/home.component.scss`, `app/community/community.component.scss` e `app/footer/footer.component.scss`, dentro de `.popup-actions .btn-proposals`:
   - `background: #f7a600;` → `background: var(--ab-azul);`
   - `color: #000 !important;` → `color: #fff !important;`
   - No `&:hover`: `background: #e09600;` → `background: var(--ab-azul-escuro);`
   - No `&:hover`: `rgba(247, 166, 0, 0.3)` → `rgba(47, 28, 232, 0.3)`
8. **`app/community/community.component.scss`**: em `.image-keynotes:hover .text-comunidade-flow`, troque `background-color: #f2a65d;` por:
   ```scss
   background-color: var(--ab-verde);
   color: var(--ab-azul-escuro);
   ```
9. **`app/nav-menu/nav-menu.component.html`**: nos 4 links da `.nav-bar` (Inscrição, Programação, Palestrantes, Comunidades), acrescente `routerLinkActive="active"`, por exemplo:
   ```html
   <li><a routerLink="/programa" routerLinkActive="active">Programação</a></li>
   ```
10. **`app/nav-menu/nav-menu.component.scss`**: substitua o bloco `.nav-panel a, .nav-bar a { ... }` por:
    ```scss
    .nav-panel a, .nav-bar a {
        color: #FFFFFF;
        text-decoration: none;
        font-weight: 500;
        transition: color .2s ease-in-out
    }

    .nav-panel a:hover, .nav-bar a:hover,
    .nav-panel a.active, .nav-bar a.active {
        color: var(--ab-verde);
    }
    ```

11. **Trocar `#010E9B` por `#2F1CE8` no resto do site**:
    - `frontend/src/styles.css`: `--primary: #010E9B;` → `--primary: var(--ab-azul);`. No `.button.primary`, `background-color: #010E9B;` → `background-color: var(--ab-azul);`. Mantenha `--ab-azul-escuro: #010E9B;`.
    - Troque `#010E9B;` por `var(--ab-azul);` nestes arquivos de `app/`:
      - `app.component.css` (fundo do header);
      - `nav-menu/nav-menu.component.scss` (menu lateral);
      - `footer/footer.component.scss` (4 ocorrências);
      - `ticket/ticket.component.scss`;
      - `home/home.component.scss` (3 ocorrências);
      - `community/community.component.scss`, `program/program.component.scss` e `speaker/speaker.component.scss` (2 ocorrências em cada).
    - `app/code-of-conduct/code-of-conduct.component.scss`: `#010E9B87` → `#2F1CE887`.

## Como conferir

- Nenhuma cor antiga deve sobrar. Este comando não deve retornar nada:
  ```bash
  grep -rniE "#(063676|00008b|004aad|f7a600|e09600|f2a65d)" frontend/src
  ```
  E este deve listar só a definição `--ab-azul-escuro: #010E9B;` em `styles.css`:
  ```bash
  grep -rni "010e9b" frontend/src
  ```
- `/2026/programa`:
  - horários, palcos, keynotes e Arena Comunidades em `#2F1CE8`;
  - dia selecionado em `#2F1CE8` e o outro em `#010E9B`;
  - trilhas com as cores de antes (verde escuro, verde, azul claro e laranja).
- O fundo do header, do menu lateral e do rodapé fica `#2F1CE8`.
- No header, o link da página atual fica verde, e os outros ficam verdes ao passar o mouse.
- Na home, o botão "propostas" do popup fica azul `#2F1CE8` com texto branco.
