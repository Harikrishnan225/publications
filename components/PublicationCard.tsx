"use client";

import { formatPublicationDate, type Publication } from "@/lib/publications-data";
import {
  ActivityIcon,
  ArrowRightIcon,
  AwardIcon,
  BookOpenIcon,
  CalendarIcon,
  ClockIcon,
  FileTextIcon,
  LayersIcon,
  UsersIcon,
} from "./Icons";

interface PublicationCardProps {
  publication: Publication;
  onSelect: (publication: Publication) => void;
}

const ACCENT_STYLES: Record<
  Publication["accent"],
  {
    banner: string;
    badge: string;
    iconWrap: string;
  }
> = {
  blue: {
    banner: "from-[#007db3] to-[#1393d2]",
    badge: "bg-[#f2fcfe] text-[#007db3] border-[#bce3f3]",
    iconWrap: "bg-white/15 text-white",
  },
  navy: {
    banner: "from-[#002b3e] to-[#005f87]",
    badge: "bg-[#edf4f7] text-[#002b3e] border-[#c4d9e3]",
    iconWrap: "bg-white/15 text-white",
  },
  teal: {
    banner: "from-[#0b6f8a] to-[#1597b8]",
    badge: "bg-[#eef9fc] text-[#0b6f8a] border-[#bee2ec]",
    iconWrap: "bg-white/15 text-white",
  },
  slate: {
    banner: "from-[#1f4456] to-[#007db3]",
    badge: "bg-slate-100 text-[#1f4456] border-slate-200",
    iconWrap: "bg-white/15 text-white",
  },
  rose: {
    banner: "from-[#823837] to-[#a64947]",
    badge: "bg-[#fdf3f3] text-[#a64947] border-[#edd0cf]",
    iconWrap: "bg-white/15 text-white",
  },
};

function renderCategoryIcon(category: Publication["category"]) {
  switch (category) {
    case "Research Papers":
      return <ActivityIcon className="h-5 w-5" />;
    case "Clinical Reviews":
      return <BookOpenIcon className="h-5 w-5" />;
    case "Case Studies":
      return <LayersIcon className="h-5 w-5" />;
    case "Academic Journals":
      return <FileTextIcon className="h-5 w-5" />;
    case "Conference Notes":
      return <AwardIcon className="h-5 w-5" />;
  }
}

export function PublicationCard({ publication, onSelect }: PublicationCardProps) {
  const style = ACCENT_STYLES[publication.accent];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_2px_10px_rgba(0,43,62,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-[#9ed5ec] hover:shadow-[0_12px_28px_rgba(0,125,179,0.12)]">
      {/* Editorial thumbnail banner */}
      <div
        className={`relative flex h-36 flex-col justify-between overflow-hidden bg-gradient-to-br p-5 ${style.banner}`}
      >
        <div className="relative flex items-center justify-end gap-2">
          <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${style.iconWrap}`}>
            {renderCategoryIcon(publication.category)}
          </span>
        </div>

        <div className="relative">
          <p className="truncate text-xs font-medium uppercase tracking-wider text-white/80">
            {publication.specialty}
          </p>
          <p className="mt-0.5 truncate text-sm font-semibold text-white">
            {publication.journal}
          </p>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}
          >
            {publication.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
            <ClockIcon className="h-3.5 w-3.5" />
            {publication.readTime}
          </span>
        </div>

        <h3 className="line-clamp-2 text-[1.08rem] font-bold leading-snug text-[#002b3e] transition group-hover:text-[#007db3]">
          {publication.title}
        </h3>

        <div className="mt-3 space-y-1.5 text-xs text-slate-600">
          <p className="flex items-start gap-1.5">
            <UsersIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#007db3]" />
            <span className="line-clamp-1">{publication.authors.join(", ")}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <CalendarIcon className="h-3.5 w-3.5 shrink-0 text-[#007db3]" />
            <span>Published {formatPublicationDate(publication.publishedDate)}</span>
          </p>
        </div>

        <p className="mt-3.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {publication.abstract}
        </p>

        {/* Footer action */}
        <div className="mt-auto flex items-center justify-end border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => onSelect(publication)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#007db3] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#006996] cursor-pointer"
          >
            <span>Read More</span>
            <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
