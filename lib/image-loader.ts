/* Écrit par scripts/tailles-images.py : ne pas modifier à la main. */
const LARGEURS: Record<string, number> = {
  "attente.webp": 765,
  "bureau.webp": 765,
  "cabine.webp": 765,
  "comptoir.webp": 765,
  "consultation-2.webp": 765,
  "consultation.webp": 765,
  "devanture.webp": 1360,
  "gabriel.jpg": 846,
  "logo-marque-blanc.png": 240,
  "logo-marque.png": 240,
  "plage-couple.webp": 2000
};

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const nom = src.replace("/images/", "");
  if (!(nom in LARGEURS) || width >= LARGEURS[nom]) return src;
  return `/images/t/${nom.replace(/\.[a-z]+$/, "")}-${width}.webp`;
}
