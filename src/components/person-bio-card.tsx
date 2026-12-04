"use client";

import { useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { Person } from "@/content/people";
import { asset, initials } from "@/lib/utils";

/** Same look as PersonCard in cards.tsx (kept separate so this client component stays small). */
function Card({ person }: { person: Person }) {
  return (
    <span className="block">
      <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50">
        {person.image ? (
          <Image
            src={asset(person.image)}
            alt={`Portrait of ${person.name}`}
            fill
            sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <span className="grid h-full place-items-center">
            <span className="heading text-4xl text-slate-300">{initials(person.name)}</span>
          </span>
        )}
      </span>
      <span className="mt-4 block font-semibold leading-snug text-ink">{person.name}</span>
      <span className="mt-1 block text-sm text-slate-500">{person.role}</span>
    </span>
  );
}

/**
 * A person's card. When they have a biography (People → Bio in the admin), the card opens it in a modal.
 * Uses the native <dialog>: Esc closes it, focus stays inside while open and returns to the card afterwards.
 */
export function PersonBioCard({ person }: { person: Person }) {
  const dialog = useRef<HTMLDialogElement>(null);
  if (!person.bio?.length)
    return (
      <div className="group">
        <Card person={person} />
      </div>
    );

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        // Buttons centre their content vertically; self-start keeps every card top-aligned when a long name wraps.
        className="group block w-full self-start cursor-pointer rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-600"
        aria-haspopup="dialog"
      >
        <Card person={person} />
        <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 group-hover:underline group-hover:underline-offset-4">
          Read biography <span aria-hidden>→</span>
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={`Biography of ${person.name}`}
        // A click on the backdrop (the dialog element itself, outside the panel) closes it.
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto w-[min(56rem,calc(100%-2rem))] max-h-[calc(100dvh-2rem)] overflow-hidden rounded-3xl bg-white p-0 text-left shadow-lift backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
      >
        <div className="grid max-h-[calc(100dvh-2rem)] sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="relative hidden bg-gradient-to-br from-slate-100 to-slate-50 sm:block">
            {person.image && <Image src={asset(person.image)} alt={`Portrait of ${person.name}`} fill sizes="22rem" className="object-cover object-top" />}
          </div>
          <div className="flex min-h-0 flex-col">
            <div className="flex items-start gap-4 border-b border-slate-100 p-6 sm:p-8">
              {person.image && (
                <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-slate-100 sm:hidden">
                  <Image src={asset(person.image)} alt="" fill sizes="64px" className="object-cover object-top" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <h2 className="text-2xl leading-tight">{person.name}</h2>
                <p className="mt-1 font-medium text-primary-600">{person.role}</p>
              </div>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-ink"
                aria-label="Close"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="min-h-0 space-y-4 overflow-y-auto p-6 text-[0.9375rem] leading-7 text-slate-600 sm:p-8">
              {person.bio.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
