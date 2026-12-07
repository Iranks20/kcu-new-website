import { feedAlternate } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button, Section, SectionHeading, TextLink } from "@/components/ui";
import { EventCard, NewsCard } from "@/components/cards";
import { Reveal } from "@/components/reveal";
import { HeroVideo } from "@/components/hero-video";
import { ActionBand } from "@/components/home/action-band";
import { news } from "@/content/news";
import { events } from "@/content/events";
import { schools } from "@/content/schools";
import { partners } from "@/content/partners";
import { programmes } from "@/content/programmes";
import { excellenceSlugs, researchPillars } from "@/content/proof";
import { tourStops } from "@/content/virtual-tour";
import { intakes } from "@/content/university";
import { site } from "@/content/site";
import { asset, formatDate } from "@/lib/utils";

export const metadata = { alternates: { canonical: "/", types: feedAlternate } };

/** Each school's headline, from the former homepage slides. */
const schoolHeadlines: Record<string, string> = {
  "medicine-health-life-sciences": "Train to save lives.",
  "law-management-sciences": "Lead with justice and vision.",
  "science-computing-engineering": "Build Africa's digital future.",
};

export default function HomePage() {
  const count = (...levels: string[]) => programmes.filter((p) => levels.includes(p.level)).length;
  const stages = [
    { title: "Straight from school", count: `${count("degree", "diploma")} degrees and diplomas`, text: "Full-time day study in health, law, business, computing and energy, with a one-year bridging route if you need it.", href: "/programmes?level=degree", cta: "Undergraduate study" },
    { title: "Working professional", count: "Day and weekend classes", text: "Keep working while you study. Most degrees and diplomas run weekend classes, supported by K-Class e-learning.", href: "/programmes", cta: "Study while you work" },
    { title: "Upskilling at any age", count: `${count("certificate")} short courses`, text: "Professional certificates from two weeks to three months: ECG, cyber security, digital marketing, bookkeeping and more.", href: "/programmes?level=certificate", cta: "Browse short courses" },
  ];
  // One row of the strongest stories keeps the homepage near the benchmark length; the rest are in News.
  const excellence = excellenceSlugs.map((slug) => news.find((n) => n.slug === slug)).filter((n) => n !== undefined).slice(0, 3);
  const latest = news.filter((n) => !excellenceSlugs.includes(n.slug));
  const upcoming = events.slice(0, 3);
  const openIntake = intakes[0];

  return (
    <>
      {/* 1. Hero: full-screen campus film loop (aerials, library, labs) pinned under the header; the page below slides up over it (benchmark: arizona.edu) */}
      {/* Fits the screen under the header so nothing is cut off while pinned. On very short screens (phones held sideways) it stops pinning and grows with its content. */}
      <section className="sticky top-[4.5rem] z-0 isolate flex h-[calc(100svh-4.5rem)] flex-col overflow-hidden bg-slate-900 xl:top-20 xl:h-[calc(100svh-5rem)] [@media(max-height:540px)]:static [@media(max-height:540px)]:h-auto">
        <HeroVideo
          poster="/media/video/hero/kcu-hero-v4-poster.webp"
          alt="The King Ceasor University campus on Bunga Hill from the air, with its library and laboratories"
          large={{ h264: "/media/video/hero/kcu-hero-v4-1920.mp4", av1: "/media/video/hero/kcu-hero-v4-1920-av1.mp4", width: 1920, height: 1080 }}
          medium={{ h264: "/media/video/hero/kcu-hero-v4-1280.mp4", av1: "/media/video/hero/kcu-hero-v4-1280-av1.mp4", width: 1280, height: 720 }}
          portrait={{ h264: "/media/video/hero/kcu-hero-v4-portrait.mp4", av1: "/media/video/hero/kcu-hero-v4-portrait-av1.mp4", width: 544, height: 960 }}
        />
        <div className="absolute inset-0 -z-10 bg-black/45" />
        {/* Extra shade behind the centred text so it stays readable over the bright, white lab shots. */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_45%_at_50%_48%,rgb(0_0_0/0.32),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="container-x flex flex-1 items-center justify-center pb-4 pt-8 text-center sm:pt-12 [@media(max-height:620px)]:pb-16 [@media(max-height:540px)]:py-12">
          <div className="mx-auto max-w-4xl animate-fade-up">
            <p className="eyebrow justify-center text-sm text-gold-300 sm:text-[0.9375rem]">Admissions open · {openIntake.name}</p>
            <h1 className="mt-4 text-[2.75rem] leading-[1.05] lg:leading-[1.02] min-[400px]:text-5xl sm:mt-5 text-white drop-shadow-[0_2px_18px_rgb(0_0_0/0.35)] sm:text-7xl lg:text-8xl [@media(max-height:540px)]:!text-5xl">
              Ignite your {/* When the heading wraps (phones, tablets) the gold block gets its own breathing room instead of touching the line above. */}
              <mark className="mark-kcu mt-2.5 inline-block leading-[1.12] lg:mt-0">future.</mark>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-white/90 sm:mt-7 sm:text-xl [@media(max-height:540px)]:!text-lg">
              <span className="sm:hidden">A chartered university in Kampala for medicine, health, law, business, computing and energy.</span>
              <span className="hidden sm:inline">A chartered university in Kampala, offering internationally recognised medicine and career-focused degrees in health, law, business, computing and energy.</span>
            </p>
            <div className="mt-7 flex flex-col items-center gap-2.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3">
              <Button href={site.applyUrl} variant="gold" size="lg" className="max-sm:h-12 max-sm:w-full max-sm:max-w-[18rem]">Apply now</Button>
              <Button href="/intake" variant="ghost-light" size="lg" className="max-sm:h-12 max-sm:w-full max-sm:max-w-[18rem]">{openIntake.name}</Button>
            </div>
            {openIntake.closes && <p className="mt-5 text-sm text-white/85 sm:mt-6">Applications close on {openIntake.closes}.</p>}
          </div>
        </div>
        <a href="#get-started" aria-label="Scroll to explore KCU" className="mx-auto mb-16 grid size-12 shrink-0 place-items-center rounded-full text-white/90 transition hover:text-white lg:mb-24 [@media(max-height:620px)]:hidden">
          <ChevronDown className="size-9 animate-bounce motion-reduce:animate-none" aria-hidden />
        </a>
      </section>

      {/* Everything after the hero rides on one raised layer with rounded top corners, so it slides over the pinned hero. */}
      <div id="get-started" className="relative z-10 overflow-clip rounded-t-[1.75rem] bg-white shadow-[0_-24px_48px_-16px_rgb(0_0_0/0.45)] sm:rounded-t-[3rem]">
      {/* 2. Action band: find a programme · proof · I am a… (benchmark: ASU) */}
      <ActionBand />

      {/* 3. Schools */}
      <Section>
        <SectionHeading
          eyebrow="Our schools"
          title="Three schools, one ambition"
          highlight="one ambition"
          intro="Each school combines strong academic foundations with hands-on practice, industry partners and community engagement."
          action={<TextLink href="/schools">About our schools</TextLink>}
        />
        <div className="grid gap-8 lg:grid-cols-3">
          {schools.map((school, i) => (
            <Reveal key={school.slug} delay={i * 100}>
              <Link href={`/schools/${school.slug}`} className="group flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-slate-100">
                  <Image src={school.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="relative -mt-12 mr-6 flex-1 bg-white p-6 shadow-card sm:p-7">
                  <p className="text-sm font-semibold text-primary-700">
                    {school.shortName} · {programmes.filter((p) => p.school === school.slug).length} programmes
                  </p>
                  <h3 className="mt-2 text-xl underline-offset-4 group-hover:underline sm:text-2xl">{schoolHeadlines[school.slug] ?? school.shortName}</h3>
                  <p className="mt-2 text-slate-600">{school.tagline}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4. Stories of excellence (benchmark: ASU) */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Proud moments"
          title="Stories of excellence"
          highlight="excellence"
          intro="Competition wins, innovations and milestones from our students and staff."
          action={<TextLink href="/news">All news</TextLink>}
        />
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {excellence.map((a) => (
            <NewsCard key={a.slug} article={a} />
          ))}
        </div>
      </Section>

      {/* 5. The KCU difference: mission statement + research pillars (benchmark: ASU charter line, SMU research themes) */}
      <Section>
        <p className="eyebrow mb-4">The KCU difference</p>
        <blockquote className="heading max-w-5xl text-3xl leading-[1.15] text-ink sm:text-5xl">
          A holistic education through inventive teaching, learning and research, for <mark className="mark-kcu">socio-economic transformation</mark>.
        </blockquote>
        <p className="mt-5 font-semibold text-slate-600">KCU mission statement</p>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {researchPillars.map((p) => (
            <Link key={p.title} href={p.href} className="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-sm bg-slate-900 p-7 text-white">
              <Image src={asset(p.image)} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              <span className="relative">
                <span className="text-sm font-semibold text-gold-300">Research pillar</span>
                <span className="heading mt-2 block text-3xl leading-tight text-white">{p.title}</span>
                <span className="mt-3 block text-white/85">{p.text}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-white underline-offset-4 group-hover:underline">
                  Explore our research <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* 6. Learn at every stage (benchmark: ASU "Reimagining education for everyone") */}
      <Section tone="surface">
        <SectionHeading eyebrow="Study your way" title="Learn at every stage of life" highlight="every stage" intro="Whether you have just finished school or have years of work behind you, there is a way to study at KCU that fits around your life." />
        <div className="grid gap-6 md:grid-cols-3">
          {stages.map((st) => (
            <Link key={st.title} href={st.href} className="group flex flex-col border-t-4 border-primary-600 bg-white p-7 transition hover:shadow-lift">
              <span className="text-sm font-semibold text-primary-700">{st.count}</span>
              <span className="heading mt-2 text-2xl text-ink underline-offset-4 group-hover:underline">{st.title}</span>
              <span className="mt-3 flex-1 text-slate-600">{st.text}</span>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-ink">
                {st.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* 7. Explore Bunga Hill: one card per place, each opening that stop of the virtual tour (benchmark: ASU "One university, many places") */}
      <Section>
        <SectionHeading eyebrow="Life at KCU" title="Explore Bunga Hill" highlight="Bunga Hill" intro="Labs, courtrooms, the library and the sports ground. Step inside each one in the virtual tour." action={<TextLink href="/visit/campus-map">Campus map</TextLink>} />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0" aria-label="Places on campus">
          {tourStops.slice(1).map((stop) => (
            <li key={stop.slug} className="w-64 shrink-0 snap-start sm:w-72">
              <Link href={`/visit/virtual-tour#${stop.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-sm bg-slate-900">
                <Image src={asset(stop.image)} alt={stop.alt} fill sizes="288px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="heading block text-xl leading-tight text-white">{stop.title}</span>
                  <span className="mt-3 inline-flex h-9 items-center rounded-full bg-gold-400 px-4 text-sm font-bold text-ink">Virtual tour</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 8. News and events together */}
      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="News" title="Latest from KCU" action={<TextLink href="/news">All news</TextLink>} />
            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {latest.slice(0, 5).map((a) => (
                <li key={a.slug}>
                  <Link href={`/news/${a.slug}`} className="group block py-4">
                    <span className="text-sm text-slate-500">
                      <span className="font-semibold text-primary-700">{a.category}</span> · {formatDate(a.date)}
                    </span>
                    <span className="mt-1 block font-semibold leading-snug text-ink group-hover:underline group-hover:underline-offset-4 sm:text-lg">{a.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Events" title="Coming up" action={<TextLink href="/events">All events</TextLink>} />
            <div className="space-y-4">
              {upcoming.map((e) => (
                <EventCard key={e.slug} event={e} />
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 9. Start your KCU story: full-width photo with an overlapping panel (benchmark: ASU "Carve your path") */}
      <section className="relative isolate overflow-hidden">
        <Image src="/images/kcu-2026/graduates-celebrating.webp" alt="KCU graduates celebrating at graduation" fill sizes="100vw" className="-z-10 object-cover" />
        <div className="container-x py-16 sm:py-24">
          <div className="max-w-xl bg-white p-8 shadow-lift sm:p-10">
            <h2 className="text-3xl sm:text-4xl">
              Start your <mark className="mark-kcu">KCU story</mark>
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Join a chartered university where practical training, caring lecturers and a green campus on Bunga Hill help you graduate ready for work, anywhere in the world.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/visit" icon={false}>Visit KCU</Button>
              <Button href="/request-information" icon={false}>Request information</Button>
              <Button href={site.applyUrl} variant="gold">Apply now</Button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Partner with KCU (benchmark: SMU "Bridging Asia and the World") */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">Global & industry partnerships</p>
            <h2 className="text-3xl sm:text-4xl">
              Partner with <mark className="mark-kcu">KCU</mark>
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              We work with universities, referral hospitals, companies and government on teaching, placements and research. Tell us what you have in mind and we will find the right people.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/employers">Work with our graduates</Button>
              <Button href="/research#collaborate" variant="outline" icon={false}>Research collaboration</Button>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:col-span-7">
            {partners.slice(0, 6).map((p) => (
              <li key={p.name} className="flex h-28 items-center justify-center bg-white p-6" title={`${p.name}, ${p.country}`}>
                <div className="relative h-full w-full">
                  <Image src={p.logo} alt={p.name} fill sizes="200px" className={`object-contain ${p.dark ? "invert" : ""}`} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      </div>
    </>
  );
}
