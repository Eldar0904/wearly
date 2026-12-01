# Wearly fitting room showcase

Open `demo/` for the working showcase, or use a direct look link such as `demo/#navy` or `demo/#trench`.

## Works now
- Six coordinated looks across men's tailoring, women's winter, and women's spring.
- Outfit selection, garment lists, color palettes, and styling explanations.
- Side-by-side comparison limited to the same sample model.
- Device-local saved favorites and a downloadable PNG look card.
- Independent external links to Zara, Massimo Dutti and Mango (US-region stores).

## Prepared samples
All model photographs and garments are AI generated. These are styling concepts, not exact retailer items, live product integrations, stock or price data, physical fit predictions, or generated results from uploaded user photos. There is no upload, email collection, payment, or backend.

## Showcase recording flow
1. Start at `demo/#camel`.
2. Select Winter in contrast.
3. Open Compare looks and compare the two winter looks.
4. Close comparison and save a favorite.
5. Open Saved looks to show the shortlist.
6. Explore Men's tailoring or The spring edit.

Keep the sample labels visible when advertising this demo. Do not describe prepared examples as live personal try-on.

## Storage
Favorites are saved only in the current browser using the `wearly-saved-v1` localStorage key. No data is sent to a server. Removing a favorite updates that browser's list. Downloads are generated locally from same-origin images.

## Images
Created with the built-in image generation tool. Each collection was generated as a two-panel editorial photograph with one consistent adult model and two styled outfits, then split and optimized into WebP assets. Production prompts are in `image-prompts.md`.

Run a static preview with `python -m http.server 8088 --bind 127.0.0.1` from the repository root. GitHub Pages publishes `main` without a build step.
