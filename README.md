# kilnmark.dev

The Kilnmark website: a Nuxt 4 single-page app using Nuxt UI 4. Its design is
derived from the Thought Reactor design system, with a teal glaze in place of
Thought Reactor's ember orange.

```sh
npm install
npm run dev        # http://localhost:3000
npm run generate   # static output in .output/public
```

## The `go-import` tag

kilnmark.dev also serves the vanity import path `kilnmark.dev/kilnmark`. The
`go-import` and `go-source` meta tags are in `nuxt.config.ts` (`app.head`), so they
end up in the static HTML shell. **The host must use SPA fallback**, serving
`index.html` (or `200.html`) for every unknown path. `go get` requests paths
such as `/kilnmark/cmd/kilnmark?go-get=1` and reads the tag from whatever HTML
comes back.

Check a deployment with:

```sh
curl -s 'https://kilnmark.dev/kilnmark/cmd/kilnmark?go-get=1' | grep go-import
```

## Layout

- `app/data/site.ts`: all copy
- `app/assets/css/main.css`: design tokens and surfaces (`km-*`)
- `app/components`: mark, seal, hero terminal, header, footer
