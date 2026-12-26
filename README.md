# Iftikhar Yar Khan — Portfolio

An Angular portfolio featuring a responsive editorial layout, original SVG artwork, and reduced-motion support.

## Development

```sh
npm ci
npm start
```

Open http://localhost:4200.

## Production preview

```sh
npm run build
npm run preview
```

Open http://127.0.0.1:4173. The prerendered site is written to `dist/iftikharyarkhan.com/browser`.

## Tests

```sh
npm run test -- --watch=false --browsers=ChromeHeadless
```

Chrome or Chromium must be available to Karma. The tests cover the portfolio sections, mobile navigation, and animation controls.
