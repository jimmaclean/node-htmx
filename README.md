# node-htmx

Node.js + Express + JSX + HTMX + SCSS boilerplate.

## Stack

- **Express** — HTTP server and routing
- **@kitajs/html** — JSX-to-HTML-string renderer (no virtual DOM, no client runtime)
- **@babel/register** — transpiles JSX on the fly via `require` hooks
- **HTMX** — hypermedia interactions via HTML attributes
- **SCSS** — compiled via the `sass` CLI

## Getting started

```bash
npm install
npm run dev
```

Runs the server with nodemon and the SCSS watcher in parallel. Open http://localhost:3000.

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start server + SCSS watcher |
| `npm run dev:styles` | SCSS watcher only |
| `npm start` | Production start (no watcher) |

## How JSX rendering works

JSX is not a browser or React feature — it's syntax sugar that Babel transforms into function calls before Node runs the file.

The pragma in `index.js` tells Babel which function to use as the JSX factory:

```js
pragma: 'Html.createElement'
```

So this JSX:

```jsx
const html = <span class="counter__value" id="count">{count}</span>
```

compiles to:

```js
const html = Html.createElement('span', { class: 'counter__value', id: 'count' }, count)
```

`Html.createElement` returns an HTML string directly. That's why `Html` must be imported in every JSX file even though you never see it called explicitly — the compiled output calls it on every element.

This is why views use standard HTML attribute names (`class`, `charset`) rather than React's aliases (`className`, `charSet`). There's no React involved.

## Project structure

```
index.js                  # Entry: registers Babel JSX transform, starts app
src/
  app.js                  # Express setup
  lib/render.js           # render() helper — wraps component output in DOCTYPE
  routes/
    index.js              # Page routes (GET /, /examples)
    api.js                # HTMX partial routes
  views/
    layouts/Base.jsx      # HTML shell with nav
    pages/
      Home.jsx
      Examples.jsx
styles/
  main.scss               # Imports partials
  _variables.scss
  _base.scss
  _components.scss
public/
  css/main.css            # Compiled output (gitignored)
```
