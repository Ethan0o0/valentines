# Valentine App (React + Vite)

A small Valentine-themed single-page app: centered GIF, "will you be my valentine?" text, and Yes/No buttons. Clicking No moves the No button and adds another Yes; clicking Yes shows a celebration GIF and "LETS GOOOO".

## Deploy on Render (Static Site)

1. Push this repo to GitHub and connect it to [Render](https://render.com).
2. Create a **Static Site**.
3. **Build command:** `npm run build`
4. **Publish directory:** `dist`
5. Optional env vars to override GIFs: `VITE_GIF_ASK`, `VITE_GIF_YES` (full image URLs).

## Local dev

- `npm run dev` – dev server
- `npm run build` – production build
- `npm run preview` – preview production build

---

_Original Vite template notes below._

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
