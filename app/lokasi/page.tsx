
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Lokasi Showroom",
    description:
        "Temukan lokasi showroom Andrian Motor dan kunjungi kami secara langsung.",
};

const WHATSAPP = "6289525032522";

const BRANCHES = [
    {
        id: "pusat",
        number: "01",
        name: "Cabang Pusat",
        area: "MANUKAN, SURABAYA",
        address:
            "Jl sambiarum lor 7 blok 54D no 16, manukan, Kec. Sambikerep, Kota Surabaya, Jawa Timur 60217",
    },
];

function getMapsLink(address: string) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

function getEmbedLink(address: string) {
    return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}

function getWhatsAppLink() {
    const message = encodeURIComponent(
        "Halo Andrian Motor, saya ingin bertanya mengenai lokasi showroom."
    );

    return `https://wa.me/${WHATSAPP}?text=${message}`;
}

export default function LokasiPage() {
    const branchCount = BRANCHES.length;

    const gridClass =
        branchCount === 1
            ? "grid-cols-1"
            : branchCount === 2
                ? "grid-cols-1 md:grid-cols-2"
                : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3";

    return (
        <main className="min-h-screen bg-[#090909] text-white">

            {/* HERO */}
            <section className="relative overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(220,38,38,0.14),transparent_45%)]" />

                <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-32 sm:px-10 lg:px-16 lg:pb-28 lg:pt-40">

                    <div className="mb-7 flex items-center gap-3">
                        <span className="h-[2px] w-9 bg-red-600" />

                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-red-500">
                            Find Our Showroom
                        </span>
                    </div>

                    <h1 className="max-w-5xl text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-8xl">
                        Temukan
                        <span className="block text-red-600">
                            Lokasi Kami.
                        </span>
                    </h1>

                    <div className="mt-9 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">

                        <p className="max-w-xl text-sm leading-7 text-white/50 sm:text-base">
                            Kunjungi showroom Andrian Motor dan temukan
                            berbagai pilihan kendaraan yang tersedia.
                            Kami siap membantu Anda mendapatkan kendaraan
                            pilihan terbaik.
                        </p>

                        <a
                            href={getWhatsAppLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex w-fit items-center gap-5 border border-white/20 px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] transition hover:border-red-600 hover:bg-red-600"
                        >
                            Hubungi Kami

                            <span className="transition-transform group-hover:translate-x-1">
                                ↗
                            </span>
                        </a>

                    </div>
                </div>
            </section>

            {/* LOCATION */}
            <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">

                <div className="mb-16 flex flex-col justify-between gap-5 md:flex-row md:items-end">

                    <div>
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-red-500">
                            Our Showroom
                        </p>

                        <h2 className="text-3xl font-bold uppercase tracking-tight sm:text-5xl">
                            Lokasi
                            <span className="text-white/35"> Showroom.</span>
                        </h2>
                    </div>

                    <p className="max-w-sm text-sm leading-7 text-white/40">
                        Temukan lokasi showroom kami dan datang langsung
                        untuk melihat unit kendaraan yang tersedia.
                    </p>

                </div>

                {/* DYNAMIC BRANCH LIST */}
                {branchCount > 0 ? (
                    <div className={`grid ${gridClass} gap-8`}>

                        {BRANCHES.map((branch) => (
                            <article
                                key={branch.id}
                                className="group overflow-hidden border border-white/10 bg-[#101010] transition-colors hover:border-red-600/50"
                            >

                                {/* MAP */}
                                <div className="relative h-[280px] overflow-hidden bg-[#151515] sm:h-[340px]">

                                    <iframe
                                        title={`Peta ${branch.name} Andrian Motor`}
                                        src={getEmbedLink(branch.address)}
                                        className="h-full w-full grayscale invert-[0.9] contrast-[0.85] transition duration-700 group-hover:grayscale-0 group-hover:invert-0"
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />

                                    <div className="pointer-events-none absolute left-5 top-5 border border-white/10 bg-black/80 px-4 py-3 backdrop-blur-md">

                                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-500">
                                            Showroom {branch.number}
                                        </p>

                                        <p className="mt-1 text-sm font-bold uppercase">
                                            {branch.name}
                                        </p>

                                    </div>
                                </div>

                                {/* INFORMATION */}
                                <div className="p-7 sm:p-9">

                                    <div className="mb-6 flex items-center justify-between gap-4">

                                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500">
                                            {branch.area}
                                        </span>

                                        <span className="text-3xl font-light text-white/15">
                                            {branch.number}
                                        </span>

                                    </div>

                                    <h3 className="text-2xl font-bold uppercase tracking-tight sm:text-3xl">
                                        {branch.name}
                                    </h3>

                                    <div className="mt-7 border-t border-white/10 pt-6">

                                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                                            Alamat Showroom
                                        </p>

                                        <p className="max-w-md text-sm leading-7 text-white/60">
                                            {branch.address}
                                        </p>

                                    </div>

                                    <a
                                        href={getMapsLink(branch.address)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group/button mt-8 flex w-full items-center justify-between border border-white/15 px-5 py-4 text-xs font-bold uppercase tracking-[0.16em] transition hover:border-red-600 hover:bg-red-600"
                                    >
                                        Petunjuk Arah

                                        <span className="text-lg transition-transform group-hover/button:translate-x-1 group-hover/button:-translate-y-1">
                                            ↗
                                        </span>
                                    </a>

                                </div>
                            </article>
                        ))}

                    </div>
                ) : (
                    <div className="border border-white/10 bg-[#101010] px-6 py-20 text-center">
                        <p className="text-sm text-white/40">
                            Informasi lokasi showroom belum tersedia.
                        </p>
                    </div>
                )}

            </section>

            {/* CTA */}
            <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-10 lg:px-16">

                <div className="relative overflow-hidden border border-white/10 bg-[#111] p-8 sm:p-12 lg:p-16">

                    <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-red-600/10 blur-[100px]" />

                    <div className="relative flex flex-col justify-between gap-9 lg:flex-row lg:items-end">

                        <div>
                            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-red-500">
                                Visit Us Today
                            </p>

                            <h2 className="max-w-2xl text-3xl font-bold uppercase leading-tight sm:text-5xl">
                                Kami Tunggu
                                <span className="text-red-600">
                                    {" "}Kunjungan Anda.
                                </span>
                            </h2>

                            <p className="mt-5 max-w-lg text-sm leading-7 text-white/45">
                                Punya pertanyaan sebelum datang ke showroom?
                                Hubungi tim kami untuk mendapatkan informasi
                                lebih lanjut.
                            </p>
                        </div>

                        <Link
                            href="/kontak"
                            className="inline-flex w-fit items-center gap-5 bg-red-600 px-7 py-5 text-xs font-bold uppercase tracking-[0.15em] transition hover:bg-red-700"
                        >
                            Hubungi Andrian Motor
                            <span>↗</span>
                        </Link>

                    </div>
                </div>
            </section>

        </main>
    );
}
