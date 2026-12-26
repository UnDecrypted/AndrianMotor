"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { createSupabaseClient } from "@/lib/supabase";
import { formatPrice, type Vehicle } from "@/lib/vehicles";

const INITIAL_VISIBLE_COUNT = 6;
const LOAD_MORE_STEP = 6;

interface SidebarProps {
  category: string;
  setCategory: (value: string) => void;
  brands: string[];
  toggleBrand: (brand: string) => void;
  transmission: string;
  setTransmission: (value: string) => void;
  condition: string;
  setCondition: (value: string) => void;
  maxPrice: string;
  setMaxPrice: (value: string) => void;
  resetFilters: () => void;
  availableFilters: {
    categories: string[];
    brands: string[];
    transmissions: string[];
    conditions: string[];
  };
}

function Sidebar({
  category,
  setCategory,
  brands,
  toggleBrand,
  transmission,
  setTransmission,
  condition,
  setCondition,
  maxPrice,
  setMaxPrice,
  resetFilters,
  availableFilters,
}: SidebarProps) {
  return (
    <div className="space-y-7">
      {/* FILTER HEADER */}
      <div className="flex items-center justify-between border-b border-white/10 pb-5">
        <div>
          <p className="text-sm font-black tracking-widest text-white">
            FILTER KATALOG
          </p>
          <p className="mt-1 text-[10px] text-neutral-500">
            Temukan kendaraan pilihanmu
          </p>
        </div>

        <button
          type="button"
          onClick={resetFilters}
          className="text-[10px] font-bold tracking-wider text-red-500 hover:text-red-400"
        >
          RESET
        </button>
      </div>

      {/* CATEGORY */}
      <div>
        <h3 className="mb-4 text-[10px] font-black tracking-[0.2em] text-neutral-400">
          KATEGORI
        </h3>

        <div className="space-y-2">
          {["Semua", ...availableFilters.categories].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`flex w-full items-center justify-between px-3 py-3 text-xs font-bold transition ${
                category === item
                  ? "bg-red-600 text-white"
                  : "bg-white/[0.03] text-neutral-400 hover:bg-white/[0.07] hover:text-white"
              }`}
            >
              {item === "Semua" ? "Semua Kendaraan" : item}
              <span>{category === item ? "✓" : "＋"}</span>
            </button>
          ))}
        </div>
      </div>

      {/* BRAND */}
      <div>
        <h3 className="mb-4 text-[10px] font-black tracking-[0.2em] text-neutral-400">
          MEREK KENDARAAN
        </h3>

        <div className="space-y-3">
          {availableFilters.brands.map((brand) => (
            <label
              key={brand}
              className="flex cursor-pointer items-center gap-3 text-xs text-neutral-300 hover:text-white"
            >
              <input
                type="checkbox"
                checked={brands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="h-4 w-4 accent-red-600"
              />
              {brand}
            </label>
          ))}

          {availableFilters.brands.length === 0 && (
            <p className="text-xs text-neutral-600">
              Belum ada merek tersedia.
            </p>
          )}
        </div>
      </div>

      {/* PRICE */}
      <div>
        <h3 className="mb-4 text-[10px] font-black tracking-[0.2em] text-neutral-400">
          HARGA MAKSIMAL
        </h3>

        <select
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="w-full border border-white/10 bg-[#111] px-3 py-3 text-xs text-white outline-none focus:border-red-600"
        >
          <option value="1000000000">Semua Harga</option>
          <option value="50000000">Di bawah Rp50 Juta</option>
          <option value="100000000">Di bawah Rp100 Juta</option>
          <option value="200000000">Di bawah Rp200 Juta</option>
          <option value="500000000">Di bawah Rp500 Juta</option>
        </select>
      </div>

      {/* TRANSMISSION */}
      <div>
        <h3 className="mb-4 text-[10px] font-black tracking-[0.2em] text-neutral-400">
          TRANSMISI
        </h3>

        <select
          value={transmission}
          onChange={(e) => setTransmission(e.target.value)}
          className="w-full border border-white/10 bg-[#111] px-3 py-3 text-xs text-white outline-none focus:border-red-600"
        >
          <option value="Semua">Semua Transmisi</option>

          {availableFilters.transmissions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* CONDITION */}
      <div>
        <h3 className="mb-4 text-[10px] font-black tracking-[0.2em] text-neutral-400">
          KONDISI UNIT
        </h3>

        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          className="w-full border border-white/10 bg-[#111] px-3 py-3 text-xs text-white outline-none focus:border-red-600"
        >
          <option value="Semua">Semua Kondisi</option>

          {availableFilters.conditions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="border-t border-white/10 pt-5">
        <p className="text-[9px] font-bold tracking-[0.2em] text-neutral-600">
          ANDRIAN MOTOR / CATALOG SYSTEM
        </p>
      </div>
    </div>
  );
}

interface VehicleCardProps {
  vehicle: Vehicle;
  index: number;
  registerParallax: (el: HTMLImageElement | null) => void;
}

function VehicleCard({ vehicle, index, registerParallax }: VehicleCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = imgRef.current;
    registerParallax(node);
    return () => registerParallax(null);
  }, [registerParallax]);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const staggerDelay = Math.min((index % LOAD_MORE_STEP) * 65, 325);

  return (
    <div
      ref={cardRef}
      style={{
        opacity: revealed ? 1 : 0,
        transform: revealed
          ? "translate3d(0, 0px, 0)"
          : "translate3d(0, 24px, 0)",
        transition: `opacity 600ms cubic-bezier(0.22, 1, 0.36, 1) ${staggerDelay}ms, transform 600ms cubic-bezier(0.22, 1, 0.36, 1) ${staggerDelay}ms`,
      }}
      className="will-change-transform"
    >
      <Link href={`/catalog/${vehicle.slug}`} className="group block">
        <article className="overflow-hidden border border-white/10 bg-[#101010] transition-all duration-500 hover:-translate-y-1 hover:border-red-600/60">
          {/* IMAGE WITH PARALLAX + SHARED ELEMENT */}
          <div className="relative aspect-[4/3] overflow-hidden bg-[#181818]">
            <img
              ref={imgRef}
              src={vehicle.image}
              alt={vehicle.name}
              className="h-full w-full object-cover will-change-transform transition-transform duration-500 group-hover:scale-105"
              style={{
                transform: "translate3d(0, 0px, 0) scale(1.14)",
                viewTransitionName: `vehicle-image-${vehicle.slug}`,
              }}
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

            <div className="absolute left-4 top-4 flex items-center gap-2">
              <span className="bg-red-600 px-3 py-2 text-[9px] font-black tracking-widest text-white">
                {vehicle.category.toUpperCase()}
              </span>

              <span className="border border-white/30 bg-black/50 px-3 py-2 text-[9px] font-bold tracking-widest text-white backdrop-blur">
                {vehicle.condition.toUpperCase()}
              </span>
            </div>

            <span className="absolute bottom-4 right-4 text-xs font-black tracking-widest text-white">
              #{String(index + 1).padStart(3, "0")}
            </span>

            {vehicle.status === "Sold" && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                <span className="border border-white/50 px-6 py-3 text-xs font-black tracking-[0.3em]">
                  SOLD OUT
                </span>
              </div>
            )}
          </div>

          {/* INFORMATION */}
          <div className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-[9px] font-black tracking-[0.25em] text-red-500">
                {vehicle.brand.toUpperCase()}
              </p>

              <p className="text-[10px] font-bold tracking-widest text-neutral-500">
                {vehicle.year}
              </p>
            </div>

            <h2 className="mt-3 text-xl font-black uppercase tracking-tight text-white">
              {vehicle.name}
            </h2>

            <div className="mt-5 flex items-end justify-between border-t border-white/10 pt-4">
              <div>
                <p className="text-[9px] font-bold tracking-[0.2em] text-neutral-500">
                  PRICE
                </p>

                <p className="mt-1 text-lg font-black text-white">
                  {formatPrice(vehicle.price)}
                </p>
              </div>

              <span className="flex h-10 w-10 items-center justify-center bg-red-600 text-lg text-white transition-all duration-300 group-hover:bg-white group-hover:text-black">
                ↗
              </span>
            </div>
          </div>
        </article>
      </Link>
    </div>
  );
}

export default function KatalogPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [category, setCategory] = useState("Semua");
  const [brands, setBrands] = useState<string[]>([]);
  const [transmission, setTransmission] = useState("Semua");
  const [condition, setCondition] = useState("Semua");
  const [maxPrice, setMaxPrice] = useState("1000000000");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("terbaru");
  const [filterOpen, setFilterOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [loadingMore, setLoadingMore] = useState(false);

  const headerParallaxRef = useRef<HTMLDivElement | null>(null);
  const cardImagesRef = useRef<Set<HTMLImageElement>>(new Set());
  const loadMoreTriggerRef = useRef<HTMLDivElement | null>(null);

  const registerParallax = (el: HTMLImageElement | null) => {
    if (el) {
      cardImagesRef.current.add(el);
    }
  };

  // FETCH DATA SUPABASE
  useEffect(() => {
    let active = true;

    async function fetchVehicles() {
      setLoading(true);
      setError("");

      try {
        const supabase = createSupabaseClient();
        const { data, error } = await supabase
          .from("vehicles")
          .select("*")
          .order("created_at", { ascending: false });

        if (!active) return;

        if (error) {
          setError(error.message);
          setVehicles([]);
        } else {
          setVehicles((data ?? []) as Vehicle[]);
        }
      } catch (fetchError) {
        if (!active) return;

        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Terjadi kesalahan saat memuat katalog."
        );
        setVehicles([]);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchVehicles();

    return () => {
      active = false;
    };
  }, []);

  // FILTER OPTIONS OTOMATIS DARI DATABASE
  const availableFilters = useMemo(() => {
    const unique = (values: (string | null | undefined)[]) =>
      [
        ...new Set(
          values.filter(
            (value): value is string =>
              typeof value === "string" && value.trim() !== ""
          )
        ),
      ].sort((a, b) => a.localeCompare(b));

    return {
      categories: unique(vehicles.map((v) => v.category)),
      brands: unique(vehicles.map((v) => v.brand)),
      transmissions: unique(vehicles.map((v) => v.transmission)),
      conditions: unique(vehicles.map((v) => v.condition)),
    };
  }, [vehicles]);

  // FILTER DAN SORTING
  const filteredVehicles = useMemo(() => {
    const result = vehicles.filter((vehicle) => {
      const matchesCategory =
        category === "Semua" || vehicle.category === category;

      const matchesBrand =
        brands.length === 0 || brands.includes(vehicle.brand);

      const matchesTransmission =
        transmission === "Semua" || vehicle.transmission === transmission;

      const matchesCondition =
        condition === "Semua" || vehicle.condition === condition;

      const matchesPrice = vehicle.price <= Number(maxPrice);

      const matchesSearch = `${vehicle.name} ${vehicle.brand} ${vehicle.year}`
        .toLowerCase()
        .includes(search.toLowerCase());

      return (
        matchesCategory &&
        matchesBrand &&
        matchesTransmission &&
        matchesCondition &&
        matchesPrice &&
        matchesSearch
      );
    });

    if (sort === "termurah") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "termahal") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "terlama") {
      result.sort((a, b) => a.year - b.year);
    } else {
      result.sort((a, b) => b.year - a.year);
    }

    return result;
  }, [
    vehicles,
    category,
    brands,
    transmission,
    condition,
    maxPrice,
    search,
    sort,
  ]);

  // RESET JUMLAH TAMPILAN SAAT FILTER/SORT/SEARCH BERUBAH
  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setLoadingMore(false);
  }, [category, brands, transmission, condition, maxPrice, search, sort]);

  const displayedVehicles = useMemo(
    () => filteredVehicles.slice(0, visibleCount),
    [filteredVehicles, visibleCount]
  );

  const hasMore = visibleCount < filteredVehicles.length;

  // TAMBAH DATA OTOMATIS SAAT MENYENTUH BAGIAN BAWAH
  useEffect(() => {
    const sentinel = loadMoreTriggerRef.current;
    if (!sentinel || !hasMore || loading) return;

    let timerId: number | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !loadingMore) {
            setLoadingMore(true);
            timerId = window.setTimeout(() => {
              setVisibleCount((prev) =>
                Math.min(prev + LOAD_MORE_STEP, filteredVehicles.length)
              );
              setLoadingMore(false);
            }, 220);
          }
        });
      },
      { rootMargin: "120px" }
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
    };
  }, [hasMore, loading, loadingMore, filteredVehicles.length]);

  // PARALLAX SCROLL HANDLER (HEADER + KARTU KENDARAAN)
  useEffect(() => {
    let rafId: number | null = null;

    const updateParallax = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;

      if (headerParallaxRef.current) {
        const headerOffset = Math.min(scrollY * 0.16, 80);
        headerParallaxRef.current.style.transform = `translate3d(0, ${headerOffset}px, 0)`;
      }

      cardImagesRef.current.forEach((img) => {
        const parent = img.parentElement;
        if (!parent) return;

        const rect = parent.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > viewportHeight + 100) {
          return;
        }

        const progress =
          (rect.top + rect.height * 0.5 - viewportHeight * 0.5) /
          viewportHeight;
        const offsetY = Math.max(Math.min(progress * -24, 24), -24);

        img.style.transform = `translate3d(0, ${offsetY}px, 0) scale(1.14)`;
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
  }, [displayedVehicles.length, loading]);

  // RESET FILTER
  const resetFilters = () => {
    setCategory("Semua");
    setBrands([]);
    setTransmission("Semua");
    setCondition("Semua");
    setMaxPrice("1000000000");
    setSearch("");
    setSort("terbaru");
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  // TOGGLE BRAND
  const toggleBrand = (brand: string) => {
    setBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((item) => item !== brand)
        : [...prev, brand]
    );
  };

  const sidebarProps: SidebarProps = {
    category,
    setCategory,
    brands,
    toggleBrand,
    transmission,
    setTransmission,
    condition,
    setCondition,
    maxPrice,
    setMaxPrice,
    resetFilters,
    availableFilters,
  };

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      {/* PAGE HEADER WITH PARALLAX */}
      <section className="overflow-hidden border-b border-white/10 bg-[#0d0d0d]">
        <div
          ref={headerParallaxRef}
          className="mx-auto max-w-7xl px-6 py-14 will-change-transform lg:px-10 lg:py-20"
        >
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-red-600" />
            <span className="text-[10px] font-black tracking-[0.3em] text-red-500">
              ANDRIAN MOTOR / INVENTORY
            </span>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h1 className="text-5xl font-black uppercase tracking-tight sm:text-7xl">
                OUR <span className="text-red-600">CATALOG.</span>
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-6 text-neutral-400">
                Jelajahi koleksi kendaraan pilihan kami.
                Temukan unit yang sesuai dengan kebutuhan dan gaya berkendara.
              </p>
            </div>

            <div className="text-left md:text-right">
              <p className="text-4xl font-black text-white">
                {String(filteredVehicles.length).padStart(2, "0")}
              </p>

              <p className="mt-1 text-[9px] font-bold tracking-[0.2em] text-neutral-500">
                UNIT DITEMUKAN
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CATALOG CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
        {/* SEARCH AND SORT */}
        <div className="flex items-center justify-between gap-3">
          {/* SEARCH */}
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500">
              ⌕
            </span>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama kendaraan atau merek..."
              className="w-full border border-white/10 bg-[#111] py-4 pl-11 pr-4 text-xs text-white outline-none transition placeholder:text-neutral-600 focus:border-red-600"
            />
          </div>

          {/* MOBILE FILTER BUTTON */}
          <button
            type="button"
            onClick={() => setFilterOpen(true)}
            className="flex items-center gap-2 bg-red-600 px-4 py-4 text-[10px] font-black tracking-wider text-white transition hover:bg-red-700 lg:hidden"
          >
            <span>☷</span>
            FILTER
          </button>

          {/* DESKTOP SORT */}
          <div className="hidden sm:block">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-full border border-white/10 bg-[#111] px-4 py-4 text-xs text-white outline-none focus:border-red-600"
            >
              <option value="terbaru">Terbaru</option>
              <option value="terlama">Tahun Terlama</option>
              <option value="termurah">Harga Terendah</option>
              <option value="termahal">Harga Tertinggi</option>
            </select>
          </div>
        </div>

        {/* MOBILE SORT */}
        <div className="mt-3 sm:hidden">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full border border-white/10 bg-[#111] px-4 py-3 text-xs text-white outline-none"
          >
            <option value="terbaru">Urutkan: Terbaru</option>
            <option value="terlama">Tahun Terlama</option>
            <option value="termurah">Harga Terendah</option>
            <option value="termahal">Harga Tertinggi</option>
          </select>
        </div>

        <div className="mt-10 flex items-start gap-10">
          {/* DESKTOP SIDEBAR */}
          <aside className="sticky top-24 hidden w-[240px] shrink-0 border border-white/10 bg-[#0d0d0d] p-5 lg:block">
            <Sidebar {...sidebarProps} />
          </aside>

          {/* VEHICLE GRID */}
          <div className="min-w-0 flex-1">
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <p className="text-[10px] font-bold tracking-[0.2em] text-neutral-500">
                SHOWING {displayedVehicles.length} OF {filteredVehicles.length}{" "}
                VEHICLES
              </p>

              <p className="text-[9px] font-bold tracking-widest text-neutral-600">
                ANDRIAN MOTOR
              </p>
            </div>

            {loading ? (
              <div className="flex min-h-[350px] items-center justify-center border border-white/10 text-xs font-bold tracking-widest text-neutral-500">
                LOADING INVENTORY...
              </div>
            ) : error ? (
              <div className="border border-red-600/30 bg-red-600/5 p-6">
                <h3 className="text-sm font-black text-red-500">
                  GAGAL MEMUAT KATALOG
                </h3>

                <p className="mt-3 break-words text-xs text-neutral-400">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-5 bg-red-600 px-5 py-3 text-[10px] font-black tracking-widest text-white hover:bg-red-700"
                >
                  COBA LAGI
                </button>
              </div>
            ) : displayedVehicles.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {displayedVehicles.map((vehicle, index) => (
                    <VehicleCard
                      key={vehicle.id}
                      vehicle={vehicle}
                      index={index}
                      registerParallax={registerParallax}
                    />
                  ))}
                </div>

                {/* SENTINEL & LOAD MORE STATUS */}
                {hasMore ? (
                  <div
                    ref={loadMoreTriggerRef}
                    className="mt-10 flex flex-col items-center justify-center gap-3 border border-white/10 bg-[#0d0d0d] py-6 text-center"
                  >
                    <p className="text-[10px] font-black tracking-[0.25em] text-neutral-400">
                      {loadingMore
                        ? "MEMUAT UNIT TAMBAHAN..."
                        : "SCROLL KE BAWAH UNTUK MEMUAT LEBIH BANYAK"}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((prev) =>
                          Math.min(prev + LOAD_MORE_STEP, filteredVehicles.length)
                        )
                      }
                      className="border border-white/15 bg-white/[0.03] px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-white transition hover:border-red-600 hover:bg-red-600"
                    >
                      MUAT SEKARANG (+{Math.min(LOAD_MORE_STEP, filteredVehicles.length - visibleCount)})
                    </button>
                  </div>
                ) : (
                  filteredVehicles.length > INITIAL_VISIBLE_COUNT && (
                    <p className="mt-10 text-center text-[10px] font-bold tracking-[0.2em] text-neutral-600">
                      SEMUA {filteredVehicles.length} UNIT TELAH DITAMPILKAN
                    </p>
                  )
                )}
              </>
            ) : (
              <div className="flex min-h-[350px] flex-col items-center justify-center border border-dashed border-white/10 text-center">
                <span className="text-4xl text-neutral-700">⌕</span>

                <h3 className="mt-4 text-lg font-black text-white">
                  UNIT TIDAK DITEMUKAN
                </h3>

                <p className="mt-2 text-xs text-neutral-500">
                  Coba ubah kata pencarian atau filter kendaraan.
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 bg-red-600 px-5 py-3 text-[10px] font-black tracking-widest text-white hover:bg-red-700"
                >
                  RESET FILTER
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MOBILE FILTER DRAWER */}
      <div
        className={`fixed inset-0 z-[100] lg:hidden ${
          filterOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        <button
          type="button"
          aria-label="Tutup filter"
          onClick={() => setFilterOpen(false)}
          className={`absolute inset-0 bg-black/80 transition-opacity duration-300 ${
            filterOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          className={`absolute right-0 top-0 flex h-full w-[85%] max-w-[360px] flex-col overflow-y-auto border-l border-white/10 bg-[#090909] p-6 transition-transform duration-300 ${
            filterOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mb-7 flex items-center justify-between">
            <h2 className="text-sm font-black tracking-widest">
              FILTER KATALOG
            </h2>

            <button
              type="button"
              onClick={() => setFilterOpen(false)}
              className="flex h-9 w-9 items-center justify-center border border-white/10 text-white hover:bg-red-600"
            >
              ✕
            </button>
          </div>

          <Sidebar {...sidebarProps} />

          <button
            type="button"
            onClick={() => setFilterOpen(false)}
            className="mt-8 bg-red-600 py-4 text-xs font-black tracking-widest text-white hover:bg-red-700"
          >
            TAMPILKAN {filteredVehicles.length} UNIT
          </button>
        </div>
      </div>
    </main>
  );
}