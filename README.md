# The Gallery

An exhibition of work by **Logan Christopher Ross** — three collections, gathered into one quiet, image-first gallery built to be a pleasure to wander.

- **Room 137** — generative figures from a cognitive thriller: mandalas, spirals, and networks the mathematics drew.
- **Planisphere** — a typographic register of the world, one term per card.
- **Easter Embussen** — movement reduced to a single line; the floor-patterns of kata.

## Run it

It's a static site — no build step.

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

Or open `index.html` directly.

## Deploy (GitHub Pages)

Settings → Pages → Build from branch → `main` / root. The site is served as-is.

## Structure

```
index.html      markup + lightbox shell
styles.css      the look
app.js          renders collections, scroll reveals, lightbox
data.js         the manifest: every work's title and caption
assets/         full-resolution images
assets/thumbs/  fast-loading grid versions
```

To add a work, drop the image in `assets/<collection>/`, add a matching 1000px-wide copy in `assets/thumbs/<collection>/`, and add one entry to `data.js`.
