"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CloseIcon, MenuIcon, SearchIcon } from "./Icons";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 shadow-[0_1px_4px_rgba(0,0,0,0.05)] backdrop-blur">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-[74px] w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10"
        >
          {/* Left: Brand */}
          <Link
            href="/"
            aria-label="Raamed Home"
            className="flex items-center gap-2 whitespace-nowrap no-underline"
          >
            <Image
              src="/assets/logo-small.webp"
              alt="Raamed logo"
              width={118}
              height={58}
              priority
              className="h-[50px] w-auto object-contain"
            />
          </Link>

          {/* Right: Desktop actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/search"
              aria-label="Search"
              title="Search"
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-semibold text-[#007db3] transition hover:bg-[#f2fcfe]"
            >
              <SearchIcon className="h-4 w-4" />
              <span className="hidden xl:inline">Search</span>
            </Link>

            <Link
              href="/login"
              className="rounded-md bg-[#f2fcfe] px-4 py-2 text-sm font-bold text-[#007db3] transition hover:bg-[#dff6fb]"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded-md bg-[#007db3] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#006996]"
            >
              Signup
            </Link>
          </div>

          {/* Mobile / Tablet controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/search"
              aria-label="Search"
              className="inline-flex items-center rounded-md p-2 text-[#007db3] hover:bg-[#f2fcfe]"
            >
              <SearchIcon className="h-5 w-5" />
            </Link>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="rounded-md border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile / Tablet slide-over drawer */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            aria-label="Mobile navigation"
            className="flex h-full w-4/5 max-w-xs flex-col bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <Image
                src="/assets/logo-small.webp"
                alt="Raamed logo"
                width={98}
                height={48}
                className="h-10 w-auto object-contain"
              />
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="rounded-full p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-auto flex gap-2 border-t border-slate-100 pt-4">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-md bg-[#f2fcfe] px-4 py-2.5 text-center text-sm font-bold text-[#007db3]"
              >
                Login
              </Link>
              <Link
                href="/signup"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-md bg-[#007db3] px-4 py-2.5 text-center text-sm font-bold text-white"
              >
                Signup
              </Link>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
