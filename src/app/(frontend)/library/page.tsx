import Image from "next/image";
import { BookOpen, Clock, Eye, Smartphone, Target } from "lucide-react";
import { MessageBlock } from "@/components/message-block";
import { Button, CtaBand, PageHero, Section, SectionHeading } from "@/components/ui";
import { library } from "@/content/audiences";
import { portals } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { asset } from "@/lib/utils";

export const metadata = pageMeta({
  title: "University Library",
  description: "KCU Library: opening hours, borrowing, e-resources, study spaces and research support.",
  path: "/library",
  image: "/images/kcu-2026/library-shelves-student.webp",
});

export default function LibraryPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Campus life", href: "/campus-life" }, { label: "Library" }]}
        eyebrow="University Library"
        title="Read, research, discover"
        intro="Print collections, e-resources, study spaces and expert help with your research, for students, staff and visiting researchers."
        image="/images/kcu-2026/library-shelves-student.webp"
      >
        <Button href={portals[2].href} size="lg">Search the catalogue</Button>
      </PageHero>

      {library.welcome?.length ? (
        <Section>
          <MessageBlock
            eyebrow="Welcome from the University Librarian"
            fallbackHeading="Welcome to KCU Library"
            message={{ name: library.librarian.name, role: library.librarian.role, image: library.librarian.image, heading: "", message: library.welcome, signOff: "" }}
          />
        </Section>
      ) : null}

      {(library.vision || library.mission) && (
        <Section tone="surface">
          {library.theme && <p className="mx-auto mb-10 max-w-3xl text-center text-xl font-semibold text-ink">&ldquo;{library.theme}&rdquo;</p>}
          <div className="grid gap-6 md:grid-cols-2">
            {library.vision && (
              <div className="rounded-2xl bg-brand-50 p-8 ring-1 ring-brand-100 sm:p-10">
                <Eye className="size-9 text-primary-600" aria-hidden />
                <h2 className="mt-6 text-2xl">Our vision</h2>
                <p className="mt-3 text-lg text-slate-600">{library.vision}</p>
              </div>
            )}
            {library.mission && (
              <div className="rounded-2xl bg-gold-50 p-8 ring-1 ring-gold-100 sm:p-10">
                <Target className="size-9 text-gold-600" aria-hidden />
                <h2 className="mt-6 text-2xl">Our mission</h2>
                <p className="mt-3 text-lg text-slate-600">{library.mission}</p>
              </div>
            )}
          </div>
          {library.values?.length ? (
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {library.values.map((v) => (
                <li key={v.title} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
                  <h3 className="text-lg">{v.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{v.text}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </Section>
      )}

      <Section>
        <SectionHeading eyebrow="Services" title="What the Library offers" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {library.services.map((s) => (
            <li key={s.title} className="rounded-2xl border border-slate-200 p-6">
              <BookOpen className="size-6 text-primary-600" aria-hidden />
              <h3 className="mt-4 text-lg">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem] text-slate-600">{s.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex shrink-0 text-primary-600"><Clock className="size-5" aria-hidden /></span>
              <h2 className="text-2xl">Opening hours</h2>
            </div>
            <dl className="mt-6 divide-y divide-slate-100">
              {library.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-6 py-3.5">
                  <dt className="text-slate-600">{h.days}</dt>
                  <dd className="text-right font-semibold text-ink">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex items-center gap-6 rounded-2xl bg-white p-6 ring-1 ring-slate-200 sm:p-8">
            <div className="relative size-24 shrink-0 overflow-hidden rounded-full bg-slate-100">
              <Image src={asset(library.librarian.image)} alt="" fill sizes="96px" className="object-cover object-top" />
            </div>
            <div>
              <p className="eyebrow">Ask a librarian</p>
              <p className="heading mt-2 text-xl text-ink">{library.librarian.name}</p>
              <p className="text-slate-600">{library.librarian.role}</p>
              <p className="mt-3 text-sm text-slate-500">Ask at the Library help desk for help with searches, referencing or e-resources.</p>
            </div>
          </div>
        </div>
      </Section>
      {(library.eResourceSteps?.length || library.rules?.length) ? (
        <Section>
          <div className="grid gap-10 lg:grid-cols-2">
            {library.eResourceSteps?.length ? (
              <div>
                <div className="flex items-center gap-3">
                  <Smartphone className="size-6 text-primary-600" aria-hidden />
                  <h2 className="text-2xl">E-resources with MyLoft</h2>
                </div>
                <ol className="mt-6 space-y-4">
                  {library.eResourceSteps.map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-600 text-sm font-bold text-white">{i + 1}</span>
                      <span className="pt-1 text-slate-600">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
            {library.rules?.length ? (
              <div className="rounded-2xl bg-surface p-6 ring-1 ring-slate-200 sm:p-8">
                <h2 className="text-2xl">Library rules</h2>
                <ul className="mt-5 space-y-3 text-slate-600">
                  {library.rules.map((r) => (
                    <li key={r} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary-600" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </Section>
      ) : null}

      {library.faqs?.length ? (
        <Section tone="surface">
          <SectionHeading eyebrow="FAQs" title="Library questions" />
          <ul className="max-w-3xl divide-y divide-slate-200 rounded-2xl bg-white ring-1 ring-slate-200">
            {library.faqs.map((f) => (
              <li key={f.q}>
                <details className="group px-5 py-4 sm:px-6">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 font-semibold text-ink">
                    {f.q}
                    <span aria-hidden className="text-2xl leading-none text-slate-400 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-slate-600">{f.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
      <CtaBand tone="quiet" title="Study with access to a modern library" text="Explore programmes across health, law, business and computing." />
    </>
  );
}
