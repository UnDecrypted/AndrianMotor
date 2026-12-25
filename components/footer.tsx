
import Link from "next/link";

const NOMOR_WA = "6289525032522";

function whatsappLink(pesan: string) {
  return `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;
}

function mapsLink(alamat: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alamat)}`;
}

const NAVIGASI = [
  { label: "Beranda", href: "/" },
  { label: "Katalog Motor", href: "/catalog" },
  { label: "Cara Beli", href: "/cara-beli" },
  { label: "Lokasi", href: "/lokasi" },
  { label: "Kontak", href: "/kontak" },
];

const LAYANAN = [
  { label: "Beli Motor", href: "/catalog" },
  {
    label: "Jual Motor",
    href: whatsappLink(
      "Halo Andrian Motor, saya ingin menjual motor. Bagaimana prosedurnya?"
    ),
    external: true,
  },
  {
    label: "Tukar Tambah",
    href: whatsappLink(
      "Halo Andrian Motor, saya ingin bertanya mengenai layanan tukar tambah motor."
    ),
    external: true,
  },
  {
    label: "Konsultasi Unit",
    href: whatsappLink(
      "Halo Andrian Motor, saya ingin konsultasi mengenai unit motor yang tersedia."
    ),
    external: true,
  },
];

const CABANG = [
  {
    nama: "CABANG PUSAT",
    alamat:
      "Jl. Raya Darmo No. 48, Wonokromo, Kota Surabaya, Jawa Timur 60241.",
  },
  {
    nama: "CABANG BARAT",
    alamat:
      "Jl. HR Muhammad No. 92, Pradahkalikendal, Kota Surabaya, Jawa Timur 60226.",
  },
];

const SOSMED = [
  {
    label: "WHATSAPP",
    href: whatsappLink(
      "Halo Andrian Motor, saya ingin bertanya mengenai layanan showroom."
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#090909] text-white">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">

          {/* BRAND */}
          <div>
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center bg-red-600 text-white transition group-hover:bg-red-700">
                <span className="text-xl font-black italic">AM</span>
              </div>

              <div className="flex flex-col leading-none">
                <span className="text-xl font-black tracking-tight text-white">
                  ANDRIAN<span className="text-red-500">MOTOR</span>
                </span>

                <span className="mt-1 text-[9px] font-semibold tracking-[0.3em] text-neutral-500">
                  AUTOMOTIVE SHOWROOM
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-xs text-xs leading-relaxed text-neutral-400">
              Jual-beli motor pilihan dengan pemeriksaan kondisi menyeluruh,
              dokumen resmi lengkap, dan pelayanan terpercaya.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {SOSMED.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/15 bg-[#0c0c0c] px-3.5 py-2 text-[10px] font-extrabold tracking-[0.14em] text-neutral-200 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
                >
                  {item.label}
                  <span>↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* NAVIGASI */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-4 bg-red-600" />
              <h3 className="text-[11px] font-black tracking-[0.2em] text-white">
                NAVIGASI
              </h3>
            </div>

            <ul className="mt-5 space-y-3 text-xs text-neutral-400">
              {NAVIGASI.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-red-500"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* LAYANAN */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-4 bg-red-600" />
              <h3 className="text-[11px] font-black tracking-[0.2em] text-white">
                LAYANAN
              </h3>
            </div>

            <ul className="mt-5 space-y-3 text-xs text-neutral-400">
              {LAYANAN.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-red-500"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="transition hover:text-red-500"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* SHOWROOM */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-4 bg-red-600" />
              <h3 className="text-[11px] font-black tracking-[0.2em] text-white">
                SHOWROOM
              </h3>
            </div>

            <div className="mt-5 space-y-4">
              {CABANG.map((cabang, index) => (
                <div
                  key={cabang.nama}
                  className={
                    index > 0 ? "border-t border-white/10 pt-4" : undefined
                  }
                >
                  <p className="text-xs font-extrabold tracking-wide text-white">
                    {cabang.nama}
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                    {cabang.alamat}
                  </p>

                  <a
                    href={mapsLink(cabang.alamat)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold tracking-wider text-red-500 transition hover:text-red-400"
                  >
                    LIHAT DI GOOGLE MAPS
                    <span>↗</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[10px] tracking-[0.18em] text-neutral-500 sm:flex-row sm:items-center">
          <p>© 2026 ANDRIAN MOTOR. HAK CIPTA DILINDUNGI.</p>

          <p className="text-neutral-600">
            QUALITY · TRUST · PERFORMANCE
          </p>
        </div>
      </div>
    </footer>
  );
}
