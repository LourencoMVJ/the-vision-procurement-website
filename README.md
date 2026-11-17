# The Vision Procurement — Website

Site institucional da The Vision Procurement.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- oxlint + Prettier

## Scripts

| Comando           | Descrição                               |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Servidor de desenvolvimento             |
| `npm run build`   | Typecheck + build de produção (`dist/`) |
| `npm run preview` | Pré-visualizar o build                  |
| `npm run lint`    | Lint (oxlint)                           |
| `npm run format`  | Formatar com Prettier                   |

## Estrutura

```
src/
├── components/ui/   componentes reutilizáveis
├── sections/        secções da página (Hero, Serviços, Contacto...)
├── hooks/           hooks customizados
├── lib/             utilitários
├── styles/          global.css (tokens do tema Tailwind)
└── assets/          imagens, fontes
```

O alias `@/` aponta para `src/`.
