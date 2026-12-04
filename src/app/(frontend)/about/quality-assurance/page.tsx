import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { PersonBioCard } from "@/components/person-bio-card";
import { MessageBlock } from "@/components/message-block";
import { PageHero, Section, SectionHeading } from "@/components/ui";
import { qaTeam, qualityAssurance } from "@/content/people";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Quality Assurance",
  description: "The Directorate of Quality Assurance and Control at King Ceasor University: standards, reviews and continuous improvement.",
  path: "/about/quality-assurance",
});

export default function QualityAssurancePage() {
  const qa = qualityAssurance;
  // Until the content is set in the admin (Pages → Leadership & governance → Quality assurance), there is no page.
  if (!qa.intro && !qa.message) notFound();

  return (
    <>
      <PageHero
        crumbs={[{ label: "About", href: "/about" }, { label: "Quality assurance" }]}
        eyebrow="Quality assurance"
        title="Quality you can rely on"
        intro={qa.intro}
      />

      {qa.message && (
        <Section>
          <MessageBlock message={qa.message} eyebrow="From the Director" fallbackHeading="Welcome to the Directorate of Quality Assurance and Control" />
        </Section>
      )}

      {qa.functions.length > 0 && (
        <Section tone="surface">
          <SectionHeading eyebrow="What we do" title="How the directorate works" />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {qa.functions.map((f) => (
              <li key={f.title} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
                <ShieldCheck className="size-6 text-primary-600" aria-hidden />
                <h3 className="mt-4 text-lg">{f.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-slate-600">{f.text}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {qaTeam.length > 0 && (
        <Section>
          <SectionHeading eyebrow="Our team" title="Quality assurance team" />
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
            {qaTeam.map((p) => (
              <PersonBioCard key={p.name} person={p} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
