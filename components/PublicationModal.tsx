"use client";

import { useEffect } from "react";
import {
  buildAmaCitation,
  formatPublicationDate,
  type Publication,
} from "@/lib/publications-data";
import {
  BookOpenIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  UsersIcon,
} from "./Icons";

interface PublicationModalProps {
  publication: Publication | null;
  onClose: () => void;
}

export function PublicationModal({ publication, onClose }: PublicationModalProps) {
  useEffect(() => {
    if (!publication) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [publication, onClose]);

  if (!publication) return null;

  const citation = buildAmaCitation(publication);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#001a26]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="publication-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-gradient-to-r from-[#f2fcfe] to-white px-6 py-5">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#007db3] px-2.5 py-0.5 text-xs font-semibold text-white">
                {publication.category}
              </span>
              <span className="rounded-full border border-[#bce3f3] bg-white px-2.5 py-0.5 text-xs font-medium text-[#007db3]">
                {publication.specialty}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                <ClockIcon className="h-3.5 w-3.5" />
                {publication.readTime}
              </span>
            </div>
            <h2
              id="publication-modal-title"
              className="text-xl font-bold leading-snug text-[#002b3e] sm:text-2xl"
            >
              {publication.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close publication preview"
            className="shrink-0 rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-6 space-y-6">
          {/* Metadata strip */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#d6eef7] bg-[#f2fcfe]/70 p-4 text-sm sm:grid-cols-2">
            <div className="flex items-start gap-2.5 sm:col-span-2">
              <UsersIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#007db3]" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Authors
                </p>
                <p className="font-medium text-[#002b3e]">
                  {publication.authors.join(", ")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <BookOpenIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#007db3]" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Journal / Publication
                </p>
                <p className="font-medium text-[#002b3e]">
                  {publication.journal}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#007db3]" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Published Date
                </p>
                <p className="font-medium text-[#002b3e]">
                  {formatPublicationDate(publication.publishedDate)}
                </p>
              </div>
            </div>
          </div>

          {/* Abstract */}
          <div>
            <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-[#002b3e]">
              Abstract
            </h3>
            <p className="text-[0.96rem] leading-relaxed text-slate-700">
              {publication.abstract}
            </p>
          </div>

          {/* Key Takeaways */}
          <div>
            <h3 className="mb-2.5 text-sm font-bold uppercase tracking-wider text-[#002b3e]">
              Key Clinical Takeaways
            </h3>
            <ul className="space-y-2">
              {publication.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-700"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#007db3]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {publication.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#e8f6fc] px-3 py-1 text-xs font-medium text-[#005f87]"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Citation box */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Suggested Citation (AMA)
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">{citation}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 bg-slate-50/70 px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#007db3] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#006996] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
