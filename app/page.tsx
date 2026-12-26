"use client";

import { useEffect, useRef } from "react";

export default function HeroClean() {
  const nomorWA = "6298525032522";
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;

      rafId = window.requestAnimationFrame(() => {
        const y = window.scrollY;

        if (bgRef.current) {
          bgRef.current.style.transform = `translate3d(0, ${y * 0.3}px, 0) scale(1.15)`;
        }

        if (contentRef.current) {
          contentRef.current.style.transform = `translate3d(0, ${y * 0.1}px, 0)`;
          contentRef.current.style.opacity = `${Math.max(1 - y / 700, 0)}`;
        }

        rafId = null;
      });
    };

    // Set posisi awal
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const bgImage =
    "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=2000&q=90";

  const features = [
    {
      number: "01",
      title: "UNIT TERKURASI",
      description: "Pilihan kendaraan dengan kondisi terpilih.",
    },
    {
      number: "02",
      title: "DOKUMEN JELAS",
      description: "STNK dan BPKB dengan legalitas terjamin.",
    },
    {
      number: "03",
      title: "TRANSAKSI AMAN",
      description: "Proses pembelian transparan dan terpercaya.",
    },
  ];

  return (
    <section className="relative isolate flex min-h-[calc(100svh-76px)] flex-col overflow-hidden bg-[#090909] text-white">
      {/* BACKGROUND WITH PARALLAX */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: `url(${bgImage})`,
          transform: "translate3d(0, 0, 0) scale(1.15)",
        }}
      />

      {/* OVERLAY */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#090909] via-[#090909]/85 to-[#090909]/35" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/30" />

      {/* MAIN CONTENT */}
      <div
        ref={contentRef}
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-10 will-change-transform sm:px-10"
      >
        <div className="max-w-3xl">
          {/* LABEL */}
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-10 bg-red-600" />
            <p className="text-[10px] font-black tracking-[0.35em] text-red-500 sm:text-xs">
              ANDRIAN MOTOR / AUTOMOTIVE SHOWROOM
            </p>
          </div>

          {/* HEADING */}
          <h1 className="mt-6 text-5xl font-black uppercase leading-[0.95] tracking-[-0.045em] sm:text-7xl lg:text-[82px]">
            FIND YOUR
            <br />
            NEXT
            <br />
            <span className="text-red-600">MACHINE.</span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-6 max-w-xl border-l-2 border-red-600 pl-4 text-sm leading-7 text-neutral-300 sm:text-base">
            Temukan kendaraan pilihan dengan kualitas terkurasi,
            dokumen lengkap, dan proses transaksi yang transparan.
            Karena setiap perjalanan dimulai dari pilihan yang tepat.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="catalog"
              className="group flex items-center gap-5 bg-red-600 px-7 py-4 text-xs font-black tracking-widest text-white transition hover:bg-red-700"
            >
              EXPLORE CATALOG
              <span className="text-lg transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href={`https://wa.me/${nomorWA}?text=${encodeURIComponent(
                "Halo AndrianMotor, saya ingin mengetahui unit kendaraan yang tersedia."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 border border-white/30 bg-black/20 px-7 py-4 text-xs font-black tracking-widest text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-black"
            >
              CONTACT SHOWROOM ↗
            </a>
          </div>
        </div>

        {/* FEATURES */}
        <div className="mt-12 grid grid-cols-1 border-t border-white/15 sm:grid-cols-3 lg:mt-14">
          {features.map((item) => (
            <div
              key={item.number}
              className="border-b border-white/10 py-4 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0"
            >
              <span className="text-xs font-black tracking-widest text-red-600">
                / {item.number}
              </span>

              <h3 className="mt-2 text-xs font-black tracking-[0.15em] text-white">
                {item.title}
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}