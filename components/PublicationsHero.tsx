import Image from "next/image";
import { AwardIcon, BookOpenIcon, FileTextIcon, LayersIcon } from "./Icons";

interface PublicationsHeroProps {
  totalPublications: number;
  totalJournals: number;
  totalAuthors: number;
  totalSpecialties: number;
}

export function PublicationsHero({
  totalPublications,
  totalJournals,
  totalAuthors,
  totalSpecialties,
}: PublicationsHeroProps) {
  const stats = [
    { label: "Publications", value: totalPublications, icon: FileTextIcon },
    { label: "Journals & Proceedings", value: totalJournals, icon: BookOpenIcon },
    { label: "Contributing Authors", value: totalAuthors, icon: AwardIcon },
    { label: "Specialties Covered", value: totalSpecialties, icon: LayersIcon },
  ];

  return (
    <section className="w-full border-b border-[#d6eef7] bg-gradient-to-br from-[#f2fcfe] via-white to-[#e6f6fc]">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:px-10">
        {/* Left copy */}
        <div className="lg:col-span-7">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#bce3f3] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#007db3] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#1393d2]" />
            Raamed Academic Library
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#002b3e] sm:text-4xl lg:text-5xl">
            Our <span className="text-[#1393d2]">Publica</span>
            <span className="text-[#a64947]">tions</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
            Explore peer-reviewed research papers, clinical reviews, case
            studies, and academic journals authored by Raamed faculty and
            medical educators. Built to translate evolving clinical evidence into
            practical guidance for everyday practice and exam preparation.
          </p>

          {/* Compact stats bar */}
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {stats.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-xl border border-[#d6eef7] bg-white/90 px-4 py-3.5 shadow-[0_2px_10px_rgba(0,125,179,0.06)]"
              >
                <div className="flex items-center gap-2 text-[#007db3]">
                  <Icon className="h-4 w-4 shrink-0" />
                  <dt className="text-[11px] font-medium text-slate-500 sm:text-xs">
                    {label}
                  </dt>
                </div>
                <dd className="mt-1.5 text-2xl font-bold text-[#002b3e]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right visual */}
        <div className="flex justify-center lg:col-span-5">
          <div className="relative w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#d6eef7] bg-[#f2fcfe] p-3 shadow-[0_12px_36px_rgba(0,43,62,0.08)]">
            <Image
              src="/assets/images/publications-hero.jpg"
              alt="Illustration of medical journals, ECG research paper, and clinical analytics"
              width={640}
              height={480}
              priority
              className="h-auto w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
