# Launch and data verification

- The default production origin is `https://animechampionsx.org`. Check that the production environment does not override it with a preview URL in `NEXT_PUBLIC_SITE_URL`.
- Install locked dependencies with `npm ci`. Run `npm run lint` and `npm run build` before publishing.
- Keep the date of each substantive page revision in `src/seo/last-modified.ts`. Code reviews, roster edits and patch entries also feed the relevant page dates from their own records. A rebuild keeps these dates intact. Leave a date out when it cannot be established.
- Verify that `support@animechampionsx.org` can receive corrections and rights requests before sharing the site publicly.
- After deployment, check the live robots.txt, sitemap.xml, canonical tags, social cards, 404 response and main mobile flows. Check actual indexing in Search Console only against the deployed site.
- Codes carry separate reward and status sources. The current reports have not been independently redeemed. Recheck their status before publication.
- The roster, banner pools, item directory and combat mechanics use a Game.Guide version 50 snapshot alongside labeled historical preview records. Confirm live values before presenting any rates as current. The tier board stores personal rankings and the site does not publish a tested S-to-C ranking.
- Some entity images load directly from their source host. Recheck availability and confirm publication rights for featured artwork and third-party assets. Missing portraits and item icons are labeled in the UI.
- Official Roblox place: 78266264678775. Universe: 10778033190. Player and visit counts are cached for 300 seconds and hidden if fetching fails.
- Browser verification should cover desktop and mobile navigation, copying codes, calculator inputs, the tier board and locally saved teams. Core Web Vitals and search indexing require measurement on a running or deployed site.
