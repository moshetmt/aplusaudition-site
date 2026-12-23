import type { Metadata } from "next";
import Link from "next/link";
import { PageLegale } from "@/components/site/page-legale";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plan du site | A+ Audition",
  description: "Toutes les pages du site d'A+ Audition, audioprothésiste à Cannes : offres, bilan auditif gratuit, le centre, contact.",
  alternates: { canonical: "/plan-du-site/" },
};

const pages = [
  ...site.nav,
  { href: "/bilan-auditif-cannes/", label: "Bilan auditif gratuit à Cannes" },
  { href: "/mentions-legales/", label: "Mentions légales" },
  { href: "/confidentialite/", label: "Confidentialité" },
];

export default function PlanDuSite() {
  return (
    <PageLegale titre="Plan du site">
      <ul>
        {pages.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="inline-flex min-h-11 items-center">{p.label}</Link>
          </li>
        ))}
      </ul>
    </PageLegale>
  );
}
