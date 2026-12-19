# Kosta Kirov’s portfolio

[The portfolio](https://kostak.tech/) uses the Next.js Pages Router. Run it with Node 24 and npm. The site builds without environment variables, a CMS, or access to the other project checkouts.

```sh
npm ci
npm run dev
```

For a production preview, run `npm run lint`, `npm run typecheck`, `npm run build`, then `npm start`.

## Editing the site

- The introduction and featured projects live in `section/`. Update the writing list and bio in `pages/index.tsx`.
- Public contact details and outbound links live in `constant/links.ts`. The old GitHub route also has a redirect in `next.config.js`.
- The homepage links directly to [Philosophy Map](https://philosophy.kostak.tech/) via `links.philosophyMap`. The listening app is deployed separately. The writing link still opens the project notes and three-stop preview in `pages/philosophy-map.tsx`. Edit the preview in `constant/stops.ts`. Preview answers stay in component state until visitors leave the page.
- Earlier projects live in `pages/archive.tsx`. Their links point to source repositories.
- Newsreader and DM Sans are served locally via Fontsource. The hero has separate light and dark [illustrations](ARTWORK.md). The Greek landscape comes from Philosophy Map and the phone screens come from the seekers marketing assets.
