
import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PageTransition from "@/components/page-transition";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
    display: "swap",
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL("https://andrianmotor.com"),
    title: {
        default: "Andrian Motor | Automotive Showroom",
        template: "%s | Andrian Motor",
    },
    description:
        "Temukan motor pilihan dengan kondisi terawat dan surat lengkap di Andrian Motor. Lihat katalog dan hubungi showroom kami.",
    applicationName: "Andrian Motor",
    keywords: [
        "Andrian Motor",
        "showroom motor",
        "jual beli motor",
        "katalog motor",
        "motor bekas berkualitas",
    ],
    openGraph: {
        title: "Andrian Motor | Automotive Showroom",
        description:
            "Temukan motor pilihan dengan kondisi terawat dan surat lengkap.",
        siteName: "Andrian Motor",
        locale: "id_ID",
        type: "website",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="id"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="flex min-h-full flex-col bg-[#090909] text-white">
                <Navbar />

                <main className="flex-1">
                    <Suspense
                        fallback={
                            <div className="min-h-screen bg-[#090909]" />
                        }
                    >
                        <PageTransition>
                            {children}
                        </PageTransition>
                    </Suspense>
                </main>

                <Footer />
            </body>
        </html>
    );
}
