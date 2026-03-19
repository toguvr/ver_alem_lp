# Ver Além

Site institucional premium reconstruído em `Next.js 16`, `TypeScript` e `Tailwind CSS 4`, com foco em SEO técnico, performance, autoridade de marca e conversão.

## Stack

- `Next.js` App Router
- `TypeScript`
- `Tailwind CSS 4`
- `Framer Motion`
- `Lucide React`

## Rodando localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Estrutura

- `src/app`: rotas, metadata, sitemap, robots e endpoint de contato
- `src/components`: componentes reutilizáveis de UI e seções
- `src/lib`: dados da marca e utilitários

## SEO implementado

- metadata completa
- Open Graph e Twitter Cards
- canonical
- `robots.txt`
- `sitemap.xml`
- JSON-LD para organização e FAQ
- headings semânticos
- rota preparada para conteúdo em `/insights`

## Leads

O formulário envia para `POST /api/contact`. No estado atual, a API valida o payload e registra o lead no servidor para facilitar a integração posterior com CRM, e-mail, webhook ou automação.
# ver_alem_lp
