# -*- coding: utf-8 -*-
"""Prépare public/images/t/<nom>-<largeur>.webp et la table des largeurs de lib/image-loader.ts.
À relancer après tout ajout ou changement d'image dans public/images."""
import glob, json, os
from PIL import Image
L = [120, 480, 640, 828, 1080, 1500]
os.makedirs("public/images/t", exist_ok=True)
table = {}
for f in sorted(glob.glob("public/images/*.*")):
    im = Image.open(f); nom = os.path.basename(f); table[nom] = im.width
    for l in L:
        if l < im.width:
            r = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB").resize((l, round(im.height * l / im.width)), Image.LANCZOS)
            r.save(f"public/images/t/{nom.rsplit('.', 1)[0]}-{l}.webp", quality=82, method=6)
open("lib/image-loader.ts", "w", encoding="utf-8", newline="\n").write(
"""/* Écrit par scripts/tailles-images.py : ne pas modifier à la main. */
const LARGEURS: Record<string, number> = %s;

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const nom = src.replace("/images/", "");
  if (!(nom in LARGEURS) || width >= LARGEURS[nom]) return src;
  return `/images/t/${nom.replace(/\\.[a-z]+$/, "")}-${width}.webp`;
}
""" % json.dumps(table, indent=2))
