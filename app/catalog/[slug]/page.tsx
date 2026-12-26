import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { createSupabaseClient } from "@/lib/supabase";
import { Vehicle, formatPrice } from "@/lib/vehicles";

type Props = {
  params: Promise<{ slug: string }>;
};

// SKELETON LOADING
function VehicleLoading() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#090909] px-6 py-10 text-white lg:px-10">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="h-4 w-40 bg-white/10" />

        <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
          <div className="min-h-[440px] min-w-0 bg-white/10 lg:h-full" />

          <div className="min-w-0 space-y-5">
            <div className="h-4 w-32 bg-white/10" />
            <div className="h-14 w-3/4 bg-white/10" />
            <div className="h-20 bg-white/10" />
            <div className="h-24 bg-white/10" />
            <div className="h-32 bg-white/10" />
          </div>
        </div>
      </div>
    </main>
  );
}

// ASYNC CONTENT
async function VehicleDetail({ params }: Props) {
  const { slug } = await params;

  await connection();

  const supabase = createSupabaseClient();
  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !data) {
    notFound();
  }

  const vehicle = data as Vehicle;

  const isAvailable = vehicle.status === "Available";

  // VEHICLE SPECIFICATIONS
  const specifications = [
    { label: "TAHUN", value: vehicle.year },
    { label: "WARNA", value: vehicle.color || "-" },
    { label: "TRANSMISI", value: vehicle.transmission || "-" },
    { label: "MESIN", value: vehicle.engine || "-" },
    { label: "ODOMETER", value: vehicle.mileage || "-" },
    { label: "PLAT NOMOR", value: vehicle.plate_number || "-" },
  ];

  // WHATSAPP CONFIGURATION
  const whatsappNumber = "6289525032522";

  const whatsappMessage = `Halo Andrian Motor, saya tertarik dengan unit ${vehicle.name} (${vehicle.year}) dengan harga ${formatPrice(vehicle.price)}. Apakah unit ini masih tersedia?`;

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#090909] text-white">
      <section className="border-b border-white/10 bg-[#0d0d0d]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link
            href="/catalog"
            className="group flex items-center gap-3 text-[10px] font-black tracking-[0.2em] text-neutral-400 transition hover:text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center border border-white/10 transition group-hover:border-red-600 group-hover:bg-red-600">
              ←
            </span>
            KEMBALI KE KATALOG
          </Link>

          <p className="hidden text-[10px] font-black tracking-[0.3em] text-neutral-600 sm:block">
            ANDRIAN MOTOR / VEHICLE DETAILS
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-16">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-[2px] w-8 bg-red-600" />
          <p className="text-[10px] font-black tracking-[0.3em] text-red-500">
            INVENTORY / {vehicle.brand.toUpperCase()}
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
          {/* IMAGE MATCHING INFORMATION HEIGHT */}
          <div className="flex min-w-0 flex-col lg:h-full">
            <div className="group relative min-h-[420px] w-full flex-1 overflow-hidden border border-white/10 bg-[#111]">
              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="block h-full w-full max-w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.03]"
                style={{
                  viewTransitionName: `vehicle-image-${vehicle.slug}`,
                }}
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

              <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                <span className="bg-red-600 px-4 py-2 text-[9px] font-black tracking-[0.2em]">
                  {vehicle.category.toUpperCase()}
                </span>

                <span className="border border-white/30 bg-black/50 px-4 py-2 text-[9px] font-bold tracking-[0.2em] backdrop-blur-md">
                  {vehicle.condition.toUpperCase()}
                </span>
              </div>

              <div className="absolute bottom-5 left-5">
                <p className="text-[9px] font-bold tracking-[0.3em] text-white/60">
                  ANDRIAN MOTOR COLLECTION
                </p>
                <p className="mt-1 text-sm font-black tracking-widest">
                  {vehicle.year}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-b border-white/10 pb-5">
              <p className="text-[9px] font-bold tracking-[0.2em] text-neutral-500">
                VEHICLE OVERVIEW
              </p>
              <p className="text-[9px] font-bold tracking-[0.2em] text-neutral-600">
                ANDRIAN MOTOR
              </p>
            </div>
          </div>

          {/* INFORMATION */}
          <div className="flex min-w-0 flex-col">
            <div className="flex items-center justify-between">
              <p className="text-xs font-black tracking-[0.3em] text-red-500">
                {vehicle.brand.toUpperCase()}
              </p>

              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isAvailable ? "bg-green-500" : "bg-red-500"
                  }`}
                />
                <span className="text-[9px] font-black tracking-[0.2em] text-neutral-400">
                  {vehicle.status.toUpperCase()}
                </span>
              </div>
            </div>

            <h1 className="mt-5 break-words text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl">
              {vehicle.name}
              <span className="text-red-600">.</span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-7 text-neutral-400">
              {vehicle.description ||
                "Informasi kendaraan pilihan dari Andrian Motor."}
            </p>

            {/* PRICE */}
            <div className="mt-9 border-y border-white/10 py-7">
              <p className="text-[10px] font-black tracking-[0.25em] text-neutral-500">
                OUR OFFER PRICE
              </p>

              <p className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                {formatPrice(vehicle.price)}
              </p>
            </div>

            {/* SPECIFICATIONS LIST */}
            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[10px] font-black tracking-[0.25em]">
                  VEHICLE SPECIFICATIONS
                </h2>

                <span className="text-[9px] font-bold text-neutral-600">
                  {String(specifications.length).padStart(2, "0")} DETAILS
                </span>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 py-4 transition hover:bg-white/[0.02]"
                  >
                    <p className="text-[10px] font-bold tracking-[0.18em] text-neutral-500">
                      {spec.label}
                    </p>

                    <p className="text-right text-sm font-black text-white">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <div className="flex items-center gap-3 border border-white/10 bg-[#111] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white/5 text-lg">
                  ✓
                </div>

                <div>
                  <p className="text-[10px] font-black tracking-widest">
                    {isAvailable ? "UNIT TERSEDIA" : "UNIT TIDAK TERSEDIA"}
                  </p>

                  <p className="mt-1 text-[10px] text-neutral-500">
                    {isAvailable
                      ? "Hubungi kami untuk informasi lebih lanjut."
                      : "Silakan lihat unit lainnya di katalog."}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <a
                  href={isAvailable ? whatsappLink : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={!isAvailable}
                  className={`flex items-center justify-between px-5 py-5 text-[10px] font-black tracking-[0.15em] transition ${
                    isAvailable
                      ? "bg-red-600 text-white hover:bg-white hover:text-black"
                      : "cursor-not-allowed border border-white/10 bg-white/5 text-neutral-600"
                  }`}
                >
                  TANYA UNIT
                  <span className="text-lg">↗</span>
                </a>

                <Link
                  href="/catalog"
                  className="flex items-center justify-between border border-white/15 bg-white/5 px-5 py-5 text-[10px] font-black tracking-[0.15em] transition hover:border-white hover:bg-white hover:text-black"
                >
                  UNIT LAINNYA
                  <span className="text-lg">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// PAGE
export default function VehicleDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<VehicleLoading />}>
      <VehicleDetail params={params} />
    </Suspense>
  );
}