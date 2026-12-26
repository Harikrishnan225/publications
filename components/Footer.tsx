"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MailIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { NeftPaymentModal } from "./NeftPaymentModal";

export function Footer() {
  const [neftOpen, setNeftOpen] = useState(false);

  return (
    <>
      <footer className="mt-auto bg-[#01121a] text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 py-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand summary */}
            <div className="lg:col-span-4">
              <Link href="/" className="inline-block">
                <Image
                  src="/assets/logo-small.webp"
                  alt="RaaOnline logo"
                  width={120}
                  height={60}
                  className="h-[54px] w-auto object-contain"
                />
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
                Raamed (by Raaonline) delivers evidence-based medical education,
                specialty courses, and peer-reviewed academic publications for
                students, residents, and practicing clinicians.
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#6cc6eb]">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <Link href="/home" className="transition hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="transition hover:text-white">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="transition hover:text-white">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/publications" className="transition hover:text-white">
                    Publications
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources & Policies */}
            <div className="lg:col-span-3">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#6cc6eb]">
                Resources &amp; Legal
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <Link href="/packages" className="transition hover:text-white">
                    Packages
                  </Link>
                </li>
                <li>
                  <Link href="/packages/institutional-access" className="transition hover:text-white">
                    Institutional Access
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setNeftOpen(true)}
                    className="transition hover:text-white cursor-pointer"
                  >
                    Payment Via NEFT
                  </button>
                </li>
                <li>
                  <Link href="/terms-and-conditions" className="transition hover:text-white">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/refund-and-cancellation-policy" className="transition hover:text-white">
                    Refund &amp; Cancellation Policy
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="transition hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact & Apps */}
            <div className="lg:col-span-3">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#6cc6eb]">
                Contact Us
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#6cc6eb]" />
                  <span>contact@raamed.example</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#6cc6eb]" />
                  <span>+91 44 4000 0000</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#6cc6eb]" />
                  <span>Chennai, Tamil Nadu, India</span>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <Link href="/apps/ios" aria-label="RaaOnline iOS App">
                  <Image
                    src="/assets/images/footer/get-ios-app.png"
                    alt="Apple Store Logo"
                    width={132}
                    height={44}
                    className="h-[44px] w-[132px] object-contain"
                  />
                </Link>
                <Link href="/apps/android" aria-label="RaaOnline Android App">
                  <Image
                    src="/assets/images/footer/get-android-app.png"
                    alt="Play Store Logo"
                    width={132}
                    height={44}
                    className="h-[44px] w-[132px] object-contain"
                  />
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 py-4 text-center text-[0.875rem] text-slate-400">
            Copyright &copy; RAAONLINE. All rights Reserved.
          </div>
        </div>
      </footer>

      <NeftPaymentModal open={neftOpen} onClose={() => setNeftOpen(false)} />
    </>
  );
}
