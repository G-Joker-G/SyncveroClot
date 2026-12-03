# SyncveroClot

A LOWKEY-inspired digital wardrobe: garments hang on a draggable rail with spring physics — hover to swing a piece forward, drag along the rail, click to take it down and see the front view, pick a size, save it. Built on [STILLFORM](https://github.com/salhiworks/stillform-fashion-store) (`salhiworks/stillform-fashion-store`, MIT), restyled to a pure-white, LOWKEY-style skin. The rail physics engine is unchanged.

## v1 — demo scope

Demo first. The core is the UI motion: the rail, the swing, the take-down detail view, exactly like the LOWKEY video. Nothing else is real yet.

- **The rail:** 8 pieces, one per product — Air Cell, Off Terrain, Fault Line, After Hours, Palimpsest, Obelisk, Deep Form, Ember. Drag, swipe, hover, keyboard, turn, lift-to-detail — all from the original rail component. One colourway per product in v1 (Air Cell ships in Bone only).
- **Prices:** shown (the demo catalogue has a price per piece). Prices are display only.
- **Add a piece (scan):** the demo's "add clothes" flow. From the homepage header (`+ Add a piece`), under the rail, or the Demo Dashboard, open the product editor, upload a garment's **front, side and back** photos, cut each out (background removal) and align it on the rail canvas in the built-in RailPhotoEditor, then turn **On the rail** on and it hangs on the rail. That 2D cut-out + alignment is v1's "modelling" — there is no 3D modelling, no real scan and no AI cut-out in v1.
- **Bag / checkout / payment:** placeholders only. The bag is kept in this browser, checkout is disabled in demo mode, no Supabase is connected and no payment is wired. Do not treat an order placed in the demo as real.
- **Admin:** the Demo Studio at `/demo/admin` edits products, prices, stock, rail order, collections and lookbook over browser-local demo data. Reset Demo restores the original catalogue.

## Run it (demo)

```sh
npm install
npm run build:demo   # showroom build: built-in collection, no backend, no checkout
npm run preview
```

`npm run dev` works for local development. The production build (`npm run build`) needs Supabase configured; v1 does not do that.

## Images — v1 ships 8 generated fronts, nothing from Stillform

v1 contains **no Stillform photography**. The only product images are 8 AI-generated front cut-outs, one per product, all 645 × 1000 px on a white background:

| Product | File |
| --- | --- |
| Air Cell | `public/media/products/heavyweight-tee/bone-front.webp` |
| Off Terrain | `public/media/products/mariner-long-sleeve/ink-stripe-front.webp` |
| Fault Line | `public/media/products/oxford-shirt/pale-blue-front.webp` |
| After Hours | `public/media/products/lambswool-cardigan/moss-front.webp` |
| Palimpsest | `public/media/products/henley/rust-front.webp` |
| Obelisk | `public/media/products/fleece-hoodie/grey-marl-front.webp` |
| Deep Form | `public/media/products/fleece-crew/oat-front.webp` |
| Ember | `public/media/products/pique-polo/bottle-front.webp` |

No back views, no side views, no lookbook or fabric close-ups in v1 — the catalogue is front-only, and the lookbook falls back to a still-life rendering of the front cut-outs. Real photography is supplied later by the owner, through the **Add a piece** upload flow (Front / Back / Side) in the product editor, or by dropping files into `public/media/` at the same paths.

**Push note:** the 8 images are binary files. The GitHub push channel used for v1 only accepts UTF-8 text, so the pushed repository contains code and text only — the 8 images are **not** in the push. After the push, upload them via the GitHub web UI into the same `public/media/products/...` paths and the rail works as in the local demo.

## Attribution

- Store, rail component and backend: STILLFORM by salhiworks, MIT licence — see [`LICENSE`](LICENSE) and [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).
- Concept and visual reference: the LOWKEY digital wardrobe video (Douyin @Lowkey). SyncveroClot is an independent re-implementation, not affiliated with LOWKEY.

## Roadmap (not v1)

- Real garment photography from the owner (front / side / back via Add a piece).
- True AI background removal / 3D modelling from the three views.
- Connecting Supabase + real checkout only when the demo is approved.
