"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type MenuItem = {
  label: string;
  href: string;
};

const MENU_ITEMS: MenuItem[] = [
  { label: "BERANDA", href: "/" },
  { label: "KATALOG", href: "/catalog" },
  { label: "CARA BELI", href: "/cara-beli" },
  { label: "LOKASI", href: "/lokasi" },
];

export default function Navbar() {
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const closeMenu = () => setMenuTerbuka(false);

  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;

      rafId = window.requestAnimationFrame(() => {
        const scrolled = window.scrollY > 16;
        setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
        rafId = null;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-[60] border-b transition-all duration-300 ${
          isScrolled
            ? "border-white/15 bg-[#090909]/95 shadow-lg shadow-black/40 backdrop-blur-xl"
            : "border-white/10 bg-[#090909]/80 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-300 lg:px-10 ${
            isScrolled ? "h-[66px]" : "h-[76px]"
          }`}
        >
          {/* BRAND */}
          <Link
            href="/"
            onClick={closeMenu}
            className="group flex items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center bg-red-600 text-white">
              <span className="text-xl font-black italic">AM</span>
            </span>

            <span className="flex flex-col leading-none">
              <span className="text-xl font-black tracking-tight text-white">
                ANDRIAN<span className="text-red-500">MOTOR</span>
              </span>

              <span className="mt-1 text-[9px] font-semibold tracking-[0.3em] text-neutral-500">
                AUTOMOTIVE SHOWROOM
              </span>
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden h-full items-center gap-10 md:flex"
          >
            {MENU_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="group relative flex h-full items-center text-[11px] font-bold tracking-[0.15em] text-neutral-400 transition-colors hover:text-white"
              >
                {item.label}

                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* DESKTOP CTA */}
          <div className="hidden md:block">
            <Link
              href="/kontak"
              className="group flex items-center gap-3 bg-white px-5 py-3 text-black transition-colors hover:bg-red-600 hover:text-white"
            >
              <span className="text-[11px] font-black tracking-widest">
                HUBUNGI KAMI
              </span>

              <span className="text-lg transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            type="button"
            onClick={() => setMenuTerbuka((prev) => !prev)}
            aria-label={menuTerbuka ? "Tutup Menu" : "Buka Menu"}
            aria-expanded={menuTerbuka}
            className="relative z-[70] flex h-10 w-10 items-center justify-center border border-white/15 text-white transition hover:border-red-600 hover:bg-red-600 md:hidden"
          >
            <span className="text-xl">
              {menuTerbuka ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </header>

      {/* MOBILE FULLSCREEN OVERLAY */}
      <div
        className={`fixed inset-0 z-50 bg-[#090909] transition-all duration-500 ease-in-out md:hidden ${
          menuTerbuka
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-3 opacity-0"
        }`}
      >
        <div className="flex h-full flex-col px-7 pb-10 pt-28">
          {/* MENU LABEL */}
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-red-600" />

            <span className="text-[10px] font-black tracking-[0.3em] text-red-500">
              ANDRIAN MOTOR / MENU
            </span>
          </div>

          {/* MENU LINKS */}
          <nav
            aria-label="Navigasi Mobile"
            className="mt-12 flex flex-col"
          >
            {MENU_ITEMS.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="group flex items-center justify-between border-b border-white/10 py-6 transition-colors hover:border-red-600"
              >
                <span className="text-3xl font-black tracking-tight text-white transition-colors group-hover:text-red-500">
                  {item.label}
                </span>

                <span className="text-xs font-bold tracking-widest text-neutral-600">
                  0{index + 1}
                </span>
              </Link>
            ))}
          </nav>

          {/* BOTTOM CTA */}
          <div className="mt-auto">
            <p className="mb-4 text-[10px] font-bold tracking-[0.2em] text-neutral-500">
              NEED HELP FINDING YOUR NEXT VEHICLE?
            </p>

            <Link
              href="/kontak"
              onClick={closeMenu}
              className="flex items-center justify-between bg-red-600 px-6 py-5 text-white transition hover:bg-red-700"
            >
              <span className="text-xs font-black tracking-widest">
                HUBUNGI SHOWROOM
              </span>

              <span className="text-xl">↗</span>
            </Link>

            <p className="mt-8 text-[9px] font-bold tracking-[0.3em] text-neutral-700">
              ANDRIAN MOTOR — AUTOMOTIVE SHOWROOM
            </p>
          </div>
        </div>
      </div>
    </>
  );
}