
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Kontak",
    description: "Hubungi Andrian Motor melalui kontak resmi kami.",
};

const CONTACTS = [
    {
        id: "owner",
        name: "Andrian Pamungkas",
        role: "Owner / Showroom",
        phone: "6288217875066",
    },
    {
        id: "admin",
        name: "Admin Andrian Motor",
        role: "Customer Service",
        phone: "6289525032522",
    },
];

function whatsappLink(phone: string, name: string) {
    const message = encodeURIComponent(
        `Halo ${name}, saya ingin bertanya mengenai Andrian Motor.`
    );

    return `https://wa.me/${phone}?text=${message}`;
}

export default function KontakPage() {
    return (
        <main className="min-h-screen bg-[#090909] text-white">
            <section className="relative overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(220,38,38,0.12),transparent_45%)]" />

                <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-32 sm:px-10 lg:px-16 lg:pb-28 lg:pt-40">
                    <div className="mb-7 flex items-center gap-3">
                        <span className="h-[2px] w-9 bg-red-600" />
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-red-500">
                            Get In Touch
                        </span>
                    </div>

                    <h1 className="text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-8xl">
                        Hubungi
                        <span className="block text-red-600">
                            Kami.
                        </span>
                    </h1>

                    <p className="mt-8 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
                        Hubungi tim Andrian Motor untuk mendapatkan
                        informasi mengenai kendaraan dan layanan kami.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                <div className="mb-12">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-red-500">
                        Contact Directory
                    </p>

                    <h2 className="text-3xl font-bold uppercase tracking-tight sm:text-4xl">
                        Daftar Kontak
                    </h2>
                </div>

                <div className="border-t border-white/10">
                    {CONTACTS.map((contact, index) => (
                        <div
                            key={contact.id}
                            className="group grid gap-5 border-b border-white/10 py-8 transition-colors hover:bg-white/[0.02] sm:grid-cols-[70px_1fr_auto] sm:items-center sm:gap-8 sm:px-5"
                        >
                            <span className="text-2xl font-light text-red-600">
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            <div>
                                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/35">
                                    {contact.role}
                                </p>

                                <h3 className="text-xl font-bold uppercase tracking-tight sm:text-2xl">
                                    {contact.name}
                                </h3>

                                <p className="mt-2 text-sm text-white/45">
                                    +{contact.phone}
                                </p>
                            </div>

                            <a
                                href={whatsappLink(contact.phone, contact.name)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex w-fit items-center gap-5 border border-white/20 px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] transition hover:border-red-600 hover:bg-red-600"
                            >
                                Chat WhatsApp
                                <span>↗</span>
                            </a>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
