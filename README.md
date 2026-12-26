# Raamed Publications Demo (Next.js)

Responsive demo **Publications** page for **Raamed (by Raaonline)** built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Features

- **Header & Navigation**: Raamed logo, responsive navigation (`Home`, `About`, `Services`, `Publications`, `Contact`) with `Publications` highlighted as active, search/auth buttons, and mobile/tablet slide-over drawer.
- **Publications Hero Section**: `"Our Publications"` banner with Raamed blue/navy theme, summary statistics, and editorial medical research illustration.
- **Publications Listing**:
  - Featured publication spotlight
  - Live search across title, authors, journal, specialty, abstract, and tags
  - Category filter tabs with counts (`All`, `Research Papers`, `Clinical Reviews`, `Case Studies`, `Academic Journals`, `Conference Notes`)
  - Sorting (`Newest First`, `Oldest First`, `Title (A–Z)`)
  - Responsive card-based grid with publication metadata and **Read More / View Publication** buttons
- **Publication Detail Modal**: Full abstract, metadata, key clinical takeaways, tags, and suggested AMA citation.
- **Footer**: Raamed branding, quick navigation links, placeholder contact details, store badges, and NEFT payment details modal.

> Both `/` and `/publications` render the Publications page using placeholder data from [`lib/publications-data.ts`](lib/publications-data.ts). Other navigation links (`/home`, `/about`, `/services`, `/contact`, `/packages`, `/search`, `/login`, `/signup`, etc.) resolve to `404` as this demo contains only the Publications page.

## Getting Started Locally

### Prerequisites

- Node.js 20+ (recommended)
- npm

### Installation & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or [http://localhost:3000/publications](http://localhost:3000/publications)) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint checks |

## Project Structure

```text
app/
  page.tsx                 # Raamed Publications page (root route)
  publications/page.tsx    # Re-exports the Publications page at /publications
  globals.css              # Tailwind v4 theme & Raamed brand tokens
  layout.tsx               # Root layout with Inter font & metadata
components/
  Navbar.tsx               # Responsive header with active Publications link
  Footer.tsx               # Branded footer with links, contact details & NEFT modal
  NeftPaymentModal.tsx     # NEFT bank details modal
  PublicationsHero.tsx     # Hero banner, stats & illustration
  PublicationsClient.tsx   # Search, category filters, sort, spotlight & grid
  PublicationCard.tsx      # Publication card component
  PublicationModal.tsx     # Detail preview modal & suggested citation
  Icons.tsx                # Inline SVG icons
lib/
  publications-data.ts     # Placeholder publications dataset & helpers
public/assets/             # Raamed logo, store badges & publications hero image
```

## Branding Tokens

- Primary Blue: `#007db3`
- Sky Blue: `#1393d2`
- Brand Brown: `#a64947`
- Secondary Ice Blue: `#f2fcfe`
- Dark Navy: `#002b3e`
- Footer Background: `#01121a`
- Font: `Inter` (via `next/font/google`)
