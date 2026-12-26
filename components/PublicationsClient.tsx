"use client";

import { useMemo, useState } from "react";
import {
  formatPublicationDate,
  PUBLICATION_CATEGORIES,
  PUBLICATIONS_DATA,
  type Publication,
  type PublicationCategory,
} from "@/lib/publications-data";
import {
  ArrowRightIcon,
  BookOpenIcon,
  CalendarIcon,
  SearchIcon,
  UsersIcon,
} from "./Icons";
import { PublicationCard } from "./PublicationCard";
import { PublicationModal } from "./PublicationModal";

type SortOption = "newest" | "oldest" | "title";

export function PublicationsClient() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | PublicationCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [activePublication, setActivePublication] = useState<Publication | null>(null);

  const featuredPublication = useMemo(
    () => PUBLICATIONS_DATA.find((pub) => pub.featured) ?? PUBLICATIONS_DATA[0],
    []
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PUBLICATIONS_DATA.length };
    for (const pub of PUBLICATIONS_DATA) {
      counts[pub.category] = (counts[pub.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredPublications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PUBLICATIONS_DATA.filter((pub) => {
      const matchesCategory =
        selectedCategory === "All" || pub.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        pub.title.toLowerCase().includes(q) ||
        pub.authors.some((a) => a.toLowerCase().includes(q)) ||
        pub.journal.toLowerCase().includes(q) ||
        pub.specialty.toLowerCase().includes(q) ||
        pub.abstract.toLowerCase().includes(q) ||
        pub.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "newest") {
        return b.publishedDate.localeCompare(a.publishedDate);
      }
      if (sortBy === "oldest") {
        return a.publishedDate.localeCompare(b.publishedDate);
      }
      return a.title.localeCompare(b.title);
    });
  }, [selectedCategory, searchQuery, sortBy]);

  const showSpotlight =
    selectedCategory === "All" && searchQuery.trim() === "" && sortBy === "newest";

  const gridPublications = showSpotlight
    ? filteredPublications.filter((pub) => pub.id !== featuredPublication.id)
    : filteredPublications;

  function resetFilters() {
    setSelectedCategory("All");
    setSearchQuery("");
    setSortBy("newest");
  }

  return (
    <section className="w-full py-10 md:py-14">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Search & Filter Toolbar */}
        <div className="rounded-2xl border border-[#d6eef7] bg-white p-4 shadow-[0_4px_18px_rgba(0,43,62,0.05)] sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, author, journal, specialty, or keyword..."
                aria-label="Search publications"
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-[#002b3e] outline-none transition placeholder:text-slate-400 focus:border-[#007db3] focus:bg-white focus:ring-2 focus:ring-[#007db3]/15"
              />
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="pub-sort" className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                Sort by
              </label>
              <select
                id="pub-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-[#002b3e] outline-none transition focus:border-[#007db3] focus:ring-2 focus:ring-[#007db3]/15 cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Title (A–Z)</option>
              </select>
            </div>
          </div>

          {/* Category filter pills */}
          <div
            role="tablist"
            aria-label="Filter publications by category"
            className="mt-4 flex flex-wrap gap-2"
          >
            {PUBLICATION_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer sm:text-[0.82rem] ${
                    active
                      ? "border-[#007db3] bg-[#007db3] text-white shadow-xs"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[#9ed5ec] hover:bg-[#f2fcfe] hover:text-[#007db3]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active ? "bg-white/25 text-white" : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {categoryCounts[category] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Publication Spotlight */}
        {showSpotlight && featuredPublication ? (
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#bce3f3] bg-gradient-to-br from-[#002b3e] via-[#00577c] to-[#007db3] text-white shadow-[0_14px_36px_rgba(0,43,62,0.14)]">
            <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#fda434] px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[#002b3e]">
                    Featured Publication
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-0.5 text-xs font-medium text-white">
                    {featuredPublication.category}
                  </span>
                </div>

                <h2 className="text-2xl font-bold leading-snug text-white sm:text-[1.75rem]">
                  {featuredPublication.title}
                </h2>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-sky-100 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <UsersIcon className="h-4 w-4 text-[#8ad8f8]" />
                    {featuredPublication.authors.join(", ")}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpenIcon className="h-4 w-4 text-[#8ad8f8]" />
                    {featuredPublication.journal}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarIcon className="h-4 w-4 text-[#8ad8f8]" />
                    {formatPublicationDate(featuredPublication.publishedDate)}
                  </span>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-sky-50/95 sm:text-[0.96rem]">
                  {featuredPublication.abstract}
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
                <button
                  type="button"
                  onClick={() => setActivePublication(featuredPublication)}
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#007db3] shadow-sm transition hover:bg-[#f2fcfe] cursor-pointer"
                >
                  <span>View Publication</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {/* Results header */}
        <div className="mt-8 mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-[#002b3e] sm:text-2xl">
            {selectedCategory === "All"
              ? showSpotlight
                ? "Recent Publications"
                : "All Publications"
              : selectedCategory}
          </h2>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">
              Showing{" "}
              <strong className="font-semibold text-[#002b3e]">
                {filteredPublications.length}
              </strong>{" "}
              {filteredPublications.length === 1 ? "publication" : "publications"}
            </span>
            {selectedCategory !== "All" || searchQuery.trim() !== "" || sortBy !== "newest" ? (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-[#007db3] underline underline-offset-4 hover:text-[#005f87] cursor-pointer"
              >
                Reset filters
              </button>
            ) : null}
          </div>
        </div>

        {/* Grid */}
        {gridPublications.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {gridPublications.map((publication) => (
              <PublicationCard
                key={publication.id}
                publication={publication}
                onSelect={setActivePublication}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#bce3f3] bg-[#f2fcfe] px-6 py-14 text-center">
            <BookOpenIcon className="mx-auto mb-3 h-10 w-10 text-[#007db3]/70" />
            <h3 className="text-lg font-bold text-[#002b3e]">
              No matching publications found
            </h3>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
              Try adjusting your search keywords or switching back to all
              categories to explore the full Raamed demo library.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-lg bg-[#007db3] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#006996] cursor-pointer"
            >
              Show All Publications
            </button>
          </div>
        )}
      </div>

      <PublicationModal
        publication={activePublication}
        onClose={() => setActivePublication(null)}
      />
    </section>
  );
}
