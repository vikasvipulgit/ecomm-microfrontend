# Microfrontend Demo (React Host + React Remote + Angular Remote)

This repo demonstrates Webpack Module Federation with a React host (`container`), a React remote (`products`), and an Angular remote (`angular-remote`).

## Apps

- `container` (Host, React) — runs on `http://localhost:3000/`
- `products` (Remote, React) — runs on `http://localhost:3001/`
- `angular-remote` (Remote, Angular) — runs on `http://localhost:3002/`

## Architecture

- The host loads React remote components using Module Federation:
  - `products/ProductsApp`
- The host also pulls data from both remotes:
  - `products/data`
  - `angularApp/data`
- The Angular remote is integrated via a `mount(el)` API, so Angular bootstraps into a DOM element owned by the React host.

## Prerequisites

- Node.js 18+ (Node 20 works)
- npm

## Install

Install dependencies in each app:

```bash
cd products && npm install
cd ../container && npm install
cd ../angular-remote && npm install
```

## Run (3 terminals)

```bash
cd products && npm start
```

```bash
cd angular-remote && npm start
```

```bash
cd container && npm start
```

Then open `http://localhost:3000/`.

## Screenshots

Add screenshots after you run the host:

- `docs/screenshots/host.png`
- `docs/screenshots/products.png`
- `docs/screenshots/angular-remote.png`

Example commands to capture (macOS):

```bash
mkdir -p docs/screenshots
```

Then use your OS screenshot tool and save to the paths above.

## Key Files

- `container/webpack.config.js`
  - Defines remotes `products` and `angularApp`.
- `products/webpack.config.js`
  - Exposes `./ProductsApp` and `./data`.
- `angular-remote/webpack.config.js`
  - Exposes `./mount` and `./data`.
- `container/src/bootstrap.js`
  - Loads remote data and mounts Angular UI.
- `products/src/data.js`
  - Fake product data.
- `angular-remote/src/data.ts`
  - Fake deals data.

## Architecture Diagram

```
Browser
  |
  v
Container (React host) http://localhost:3000
  |-- remotes.products  -> http://localhost:3001/remoteEntry.js
  |-- remotes.angularApp -> http://localhost:3002/remoteEntry.js
  |
  |-- imports products/ProductsApp (React UI)
  |-- imports products/data (fake products data)
  |-- imports angularApp/data (fake deals data)
  |-- mounts angularApp/mount into DOM node (Angular UI)
```

## Deployment (Static Hosting)

This demo uses static builds served by any static host (S3, Netlify, Vercel, Nginx).

1. Build each app:

```bash
cd products && npm run build
cd ../angular-remote && npm run build
cd ../container && npm run build
```

2. Upload each `dist/` to a separate host or path:

- `products/dist` -> `https://products.example.com/`
- `angular-remote/dist` -> `https://deals.example.com/`
- `container/dist` -> `https://host.example.com/`

3. Update remote URLs in `container/webpack.config.js` to the hosted `remoteEntry.js` URLs:

```js
remotes: {
  products: 'products@https://products.example.com/remoteEntry.js',
  angularApp: 'angularApp@https://deals.example.com/remoteEntry.js',
}
```

4. Rebuild and redeploy the container after changing URLs.

## Dev vs Prod Build Notes

- Dev uses `webpack-dev-server` with in-memory assets.
- Prod requires real `remoteEntry.js` files served from `dist/`.
- Keep `publicPath: 'auto'` so chunk loading works from the remote origin.
- If using a CDN, ensure proper CORS headers are set for `remoteEntry.js` and chunks.

## Troubleshooting

### `Shared module is not available for eager consumption`
The host and remote use an async bootstrap pattern (`index.js`/`index.ts` -> `bootstrap`) to ensure the share scope initializes before React is consumed.

### `ScriptExternalLoadError: Loading script failed (remoteEntry.js)`
Make sure the remote server is running and the URL in `container/webpack.config.js` matches the port:
- `products@http://localhost:3001/remoteEntry.js`
- `angularApp@http://localhost:3002/remoteEntry.js`

### Angular errors (`NG0908`, `JIT compiler`, `ngForOf`)
The Angular remote imports `zone.js` and `@angular/compiler` in `src/mount.ts`, and `CommonModule` in the standalone component.

## License

MIT
