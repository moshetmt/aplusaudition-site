import { cont, sect, h2, h3, lead, Kicker } from "@/components/site/ui";

/* Deroule du premier rendez-vous (25/12). Gabriel ne l'a jamais fourni : ce sont les quatre
   etapes communes aux pages de neuf centres d'audition lues ce jour (entretien, examen des
   oreilles, tests en cabine, resultat explique), ecrites avec nos mots. Aucune duree, aucun
   document a apporter, rien sur l'accompagnant : a faire confirmer par Gabriel avant de l'ecrire. */

const etapes = [
  {
    titre: "Vous racontez votre gêne",
    texte: "Gabriel vous demande dans quelles situations vous entendez moins bien : au téléphone, à table, devant la télévision.",
  },
  {
    titre: "Il regarde vos oreilles",
    texte: "Un examen du conduit auditif avec un petit appareil lumineux. Cela prend un instant.",
  },
  {
    titre: "Vous passez le test en cabine",
    texte: "Casque sur les oreilles, vous signalez les sons que vous entendez, puis vous répétez des mots.",
  },
  {
    titre: "Il vous explique le résultat",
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
            <li key={e.titre} className="flex gap-5 py-7 md:gap-8 md:py-8">
              <span className="w-9 shrink-0 text-[40px] font-semibold leading-none text-sable-700 md:w-12 md:text-[48px]" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className={h3}>{e.titre}</h3>
                <p className="mt-2 text-[18px] leading-relaxed text-sable-800">{e.texte}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
