import Image from "next/image";
import { Avatar } from "@/components/cards";
import type { Message } from "@/content/people";
import { asset } from "@/lib/utils";

/** A signed message (Guild President, Dean of Students, QA Director…) with the author's portrait, as set in the admin. */
export function MessageBlock({ message, eyebrow, fallbackHeading }: { message: Message; eyebrow: string; fallbackHeading?: string }) {
  const heading = message.heading || fallbackHeading;
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <div className="relative mx-auto aspect-[4/5] max-w-xs overflow-hidden rounded-2xl bg-primary-50">
            {message.image ? (
              <Image src={asset(message.image)} alt={`Portrait of ${message.name}`} fill sizes="(min-width: 1024px) 25vw, 70vw" className="object-cover object-top" />
            ) : (
              <Avatar name={message.name || "KCU"} className="size-full rounded-none text-5xl ring-0" />
            )}
          </div>
        </div>
      </div>
      <div className="lg:col-span-8">
        <p className="eyebrow mb-3">{eyebrow}</p>
        {heading && <h2 className="text-3xl sm:text-4xl">{heading}</h2>}
        <div className="mt-8 space-y-5 text-lg leading-8 text-slate-600">
          {message.message.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {message.signOff && <p className="mt-6 italic text-slate-600">{message.signOff}</p>}
        {message.name && <p className="mt-8 text-xl font-semibold text-ink">{message.name}</p>}
        {message.role && <p className="text-slate-500">{message.role}</p>}
      </div>
    </div>
  );
}
