import Image from "next/image";
import { cont, sect, h2, h3, lead, photo, Kicker } from "@/components/site/ui";

/* Deroule du premier rendez-vous (25/12). Gabriel ne l'a jamais fourni : ce sont les quatre
   etapes communes aux pages de neuf centres d'audition lues ce jour (entretien, examen des
   oreilles, tests en cabine, resultat explique), ecrites avec nos mots. Aucune duree, aucun
   document a apporter, rien sur l'accompagnant : a faire confirmer par Gabriel avant de l'ecrire.
   Photos (26/12, demande de Moshe) : les vraies pieces du centre, cadrage CSS seulement. */

const etapes = [
  {
    titre: "Vous racontez votre gêne",
    src: "/images/consultation.webp",
    alt: "Un bureau de consultation du centre A+ Audition",
    texte: "Gabriel vous demande dans quelles situations vous entendez moins bien : au téléphone, à table, devant la télévision.",
  },
  {
    titre: "Il regarde vos oreilles",
    src: "/images/consultation-2.webp",
    alt: "Le second bureau de consultation, avec une planche de l'oreille au mur",
    texte: "Un examen du conduit auditif avec un petit appareil lumineux. Cela prend un instant.",
  },
  {
    titre: "Vous passez le test en cabine",
    src: "/images/cabine.webp",
    alt: "La cabine de test auditif du centre",
    texte: "Casque sur les oreilles, vous signalez les sons que vous entendez, puis vous répétez des mots.",
  },
  {
    titre: "Il vous explique le résultat",
    src: "/images/bureau.webp",
    alt: "Le bureau où Gabriel présente les résultats, mur végétal",
    texte: "Gabriel vous montre votre courbe d'audition et vous dit en clair où vous en êtes. Vous repartez sans rien payer et sans engagement.",
  },
];

export function PremierRdv() {
  return (
    <section id="premier-rendez-vous" className={`bg-white ${sect}`}>
      <div className={`${cont} grid gap-10 md:grid-cols-[5fr_7fr] md:gap-20`}>
        <div>
          <Kicker>Le premier rendez-vous</Kicker>
          <h2 className={h2}>Comment se passe votre bilan auditif</h2>
          <p className={`${lead} mt-6`}>Quatre temps, au centre, avec Gabriel du début à la fin.</p>
        </div>
        <ol className="flex flex-col divide-y divide-sable-200 border-y border-sable-200">
          {etapes.map((e, i) => (
            <li key={e.titre} className="grid gap-5 py-7 md:grid-cols-[1fr_200px] md:items-center md:gap-10 md:py-8">
              <Image
                src={e.src}
                alt={e.alt}
                width={765}
                height={1020}
                sizes="(min-width: 768px) 200px, 100vw"
                className={`${photo} aspect-[3/2] md:order-2 md:aspect-[4/3]`}
              />
              <div className="flex gap-5 md:gap-8">
                <span className="w-9 shrink-0 text-[40px] font-semibold leading-none text-sable-700 md:w-12 md:text-[48px]" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className={h3}>{e.titre}</h3>
                  <p className="mt-2 text-[18px] leading-relaxed text-sable-800">{e.texte}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
