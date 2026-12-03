import { notFound } from "next/navigation";
import { CalendarDays, Clock, Eye, HeartHandshake, MapPin, Target } from "lucide-react";
import { MessageBlock } from "@/components/message-block";
import { PageHero, Section, SectionHeading } from "@/components/ui";
import { counselling } from "@/content/audiences";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Counselling and Guidance",
  description: "Confidential counselling and guidance for King Ceasor University students and staff: individual and group counselling, and referrals.",
  path: "/students/counselling",
});

export default function CounsellingPage() {
  const c = counselling;
  // Until the content is set in the admin (Pages → Students & parents → Counselling), there is no page.
  if (!c.intro && !c.message) notFound();
  const access = [
    { icon: MapPin, label: "Where", value: c.location },
    { icon: CalendarDays, label: "Days", value: c.days },
    { icon: Clock, label: "Time", value: c.time },
  ].filter((a) => a.value);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Current students", href: "/students" }, { label: "Counselling and guidance" }]}
        eyebrow="Student support"
        title="Counselling and guidance"
        intro={c.intro}
      />

      {c.message && (
        <Section>
          <MessageBlock message={c.message} eyebrow="From the counsellor" fallbackHeading="You are not alone" />
        </Section>
      )}

      {(c.vision || c.mission || c.values.length > 0) && (
        <Section tone="surface">
          <div className="grid gap-6 md:grid-cols-2">
            {c.vision && (
              <div className="rounded-2xl bg-brand-50 p-8 text-ink ring-1 ring-brand-100 sm:p-10">
                <Eye className="size-9 text-primary-600" aria-hidden />
                <h2 className="mt-6 text-2xl text-ink">Our vision</h2>
                <p className="mt-3 text-lg text-slate-600">{c.vision}</p>
              </div>
            )}
            {c.mission && (
              <div className="rounded-2xl bg-gold-50 p-8 ring-1 ring-gold-100 sm:p-10">
                <Target className="size-9 text-gold-600" aria-hidden />
                <h2 className="mt-6 text-2xl">Our mission</h2>
                <p className="mt-3 text-lg text-slate-600">{c.mission}</p>
              </div>
            )}
          </div>
          {c.values.length > 0 && (
            <div className="mt-10">
              <h2 className="text-xl">Our values</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.values.map((v) => (
                  <li key={v} className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-ink ring-1 ring-slate-200">{v}</li>
                ))}
              </ul>
            </div>
          )}
        </Section>
      )}

      {c.concernAreas.length > 0 && (
        <Section>
          <SectionHeading eyebrow="How we help" title="What counselling can help with" intro="Talk to us about anything that affects your studies, work or wellbeing. Everything you share is confidential." />
          <div className="grid gap-6 lg:grid-cols-2">
            {c.concernAreas.map((area) => (
              <div key={area.title} className="rounded-2xl border border-slate-200 p-6 sm:p-8">
                <HeartHandshake className="size-6 text-primary-600" aria-hidden />
                <h3 className="mt-4 text-xl">{area.title}</h3>
                {area.summary && <p className="mt-2 text-slate-600">{area.summary}</p>}
                <ul className="mt-5 space-y-2.5 text-[0.9375rem] text-slate-600">
                  {area.items.map((i) => (
                    <li key={i} className="flex gap-3">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-600" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      )}

      {(c.channels.length > 0 || access.length > 0) && (
        <Section tone="surface">
          <div className="grid gap-10 lg:grid-cols-2">
            {c.channels.length > 0 && (
              <div>
                <SectionHeading eyebrow="Get support" title="Ways to talk to us" />
                <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {c.channels.map((ch) => (
                    <li key={ch} className="rounded-2xl bg-white p-5 font-semibold text-ink ring-1 ring-slate-200">{ch}</li>
                  ))}
                </ul>
              </div>
            )}
            {access.length > 0 && (
              <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 sm:p-8">
                <h2 className="text-2xl">Visit the counsellor</h2>
                <dl className="mt-6 divide-y divide-slate-100">
                  {access.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center justify-between gap-6 py-3.5">
                      <dt className="flex items-center gap-3 text-slate-600">
                        <Icon className="size-5 text-primary-600" aria-hidden />
                        {label}
                      </dt>
                      <dd className="text-right font-semibold text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </Section>
      )}

      <section className="border-t border-brand-100 bg-brand-50">
        <div className="container-x py-14 text-center sm:py-16">
          <p className="heading text-3xl text-ink sm:text-4xl">{c.closing || "Your mental health is your wealth"}</p>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600">A problem shared is a problem halved. Talk to the counsellor, the Dean of Students or your Guild leaders.</p>
        </div>
      </section>
    </>
  );
}
