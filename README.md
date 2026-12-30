# Extend+

The XtraCover Extend+ page as its own app, separated from the main BuyBack Guarantee app (`inhouse_bbg_xtracover`, route `/extend-plus`).

## Run

```bash
npm install
cp .env.example .env   # optional
npm run dev            # http://localhost:5014/extend-plus/
npm run build          # type check + production build into dist/
```

## Configuration (`.env`)

| Variable | Purpose | Default |
| --- | --- | --- |
| `BASE_PATH` | Path the app is served under (Vite `base`), e.g. `/buyback-guarantee/extend-plus/` | `/extend-plus/` |
| `VITE_MAIN_SITE_URL` | Root of the main BBG app. Header, footer and "Terms" links point there | `/buyback-guarantee` |

Sign-in state in the header is read from the same `localStorage` keys as the main app, so it is shared only when both apps run on the same domain.

## Layout

- `src/pages/extend/`: the page (content in `data.ts`, API calls in `service.ts`, still mocked)
- `src/shell/`: the v2 header, footer and UI helpers, copied from the main app
- `src/styles/home.css`: the main app's v2 stylesheet; `reset.css` stands in for Tailwind's base reset
- `src/lib/site.ts`: builds links to pages of the main app

The header, footer and `home.css` are copies. A change to them in the main app has to be made here too.
