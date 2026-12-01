# Mostra de TCCs 2026 — Etec João Belarmino

Site estático para apresentar os oito Trabalhos de Conclusão de Curso do 3º ano de Desenvolvimento de Sistemas, organizados entre as Turmas A e B.

## Como visualizar

1. Extraia o ZIP mantendo a estrutura das pastas.
2. Abra `index.html` no navegador ou utilize o Live Server no VS Code.
3. O site não precisa de `npm install`, back-end ou banco de dados.

## Organização dos arquivos

```text
mostra_tccs_2026-main/
├── index.html
├── projeto.html
├── css/style.css
├── js/
│   ├── dados.js       # Dados das turmas, projetos e integrantes
│   └── app.js         # Renderização das páginas
└── assets/
    ├── img/
    │   ├── escola/
    │   ├── curso/
    │   ├── coordenacao/
    │   ├── orientador/
    │   └── projetos/  # Logos e fotos dos integrantes
    └── midia/
        ├── turma-a/   # Banners da Turma A
        └── turma-b/   # Banners e mídia da Turma B
```

## Projetos e endereços

Os dados dos projetos ficam em `js/dados.js`. Cada projeto possui um identificador próprio, uma turma e um professor orientador.

- Turma A: `coopera`, `eyesight`, `bevion`, `decibells`.
- Turma B: `lumi`, `homelink`, `condex`, `imobcontrol`.

Exemplo: `projeto.html?id=coopera`.

Os banners são exibidos nas páginas individuais e possuem link para download. Os vídeos são incorporados pelo YouTube. Para atualizar um vídeo, altere o campo `pitch` do projeto para o endereço de incorporação (`https://www.youtube.com/embed/ID`).

## Orientação

- Turma A: Prof. Emerson Rodrigo Baião.
- Turma B: Prof. Rubens Castaldelli Carlos.

A fotografia do professor Emerson aparece na seção de orientação da página inicial. O professor Rubens é apresentado pelo nome.

## Publicação

O projeto é estático e a Vercel está conectada ao repositório GitHub. Atualize os arquivos necessários na branch `main`; a Vercel gerará uma nova publicação automaticamente.

## Privacidade

O site apresenta nomes, fotografias e e-mails dos integrantes. Antes da divulgação pública, confirme com os participantes e com a escola as autorizações para publicação desses dados, especialmente quando houver menores de idade.
