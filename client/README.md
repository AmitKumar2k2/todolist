# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Deployment configuration

Set these environment variables in Vercel, then redeploy:

- Frontend: `VITE_API_URL` should be the backend origin, for example
  `https://your-backend.vercel.app`. The frontend appends `/api/notes`
  automatically; the full `/api/notes` URL is also accepted.
- Backend: `CLIENT_URL` should be the frontend origin, for example
  `https://your-frontend.vercel.app`, without a trailing slash.

The backend's notes API is at `/api/notes` and its health endpoint is at
`/api/health`. A request to `/` is not an API route.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
