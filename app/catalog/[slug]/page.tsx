
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { createSupabaseClient } from "@/lib/supabase";
import { Vehicle, formatPrice } from "@/lib/vehicles";

function VehicleLoading() {
  return (
    <main className="min-h-screen bg-[#090909] px-6 py-10 text-white lg:px-10">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="h-4 w-40 bg-white/10" />
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="min-h-[440px] bg-white/10" />
          <div className="space-y-5">
            <div className="h-4 w-32 bg-white/10" />
            <div className="h-14 w-3/4 bg-white/10" />
            <div className="h-20 bg-white/10" />
            <div className="h-24 bg-white/10" />
          </div>
        </div>
      </div>
    </main>
  );
}

function VehicleImageCarousel({
  images,
  fallbackImage,
  vehicle,
}: {
  images: string[];
  fallbackImage: string | null;
  vehicle: Vehicle;
}) {
  const imageList =
    images.length > 0
      ? images
      : fallbackImage
        ? [fallbackImage]
        : [];

  const sliderRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startScroll: 0,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  function handleScroll() {
    const slider = sliderRef.current;
    if (!slider || !slider.clientWidth) return;

    const index = Math.round(
      slider.scrollLeft / slider.clientWidth
    );

    setActiveIndex(
      Math.max(0, Math.min(index, imageList.length - 1))
    );
  }

  function goToImage(index: number) {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.scrollTo({
      left: index * slider.clientWidth,
      behavior: "smooth",
    });
  }

  function handleMouseDown(
    event: React.MouseEvent<HTMLDivElement>
  ) {
    if (event.button !== 0) return;

    const slider = sliderRef.current;
    if (!slider) return;

    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScroll: slider.scrollLeft,
    };

    setIsDragging(true);
    slider.style.scrollSnapType = "none";
    slider.style.scrollBehavior = "auto";
  }

  useEffect(() => {
    function handleMouseMove(event: MouseEvent) {
      const drag = dragRef.current;
      const slider = sliderRef.current;

      if (!drag.active || !slider) return;

      slider.scrollLeft =
        drag.startScroll - (event.clientX - drag.startX);
    }

    function handleMouseUp() {
      const drag = dragRef.current;
      const slider = sliderRef.current;

      if (!drag.active || !slider) return;

      drag.active = false;
      setIsDragging(false);

      const index = Math.round(
        slider.scrollLeft / slider.clientWidth
      );

      slider.style.scrollSnapType = "x mandatory";
      slider.style.scrollBehavior = "smooth";

      slider.scrollTo({
        left: index * slider.clientWidth,
        behavior: "smooth",
      });
    }

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div className="flex min-w-0 flex-col lg:h-full">
      <div className="relative min-h-[420px] w-full flex-1 overflow-hidden border border-white/10 bg-[#111]">
        {imageList.length > 0 ? (
          <>
            <div
              ref={sliderRef}
              onScroll={handleScroll}
              onMouseDown={handleMouseDown}
              className={`flex h-full min-h-[420px] w-full overflow-x-auto overscroll-x-contain snap-x snap-mandatory touch-pan-x select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              style={{
                scrollSnapType: "x mandatory",
                scrollBehavior: "smooth",
              }}
            >
              {imageList.map((src, index) => (
                <div
                  key={`${src}-${index}`}
                  className="relative h-full min-h-[420px] w-full shrink-0 snap-center snap-always"
                >
                  <img
                    src={src}
                    alt={`${vehicle.name} - Foto ${index + 1}`}
                    draggable={false}
                    className="pointer-events-none h-full w-full object-cover object-center"
                  />
                </div>
              ))}
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

            <div className="pointer-events-none absolute left-5 top-5 flex flex-wrap gap-2">
              <span className="bg-red-600 px-4 py-2 text-[9px] font-black tracking-[0.2em]">
                {vehicle.category.toUpperCase()}
              </span>

              <span className="border border-white/30 bg-black/50 px-4 py-2 text-[9px] font-bold tracking-[0.2em] backdrop-blur-md">
                {vehicle.condition.toUpperCase()}
              </span>
            </div>

            <div className="pointer-events-none absolute bottom-5 left-5">
              <p className="text-[9px] font-bold tracking-[0.3em] text-white/60">
                ANDRIAN MOTOR COLLECTION
              </p>

              <p className="mt-1 text-sm font-black tracking-widest">
                {vehicle.year}
              </p>
            </div>

            {imageList.length > 1 && (
              <div className="absolute bottom-5 right-5 flex items-center gap-2">
                {imageList.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Lihat foto ${index + 1}`}
                    onClick={() => goToImage(index)}
                    className={`h-1.5 transition-all duration-300 ${
                      activeIndex === index
                        ? "w-8 bg-red-600"
                        : "w-3 bg-white/40 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            )}

            {imageList.length > 1 && (
              <div className="pointer-events-none absolute right-5 top-5 bg-black/50 px-3 py-2 text-[9px] font-black tracking-widest backdrop-blur-md">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(imageList.length).padStart(2, "0")}
              </div>
            )}
          </>
        ) : (
          <div className="flex min-h-[420px] items-center justify-center text-xs font-bold tracking-widest text-neutral-600">
            IMAGE NOT AVAILABLE
          </div>
        )}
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
  );
}

export default function VehicleDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFoundState, setNotFoundState] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function fetchVehicle() {
      setLoading(true);
      setNotFoundState(false);

      const supabase = createSupabaseClient();

      const { data, error } = await supabase
        .from("vehicles")
        .select("*")
        .eq("slug", slug)
        .single();

      if (!mounted) return;

      if (error || !data) {
        setNotFoundState(true);
        setVehicle(null);
      } else {
        setVehicle(data as Vehicle);
      }

      setLoading(false);
    }

    fetchVehicle();

    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return <VehicleLoading />;
  }

  if (notFoundState || !vehicle) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#090909] px-6 text-white">
        <div className="text-center">
          <p className="text-5xl font-black">404</p>
          <p className="mt-3 text-sm text-neutral-500">
            Kendaraan tidak ditemukan.
          </p>
          <Link
            href="/catalog"
            className="mt-6 inline-block bg-red-600 px-6 py-3 text-xs font-black tracking-widest transition hover:bg-white hover:text-black"
          >
            KEMBALI KE KATALOG
          </Link>
        </div>
      </main>
    );
  }

  const isAvailable = vehicle.status === "Available";

  const specifications = [
    { label: "TAHUN", value: vehicle.year },
    { label: "WARNA", value: vehicle.color || "-" },
    { label: "TRANSMISI", value: vehicle.transmission || "-" },
    { label: "MESIN", value: vehicle.engine || "-" },
    { label: "ODOMETER", value: vehicle.mileage || "-" },
    { label: "PLAT NOMOR", value: vehicle.plate_number || "-" },
  ];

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
          <VehicleImageCarousel
            images={vehicle.images || []}
            fallbackImage={vehicle.image}
            vehicle={vehicle}
          />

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

            <div className="mt-9 border-y border-white/10 py-7">
              <p className="text-[10px] font-black tracking-[0.25em] text-neutral-500">
                OUR OFFER PRICE
              </p>
              <p className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                {formatPrice(vehicle.price)}
              </p>
            </div>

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
