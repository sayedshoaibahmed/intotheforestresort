# Into the Forest Resort — website

Single-page site: plain HTML, a little JavaScript, and Tailwind CSS.

## Preview on your computer

```powershell
npm install
```

```powershell
npm run serve
```

Then open http://localhost:4173.

## Before you launch

1. **Phone number (added).** The site uses +91 96860 87040. To change it later, in `site/index.html`
   replace `919686087040` (WhatsApp and call links) and `+91 96860 87040` (the number shown on the page).
   Test both buttons on a phone.
2. **Room and gallery photos (added).** The full-size originals live in `Assets/Rooms/` and
   `Assets/Gallery/` (kept out of git because they are very large). `python scripts/photos.py`
   shrinks them into `site/assets/rooms/` and `site/assets/gallery/`. To add a gallery photo, add it
   to the list in `scripts/photos.py`, run the script, then copy one `<li data-cat="...">` line in the
   Gallery section of `site/index.html`. `data-cat` is the filter it appears under
   (`cottages`, `pool`, `dining` or `outdoors`).
3. **Photo licences (fix before publishing).** The footer credits were removed, but these photos are
   licensed CC BY-SA, which requires a visible credit. Replace them or restore the credits first:
   - Rudraksha: Amita Baindur, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Rudraksh_fruit_freshly_plucked.jpg
   - Cardamom: Mokkie, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Cardamom_(Elettaria_cardamomum).jpg
   - Cinnamon: Yercaud-elango, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Cinnamomum_verum-1-The_regent_hill-yercaud-salem-India.JPG
   - Nutmeg: Joe Ravi, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Nutmeg_on_Tree.jpg
   - Mango: daSupremo, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Mango_fruits_on_a_tree_01.jpg

   The walnut photo is public domain and the other photos are from Unsplash; neither requires a credit.
4. **Check the facts.** Road, rail and air distances are approximate. Confirm them in a maps app.
5. **Search engines (added).** The page has a canonical address (`https://www.intotheforestresort.com/`)
   and resort data for search engines (the JSON-LD block in the page head; keep it matching the visible
   text). `site/` also holds `robots.txt`, `sitemap.xml` and an IndexNow key file. When you add a page,
   add it to `sitemap.xml`. After publishing, run `npm run indexnow` to tell Bing.

## Editing

- Text and layout: `site/index.html`
- Colours and styling: `src/styles.css` (theme colours are at the top)
- After changing styles or adding Tailwind classes, run `npm run build`.
  To rebuild automatically while editing: `npm run watch`.
- Icons: the list is in `scripts/icons.mjs`; `npm run build` writes them into the page.

## Publish

Upload the contents of the `site/` folder to any static host (Netlify, Vercel, Cloudflare Pages,
GitHub Pages or ordinary web hosting). No server code is needed.
