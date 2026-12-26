import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PublicationsClient } from "@/components/PublicationsClient";
import { PublicationsHero } from "@/components/PublicationsHero";
import { PUBLICATIONS_DATA } from "@/lib/publications-data";

export const metadata: Metadata = {
  title: "Publications - Raamed (by Raaonline)",
  description:
    "Explore peer-reviewed medical research papers, clinical reviews, case studies, and academic journals authored by Raamed faculty and medical educators.",
};

export default function PublicationsPage() {
  const uniqueJournals = new Set(PUBLICATIONS_DATA.map((p) => p.journal)).size;
  const uniqueAuthors = new Set(PUBLICATIONS_DATA.flatMap((p) => p.authors)).size;
  const uniqueSpecialties = new Set(PUBLICATIONS_DATA.map((p) => p.specialty)).size;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <Navbar />

      <main className="flex-1">
        <PublicationsHero
          totalPublications={PUBLICATIONS_DATA.length}
          totalJournals={uniqueJournals}
          totalAuthors={uniqueAuthors}
          totalSpecialties={uniqueSpecialties}
        />
        <PublicationsClient />
      </main>

      <Footer />
    </div>
  );
}
