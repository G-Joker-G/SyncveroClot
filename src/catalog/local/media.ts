import type { MediaAsset } from "../types";

// v1 demo photography: 8 AI-generated front cut-outs, one per product, on a
// shared 645 × 1000 canvas, white background. No back / side views and no
// editorial photographs ship in v1 — the owner supplies real photography later
// via Add a piece (Front / Back / Side uploads in the product editor).

const RAIL_CANVAS = { width: 645, height: 1000 };

const GENERATED_NOTE =
  "AI-generated stand-in for the v1 demo. Replace with a real photograph via Add a piece.";

function frontAsset(product: string, colorway: string, label: string): MediaAsset {
  return {
    id: `${product}/${colorway}/front`,
    src: `/media/products/${product}/${colorway}-front.webp`,
    alt: `${label}, front view, on a wooden hanger`,
    ...RAIL_CANVAS,
    origin: "generated",
    replaceNote: GENERATED_NOTE,
  };
}

export const media: Record<string, MediaAsset> = Object.fromEntries(
  [
    frontAsset("heavyweight-tee", "bone", "Air Cell in bone"),
    frontAsset("mariner-long-sleeve", "ink-stripe", "Off Terrain in ink stripe"),
    frontAsset("oxford-shirt", "pale-blue", "Fault Line in pale blue"),
    frontAsset("lambswool-cardigan", "moss", "After Hours in moss"),
    frontAsset("henley", "rust", "Palimpsest in rust"),
    frontAsset("fleece-hoodie", "grey-marl", "Obelisk in grey marl"),
    frontAsset("fleece-crew", "oat", "Deep Form in oat"),
    frontAsset("pique-polo", "bottle", "Ember in bottle green"),
  ].map((asset) => [asset.id, asset]),
);
