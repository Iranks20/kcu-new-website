import Link from "next/link";
import { notFound } from "next/navigation";
import { Banknote, CheckCircle2, FileText, GraduationCap, ShieldCheck } from "lucide-react";
import { PageHero, Section, SectionHeading } from "@/components/ui";
import { graduation } from "@/content/audiences";
import { latestGraduation } from "@/content/university";
import { pageMeta } from "@/lib/seo";
import { asset } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Graduation",
  description: "Graduation clearance, fees, the graduation list and ceremony-day guidance for King Ceasor University graduands.",
  path: "/students/graduation",
  image: "/images/kcu-2026/graduates-best-of-best.webp",
});

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3 text-slate-600">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary-600" aria-hidden />
          {i}
        </li>
      ))}
    </ul>
  );
}

function Download({ href, label }: { href: string; label: string }) {
  return (
    <a href={asset(href)} download className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-primary-600 px-5 text-sm font-semibold text-white hover:bg-primary-700">
      <FileText className="size-4" aria-hidden />
      {label}
    </a>
  );
}

export default function GraduationPage() {
  const g = graduation;
  // Until the content is set in the admin (Pages → Students & parents → Graduation), there is no page.
  if (!g.intro && !g.checklist.length) notFound();

  return (
    <>
      <PageHero
        crumbs={[{ label: "Current students", href: "/students" }, { label: "Graduation" }]}
        eyebrow="Graduation"
        title="Preparing to graduate"
        intro={g.intro}
        image="/images/kcu-2026/graduates-best-of-best.webp"
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {g.eligibility && (
              <>
                <SectionHeading eyebrow="Eligibility" title="Who can graduate" />
                <p className="-mt-4 text-lg text-slate-600">{g.eligibility}</p>
              </>
            )}
            {g.checklist.length > 0 && (
              <div className="mt-10">
                <h2 className="text-2xl">Before graduation</h2>
                <Bullets items={g.checklist} />
              </div>
            )}
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-2xl bg-brand-50 p-6 ring-1 ring-brand-100 sm:p-8">
              <ShieldCheck className="size-7 text-primary-600" aria-hidden />
              <h2 className="mt-4 text-2xl">Graduation clearance</h2>
              {g.clearanceText && <p className="mt-3 text-slate-600">{g.clearanceText}</p>}
              {g.clearanceOffices.length > 0 && (
                <ol className="mt-5 grid gap-2 sm:grid-cols-2">
                  {g.clearanceOffices.map((o, i) => (
                    <li key={o} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-medium text-ink ring-1 ring-brand-100">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-600 text-xs font-bold text-white">{i + 1}</span>
                      {o}
                    </li>
                  ))}
                </ol>
              )}
              {g.clearanceForm && <Download href={g.clearanceForm} label="Download the clearance form" />}
            </div>
          </aside>
        </div>
      </Section>

      {(g.fees.length > 0 || g.listTitle) && (
        <Section tone="surface">
          <div className="grid gap-6 lg:grid-cols-2">
            {g.fees.length > 0 && (
              <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 sm:p-8">
                <Banknote className="size-7 text-primary-600" aria-hidden />
                <h2 className="mt-4 text-2xl">Graduation fees</h2>
                <dl className="mt-5 divide-y divide-slate-100">
                  {g.fees.map((f) => (
                    <div key={f.label} className="py-4">
                      <div className="flex items-baseline justify-between gap-6">
                        <dt className="font-semibold text-ink">{f.label}</dt>
                        <dd className="heading text-xl text-ink">{f.value}</dd>
                      </div>
                      {f.covers && <p className="mt-1 text-sm text-slate-600">Covers: {f.covers}</p>}
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {g.listTitle && (
              <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 sm:p-8">
                <FileText className="size-7 text-primary-600" aria-hidden />
                <h2 className="mt-4 text-2xl">{g.listTitle}</h2>
                {g.listText && <p className="mt-3 text-slate-600">{g.listText}</p>}
                {g.listNote && <p className="mt-3 text-sm text-slate-500">{g.listNote}</p>}
                {g.listFile && <Download href={g.listFile} label="Download the list" />}
              </div>
            )}
          </div>
        </Section>
      )}

      {g.guidelines.length > 0 && (
        <Section>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Ceremony" title="On graduation day" />
              <Bullets items={g.guidelines} />
            </div>
            {latestGraduation.name && (
              <div className="rounded-2xl bg-ink p-8 text-white sm:p-10">
                <GraduationCap className="size-8 text-gold-400" aria-hidden />
                <p className="mt-5 text-sm uppercase tracking-widest text-white/60">Most recent ceremony</p>
                <p className="heading mt-2 text-3xl text-white">{latestGraduation.name}</p>
                <p className="mt-2 text-white/70">
                  {latestGraduation.date} · {latestGraduation.graduates} graduates
                  {latestGraduation.doctors ? `, including ${latestGraduation.doctors} new doctors` : ""}
                </p>
                {latestGraduation.slug && (
                  <Link href={`/news/${latestGraduation.slug}`} className="mt-6 inline-flex font-semibold text-gold-400 underline-offset-4 hover:underline">
                    Read about the ceremony →
                  </Link>
                )}
              </div>
            )}
          </div>
        </Section>
      )}
    </>
  );
}
