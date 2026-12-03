import type { Person } from "@/content/people";

/** Full biographies for a group of people, each opening on click. People without a biography are left out. */
export function Biographies({ people, title = "Biographies" }: { people: Person[]; title?: string }) {
  const withBio = people.filter((p) => p.bio?.length);
  if (!withBio.length) return null;
  return (
    <div className="mt-12">
      <h3 className="text-xl">{title}</h3>
      <ul className="mt-4 divide-y divide-slate-200 rounded-2xl bg-white ring-1 ring-slate-200">
        {withBio.map((p) => (
          <li key={p.name}>
            <details className="group px-5 py-4 sm:px-6">
              <summary className="flex cursor-pointer items-center justify-between gap-6">
                <span>
                  <span className="block font-semibold text-ink">{p.name}</span>
                  <span className="block text-sm text-slate-500">{p.role}</span>
                </span>
                <span aria-hidden className="text-2xl leading-none text-slate-400 transition group-open:rotate-45">+</span>
              </summary>
              <div className="mt-4 max-w-3xl space-y-4 text-slate-600">
                {p.bio!.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}
