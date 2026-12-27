// app/cara-beli/page.tsx
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const STEPS = [
    {
        number: "01",
        title: "Pilih Motor",
        description:
            "Jelajahi katalog Andrian Motor dan temukan unit yang sesuai dengan kebutuhan serta budget Anda.",
        detail: "Lihat katalog unit",
    },
    {
        number: "02",
        title: "Hubungi Kami",
        description:
            "Hubungi tim Andrian Motor untuk menanyakan ketersediaan unit, detail kendaraan, dan informasi harga.",
        detail: "Konsultasi dengan tim",
    },
    {
        number: "03",
        title: "Cek Kondisi Unit",
        description:
            "Datang langsung ke showroom untuk melihat kondisi motor, memeriksa kelengkapan dokumen, dan melakukan pengecekan.",
        detail: "Kunjungi showroom",
    },
    {
        number: "04",
        title: "Proses Pembayaran",
        description:
            "Setelah sepakat dengan unit yang dipilih, tim kami akan membantu proses pembayaran dengan informasi yang jelas.",
        detail: "Transaksi transparan",
    },
    {
        number: "05",
        title: "Motor Siap Dibawa",
        description:
            "Selesaikan proses administrasi dan bawa pulang motor pilihan Anda. Terima kasih telah mempercayai Andrian Motor.",
        detail: "Nikmati motor pilihan",
    },
];

const FAQS = [
    {
        question: "Apakah motor bisa dilihat langsung?",
        answer:
            "Bisa. Anda dapat mengunjungi showroom Andrian Motor untuk melihat dan memeriksa unit secara langsung.",
    },
    {
        question: "Bagaimana cara mengetahui ketersediaan unit?",
        answer:
            "Hubungi tim Andrian Motor melalui WhatsApp dengan menyertakan nama atau link unit yang ingin ditanyakan.",
    },
    {
        question: "Apakah harga masih bisa dinegosiasikan?",
        answer:
            "Silakan konsultasikan langsung dengan tim kami untuk informasi harga dan penawaran terbaik.",
    },
    {
        question: "Apakah dokumen kendaraan bisa diperiksa?",
        answer:
            "Tentu. Anda dapat meminta informasi dan memeriksa kelengkapan dokumen kendaraan sebelum melakukan transaksi.",
    },
];

const WHATSAPP = "6289525032522";

function whatsappLink() {
    const message = encodeURIComponent(
        "Halo Andrian Motor, saya ingin bertanya mengenai proses pembelian motor."
    );

    return `https://wa.me/${WHATSAPP}?text=${message}`;
}

export default function CaraBeliPage() {
    const heroRef = useRef<HTMLDivElement | null>(null);
    const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

    useEffect(() => {
        if (
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        let rafId: number | null = null;

        const updateParallax = () => {
            const scrollY = window.scrollY;
            const viewportHeight = window.innerHeight;

            if (heroRef.current) {
                const heroOffset = Math.min(scrollY * 0.14, 72);
                heroRef.current.style.transform = `translate3d(0, ${heroOffset}px, 0)`;
            }

            numberRefs.current.forEach((el) => {
                if (!el) return;
                const rect = el.getBoundingClientRect();
                if (rect.bottom < -80 || rect.top > viewportHeight + 80) {
                    return;
                }

                const progress =
                    (rect.top + rect.height * 0.5 - viewportHeight * 0.5) /
                    viewportHeight;
                const offsetY = Math.max(Math.min(progress * -18, 18), -18);
                el.style.transform = `translate3d(0, ${offsetY}px, 0)`;
            });

            rafId = null;
        };

        const handleScroll = () => {
            if (rafId !== null) return;
            rafId = window.requestAnimationFrame(updateParallax);
        };

        updateParallax();
        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
            }
        };
    }, []);

    return (
        <main className="min-h-screen bg-[#090909] text-white">
            {/* HERO */}
            <section className="relative overflow-hidden border-b border-white/10">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(220,38,38,0.13),transparent_45%)]" />

                <div
                    ref={heroRef}
                    className="relative mx-auto max-w-7xl px-6 pb-20 pt-32 will-change-transform sm:px-10 lg:px-16 lg:pb-28 lg:pt-40"
                >
                    <div className="mb-7 flex items-center gap-3">
                        <span className="h-[2px] w-9 bg-red-600" />
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-red-500">
                            Andrian Motor Guide
                        </span>
                    </div>

                    <h1 className="max-w-4xl text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-8xl">
                        Cara
                        <span className="block text-red-600">
                            Membeli Motor.
                        </span>
                    </h1>

                    <div className="mt-9 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
                        <p className="max-w-xl text-sm leading-7 text-white/50 sm:text-base">
                            Temukan motor impian Anda melalui proses pembelian
                            yang mudah, jelas, dan transparan bersama Andrian
                            Motor.
                        </p>

                        <Link
                            href="/catalog"
                            className="group inline-flex w-fit items-center gap-5 border border-white/20 px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] transition hover:border-red-600 hover:bg-red-600"
                        >
                            Lihat Katalog
                            <span className="transition-transform group-hover:translate-x-1">
                                →
                            </span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* STEPS WITH PARALLAX */}
            <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
                <div className="mb-16 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-red-500">
                            Simple Process
                        </p>
                        <h2 className="text-3xl font-bold uppercase tracking-tight sm:text-5xl">
                            5 Langkah Mudah
                        </h2>
                    </div>

                    <p className="max-w-sm text-sm leading-7 text-white/40">
                        Kami memastikan setiap tahap pembelian berjalan
                        dengan jelas agar Anda merasa nyaman dalam memilih
                        kendaraan.
                    </p>
                </div>

                <div className="border-t border-white/10">
                    {STEPS.map((step, index) => (
                        <div
                            key={step.number}
                            className="group grid gap-5 border-b border-white/10 py-9 transition-colors hover:bg-white/[0.02] sm:grid-cols-[90px_1fr_1fr] sm:items-center sm:gap-8 sm:px-5"
                        >
                            <span
                                ref={(el) => {
                                    numberRefs.current[index] = el;
                                }}
                                className="inline-block text-3xl font-light tracking-tighter text-red-600 will-change-transform"
                            >
                                {step.number}
                            </span>

                            <div>
                                <h3 className="text-xl font-bold uppercase tracking-wide transition-colors group-hover:text-red-500 sm:text-2xl">
                                    {step.title}
                                </h3>
                                <p className="mt-3 max-w-lg text-sm leading-7 text-white/45">
                                    {step.description}
                                </p>
                            </div>

                            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-white/30 sm:justify-end">
                                <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                                {step.detail}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* SHOWROOM CTA */}
            <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-10 lg:px-16">
                <div className="relative overflow-hidden border border-white/10 bg-[#111] p-8 sm:p-12 lg:p-16">
                    <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-red-600/10 blur-[100px]" />

                    <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                        <div>
                            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-red-500">
                                Need Assistance?
                            </p>

                            <h2 className="max-w-2xl text-3xl font-bold uppercase leading-tight sm:text-5xl">
                                Masih Bingung
                                <span className="text-white/35"> Memilih?</span>
                            </h2>

                            <p className="mt-5 max-w-lg text-sm leading-7 text-white/45">
                                Tim Andrian Motor siap membantu Anda
                                mendapatkan informasi mengenai unit dan
                                proses pembelian.
                            </p>
                        </div>

                        <a
                            href={whatsappLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-fit items-center gap-5 bg-red-600 px-7 py-5 text-xs font-bold uppercase tracking-[0.15em] transition hover:bg-red-700"
                        >
                            Hubungi WhatsApp
                            <span>↗</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="border-t border-white/10 bg-[#0c0c0c]">
                <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16">
                    <div className="mb-14">
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-red-500">
                            Frequently Asked Questions
                        </p>
                        <h2 className="text-3xl font-bold uppercase tracking-tight sm:text-5xl">
                            Pertanyaan Umum
                        </h2>
                    </div>

                    <div className="grid gap-0 md:grid-cols-2 md:gap-x-12">
                        {FAQS.map((faq) => (
                            <details
                                key={faq.question}
                                className="group border-t border-white/10 py-7"
                            >
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold uppercase tracking-wide transition hover:text-red-500">
                                    <span>{faq.question}</span>
                                    <span className="text-xl font-light text-red-500 transition-transform group-open:rotate-45">
                                        +
                                    </span>
                                </summary>

                                <p className="mt-5 max-w-lg text-sm leading-7 text-white/45">
                                    {faq.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}