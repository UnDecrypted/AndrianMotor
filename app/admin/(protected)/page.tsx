
"use client";

import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import { useRouter } from "next/navigation";
import type { FormEvent, ReactNode } from "react";
import { createClient } from "@/lib/supabase/client";

type Vehicle = {
    id: string;
    name: string;
    slug: string;
    brand: string;
    category: string;
    year: number;
    price: number;
    transmission: string;
    condition: string;
    status: string;
    image: string;
    images?: string[] | null;
    mileage: string | null;
    description: string | null;
    color?: string | null;
    engine?: string | null;
    plate_number?: string | null;
    created_at?: string;
};

type VehicleForm = {
    name: string;
    slug: string;
    brand: string;
    category: string;
    year: string;
    price: string;
    transmission: string;
    condition: string;
    status: string;
    image: string;
    mileage: string;
    description: string;
    color: string;
    engine: string;
    plate_number: string;
};

type ImageItem = {
    id: string;
    url?: string;
    file?: File;
};

const initialForm: VehicleForm = {
    name: "",
    slug: "",
    brand: "",
    category: "Motor",
    year: "",
    price: "",
    transmission: "Manual",
    condition: "Bekas",
    status: "Available",
    image: "",
    mileage: "",
    description: "",
    color: "",
    engine: "",
    plate_number: "",
};

const money = (value: number) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(value || 0);

const makeSlug = (value: string) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

export default function AdminDashboard() {
    const router = useRouter();
    const supabaseRef = useRef<ReturnType<typeof createClient> | null>(null);
    const getSupabase = useCallback(() => {
        if (!supabaseRef.current) {
            supabaseRef.current = createClient();
        }

        return supabaseRef.current;
    }, []);

    // AUTHENTICATION
    const [authChecking, setAuthChecking] = useState(true);

    useEffect(() => {
        let active = true;

        async function checkAuth() {
            try {
                const supabase = getSupabase();
                const { data, error } = await supabase.auth.getUser();

                if (!active) return;

                if (error || !data.user) {
                    router.replace("/admin/login");
                    return;
                }

                if (data.user.app_metadata?.role !== "admin") {
                    await supabase.auth.signOut();

                    if (active) {
                        router.replace("/admin/login");
                    }

                    return;
                }

                setAuthChecking(false);
            } catch {
                if (active) {
                    router.replace("/admin/login");
                }
            }
        }

        void checkAuth();

        return () => {
            active = false;
        };
    }, [getSupabase, router]);

    // STATES
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("Semua");

    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const [form, setForm] = useState<VehicleForm>(initialForm);
    const [imageItems, setImageItems] = useState<ImageItem[]>([]);
    const [originalImageUrls, setOriginalImageUrls] = useState<string[]>([]);
    const previewUrlsRef = useRef<string[]>([]);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [modalError, setModalError] = useState("");

    // FETCH VEHICLES
    const fetchVehicles = useCallback(async () => {
        setLoading(true);

        const supabase = getSupabase();
        const { data, error } = await supabase
            .from("vehicles")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            setError(error.message);
        } else {
            setVehicles((data ?? []) as Vehicle[]);
            setError("");
        }

        setLoading(false);
    }, [getSupabase]);

    useEffect(() => {
        if (!authChecking) {
            void fetchVehicles();
        }
    }, [authChecking, fetchVehicles]);

    // CLEANUP LOCAL IMAGE PREVIEWS ON UNMOUNT
    useEffect(() => {
        return () => previewUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    }, []);

    // STATISTICS
    const total = vehicles.length;

    const available = vehicles.filter(
        (v) => v.status?.toLowerCase() === "available"
    ).length;

    const sold = vehicles.filter(
        (v) => v.status?.toLowerCase() === "sold"
    ).length;

    const filteredVehicles = vehicles.filter((vehicle) => {
        const keyword = search.toLowerCase();

        const matchesSearch =
            vehicle.name.toLowerCase().includes(keyword) ||
            vehicle.brand.toLowerCase().includes(keyword);

        const matchesFilter =
            filter === "Semua" ||
            vehicle.status?.toLowerCase() === filter.toLowerCase();

        return matchesSearch && matchesFilter;
    });

    // FORM HELPERS
    function updateField<K extends keyof VehicleForm>(
        key: K,
        value: VehicleForm[K]
    ) {
        setForm((current) => ({
            ...current,
            [key]: value,
        }));
    }

    function resetForm() {
        setForm(initialForm);
        setEditingId(null);
        setImageItems([]);
        setOriginalImageUrls([]);
        setModalError("");
    }

    function openCreate() {
        resetForm();
        setMessage("");
        setError("");
        setModalOpen(true);
    }

    function openEdit(vehicle: Vehicle) {
        setEditingId(vehicle.id);

        setForm({
            name: vehicle.name ?? "",
            slug: vehicle.slug ?? "",
            brand: vehicle.brand ?? "",
            category: vehicle.category ?? "Motor",
            year: String(vehicle.year ?? ""),
            price: String(vehicle.price ?? ""),
            transmission: vehicle.transmission ?? "Manual",
            condition: vehicle.condition ?? "Bekas",
            status: vehicle.status ?? "Available",
            image: vehicle.image ?? "",
            mileage: String(vehicle.mileage ?? ""),
            description: vehicle.description ?? "",
            color: vehicle.color ?? "",
            engine: vehicle.engine ?? "",
            plate_number: vehicle.plate_number ?? "",
        });

        const existingImages = Array.isArray(vehicle.images) && vehicle.images.length > 0
            ? vehicle.images
            : vehicle.image ? [vehicle.image] : [];
        setOriginalImageUrls(existingImages);
        setImageItems(existingImages.map((url, index) => ({
            id: `existing-${vehicle.id}-${index}-${crypto.randomUUID()}`,
            url,
        })));
        setModalError("");
        setMessage("");
        setError("");
        setModalOpen(true);
    }

    function closeModal() {
        if (saving) return;

        setModalOpen(false);
        resetForm();
    }

    function handleFilesChange(fileList: FileList | null) {
        if (!fileList?.length) return;

        const files = Array.from(fileList);
        const validFiles: File[] = [];

        for (const file of files) {
            if (!file.type.startsWith("image/")) {
                setModalError(`"${file.name}" bukan file gambar.`);
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                setModalError(`"${file.name}" melebihi batas 5 MB.`);
                return;
            }
            validFiles.push(file);
        }

        setModalError("");
        const newItems = validFiles.map((file) => {
            const url = URL.createObjectURL(file);
            previewUrlsRef.current.push(url);
            return { id: crypto.randomUUID(), file, url };
        });
        setImageItems((current) => [...current, ...newItems]);
    }

    function removeImage(id: string) {
        setImageItems((current) => current.filter((item) => item.id !== id));
    }

    function moveImageBy(index: number, direction: -1 | 1) {
        setImageItems((current) => {
            const target = index + direction;
            if (target < 0 || target >= current.length) return current;
            const reordered = [...current];
            [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
            return reordered;
        });
    }

    // SAVE VEHICLE
    async function saveVehicle(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (saving) return;

        setSaving(true);
        setModalError("");

        try {
            const supabase = getSupabase();
            const slug = makeSlug(form.slug || form.name);

            if (!form.name.trim() || !form.brand.trim()) {
                throw new Error("Nama dan brand kendaraan wajib diisi.");
            }

            if (!slug) {
                throw new Error("Slug kendaraan tidak valid.");
            }

            const year = Number(form.year);
            const price = Number(form.price);
            const mileage = form.mileage.trim() || null;

            if (!Number.isInteger(year) || year < 1900 || year > 2100) {
                throw new Error("Tahun kendaraan tidak valid.");
            }

            if (!Number.isFinite(price) || price <= 0) {
                throw new Error("Harga kendaraan harus lebih dari 0.");
            }

            let duplicateQuery = supabase
                .from("vehicles")
                .select("id")
                .eq("slug", slug);

            if (editingId) {
                duplicateQuery = duplicateQuery.neq("id", editingId);
            }

            const { data: duplicate, error: duplicateError } =
                await duplicateQuery.maybeSingle();

            if (duplicateError) throw duplicateError;

            if (duplicate) {
                throw new Error("Slug sudah digunakan kendaraan lain.");
            }

            if (imageItems.length === 0) {
                throw new Error("Minimal satu foto kendaraan wajib diisi.");
            }

            const uploadedImages: string[] = [];

            for (const item of imageItems) {
                if (item.file) {
                    const extension = item.file.name.split(".").pop()?.toLowerCase() || "jpg";
                    const filePath = `vehicles/${crypto.randomUUID()}.${extension}`;

                    const { error: uploadError } = await supabase.storage
                        .from("vehicle-images")
                        .upload(filePath, item.file, {
                            cacheControl: "3600",
                            upsert: false,
                            contentType: item.file.type,
                        });

                    if (uploadError) throw uploadError;

                    const { data: publicUrl } = supabase.storage
                        .from("vehicle-images")
                        .getPublicUrl(filePath);

                    uploadedImages.push(publicUrl.publicUrl);
                } else if (item.url) {
                    uploadedImages.push(item.url);
                }
            }

            if (uploadedImages.length === 0) {
                throw new Error("Minimal satu foto kendaraan wajib diisi.");
            }

            const imageUrl = uploadedImages[0];

            const payload = {
                name: form.name.trim(),
                slug,
                brand: form.brand.trim(),
                category: form.category,
                year,
                price,
                transmission: form.transmission,
                condition: form.condition,
                status: form.status,
                image: imageUrl,
                images: uploadedImages,
                mileage,
                description: form.description,
                color: form.color || null,
                engine: form.engine || null,
                plate_number: form.plate_number || null,
            };

            let cleanupWarning = "";

            if (editingId) {
                const { error: updateError } = await supabase
                    .from("vehicles")
                    .update(payload)
                    .eq("id", editingId);

                if (updateError) throw updateError;

                // Hapus file Storage yang fotonya sudah dihapus dari daftar.
                // Dilakukan setelah update database berhasil agar URL lama tidak hilang
                // jika proses penyimpanan kendaraan gagal.
                const removedImageUrls = originalImageUrls.filter(
                    (url) => !uploadedImages.includes(url)
                );
                const storagePaths = removedImageUrls
                    .map((url) => {
                        const marker = "/storage/v1/object/public/vehicle-images/";
                        const markerIndex = url.indexOf(marker);
                        if (markerIndex === -1) return null;
                        return decodeURIComponent(url.slice(markerIndex + marker.length).split("?")[0]);
                    })
                    .filter((path): path is string => Boolean(path));

                if (storagePaths.length > 0) {
                    const { error: storageDeleteError } = await supabase.storage
                        .from("vehicle-images")
                        .remove(storagePaths);

                    if (storageDeleteError) {
                        cleanupWarning = `Data tersimpan, tetapi beberapa foto lama gagal dihapus dari Storage: ${storageDeleteError.message}`;
                    }
                }

                setMessage("Kendaraan berhasil diperbarui.");
            } else {
                const { error: insertError } = await supabase
                    .from("vehicles")
                    .insert(payload);

                if (insertError) throw insertError;

                setMessage("Kendaraan berhasil ditambahkan.");
            }

            setModalOpen(false);
            resetForm();

            await fetchVehicles();
            if (cleanupWarning) setError(cleanupWarning);
        } catch (err) {
            setModalError(
                err instanceof Error
                    ? err.message
                    : "Terjadi kesalahan saat menyimpan kendaraan."
            );
        } finally {
            setSaving(false);
        }
    }

    // DELETE VEHICLE
    async function deleteVehicle(vehicle: Vehicle) {
        const confirmed = window.confirm(
            `Hapus kendaraan "${vehicle.name}"? Tindakan ini tidak bisa dibatalkan.`
        );

        if (!confirmed) return;

        setDeletingId(vehicle.id);
        setError("");

        const supabase = getSupabase();
        const { error } = await supabase
            .from("vehicles")
            .delete()
            .eq("id", vehicle.id);

        if (error) {
            setError(error.message);
        } else {
            setMessage(`${vehicle.name} berhasil dihapus.`);
            await fetchVehicles();
        }

        setDeletingId(null);
    }

    // TOGGLE STATUS
    async function toggleStatus(vehicle: Vehicle) {
        setUpdatingId(vehicle.id);
        setError("");

        const nextStatus =
            vehicle.status?.toLowerCase() === "available"
                ? "Sold"
                : "Available";

        const supabase = getSupabase();
        const { error } = await supabase
            .from("vehicles")
            .update({ status: nextStatus })
            .eq("id", vehicle.id);

        if (error) {
            setError(error.message);
        } else {
            await fetchVehicles();
        }

        setUpdatingId(null);
    }

    // LOGOUT
    async function logout() {
        if (loggingOut) return;

        setLoggingOut(true);
        setError("");

        const supabase = getSupabase();
        const { error } = await supabase.auth.signOut();

        if (error) {
            setError(error.message);
            setLoggingOut(false);
            return;
        }

        router.replace("/admin/login");
        router.refresh();
    }

    // AUTH LOADING
    if (authChecking) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#090909] text-white">
                <div className="text-center">
                    <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-red-500" />
                    <p className="text-xs text-neutral-500">
                        Checking authentication...
                    </p>
                </div>
            </div>
        );
    }

    // RENDER
    return (
        <main className="min-h-screen overflow-x-hidden bg-[#090909] px-4 py-5 text-white sm:px-8 sm:py-8 lg:px-10">
            <div className="mx-auto max-w-7xl">

                {/* HEADER */}
                <header className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-[10px] font-black tracking-[0.3em] text-red-500">
                            ANDRIAN MOTOR / MANAGEMENT
                        </p>

                        <h1 className="mt-3 text-3xl font-black uppercase sm:text-4xl">
                            DASHBOARD<span className="text-red-600">.</span>
                        </h1>

                        <p className="mt-2 text-xs text-neutral-500">
                            Kelola seluruh inventaris kendaraan.
                        </p>
                    </div>

                    <button
                        onClick={logout}
                        disabled={loggingOut}
                        className="flex w-full items-center justify-center gap-2 border border-white/15 px-5 py-3 text-[10px] font-black tracking-widest transition hover:border-red-500 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                    >
                        {loggingOut ? "LOGGING OUT..." : "LOGOUT ↗"}
                    </button>
                </header>

                {/* NOTIFICATIONS */}
                {message && (
                    <div className="mt-6 flex items-center justify-between border border-green-500/20 bg-green-500/5 px-4 py-3 text-xs text-green-400">
                        {message}
                        <button onClick={() => setMessage("")}>✕</button>
                    </div>
                )}

                {error && (
                    <div className="mt-6 flex items-center justify-between border border-red-500/20 bg-red-500/5 px-4 py-3 text-xs text-red-400">
                        {error}
                        <button onClick={() => setError("")}>✕</button>
                    </div>
                )}

                {/* STATS */}
                <section className="mt-6 grid grid-cols-3 gap-2 sm:mt-8 sm:gap-4">
                    {[
                        { label: "TOTAL UNIT", value: total, color: "text-white" },
                        { label: "AVAILABLE", value: available, color: "text-green-500" },
                        { label: "SOLD OUT", value: sold, color: "text-red-500" },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="min-w-0 border border-white/10 bg-[#101010] p-3 sm:p-6"
                        >
                            <p className="text-[8px] font-bold tracking-wider text-neutral-500 sm:text-[10px] sm:tracking-[0.2em]">
                                {stat.label}
                            </p>

                            <p className={`mt-3 text-2xl font-black sm:mt-4 sm:text-4xl ${stat.color}`}>
                                {String(stat.value).padStart(2, "0")}
                            </p>
                        </div>
                    ))}
                </section>

                {/* INVENTORY */}
                <section className="mt-12">
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-[10px] font-bold tracking-[0.25em] text-red-500">
                                VEHICLE DATABASE
                            </p>

                            <h2 className="mt-2 text-xl font-black uppercase">
                                INVENTARIS KENDARAAN
                            </h2>
                        </div>

                        <button
                            onClick={openCreate}
                            className="w-full bg-red-600 px-6 py-4 text-xs font-black tracking-widest transition hover:bg-red-700 sm:w-auto"
                        >
                            + TAMBAH KENDARAAN
                        </button>
                    </div>

                    {/* SEARCH */}
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari nama atau brand kendaraan..."
                            className="min-w-0 flex-1 border border-white/10 bg-[#111] px-4 py-3 text-xs outline-none transition placeholder:text-neutral-600 focus:border-red-600"
                        />

                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="w-full border border-white/10 bg-[#111] px-4 py-3 text-xs outline-none focus:border-red-600 sm:w-auto"
                        >
                            <option value="Semua">Semua Status</option>
                            <option value="Available">Available</option>
                            <option value="Sold">Sold</option>
                        </select>
                    </div>

                    {/* DESKTOP TABLE */}
                    <div className="mt-5 hidden overflow-hidden border border-white/10 md:block">
                        <table className="w-full text-left">
                            <thead className="bg-[#111] text-[10px] font-bold tracking-widest text-neutral-500">
                                <tr>
                                    <th className="p-5">KENDARAAN</th>
                                    <th className="p-5">KATEGORI</th>
                                    <th className="p-5">HARGA</th>
                                    <th className="p-5">STATUS</th>
                                    <th className="p-5 text-right">AKSI</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan={5} className="p-12 text-center text-xs text-neutral-500">Memuat inventaris...</td></tr>
                                ) : filteredVehicles.length === 0 ? (
                                    <tr><td colSpan={5} className="p-12 text-center text-xs text-neutral-500">Tidak ada kendaraan ditemukan.</td></tr>
                                ) : (
                                    filteredVehicles.map((vehicle) => (
                                        <tr key={vehicle.id} className="border-t border-white/10 text-xs transition hover:bg-white/[0.02]">
                                            <td className="p-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-14 w-16 shrink-0 overflow-hidden bg-[#1a1a1a]">
                                                        {vehicle.image && <img src={vehicle.image} alt={vehicle.name} className="h-full w-full object-cover" />}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold">{vehicle.name}</p>
                                                        <p className="mt-1 text-neutral-500">{vehicle.brand} · {vehicle.year}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-5 text-neutral-400">{vehicle.category}</td>
                                            <td className="p-5 font-bold">{money(vehicle.price)}</td>
                                            <td className="p-5">
                                                <button onClick={() => toggleStatus(vehicle)} disabled={updatingId === vehicle.id} title="Klik untuk mengubah status" className={`border px-3 py-2 text-[9px] font-bold tracking-wider disabled:opacity-40 ${vehicle.status?.toLowerCase() === "available" ? "border-green-500/20 text-green-500 hover:bg-green-500/10" : "border-red-500/20 text-red-500 hover:bg-red-500/10"}`}>
                                                    {updatingId === vehicle.id ? "..." : vehicle.status?.toUpperCase()}
                                                </button>
                                            </td>
                                            <td className="p-5">
                                                <div className="flex justify-end gap-2">
                                                    <button onClick={() => openEdit(vehicle)} className="border border-white/15 px-3 py-2 text-[10px] font-bold transition hover:border-white">EDIT</button>
                                                    <button onClick={() => deleteVehicle(vehicle)} disabled={deletingId === vehicle.id} className="border border-red-500/20 px-3 py-2 text-[10px] font-bold text-red-500 transition hover:bg-red-600 hover:text-white disabled:opacity-40">{deletingId === vehicle.id ? "..." : "HAPUS"}</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* MOBILE VEHICLE CARDS */}
                    <div className="mt-5 space-y-3 md:hidden">
                        {loading ? (
                            <div className="border border-white/10 p-10 text-center text-xs text-neutral-500">MEMUAT INVENTARIS...</div>
                        ) : filteredVehicles.length === 0 ? (
                            <div className="border border-white/10 p-10 text-center text-xs text-neutral-500">TIDAK ADA KENDARAAN DITEMUKAN.</div>
                        ) : (
                            filteredVehicles.map((vehicle) => (
                                <article key={vehicle.id} className="overflow-hidden border border-white/10 bg-[#101010]">
                                    <div className="flex gap-3 p-3">
                                        <div className="h-24 w-28 shrink-0 overflow-hidden bg-[#1a1a1a]">
                                            {vehicle.image && <img src={vehicle.image} alt={vehicle.name} className="h-full w-full object-cover" />}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-black uppercase">{vehicle.name}</p>
                                                    <p className="mt-1 text-[10px] text-neutral-500">{vehicle.brand} · {vehicle.year}</p>
                                                </div>
                                                <span className={`shrink-0 text-[8px] font-black tracking-wider ${vehicle.status?.toLowerCase() === "available" ? "text-green-500" : "text-red-500"}`}>{vehicle.status?.toUpperCase()}</span>
                                            </div>
                                            <p className="mt-4 text-sm font-black text-white">{money(vehicle.price)}</p>
                                            <p className="mt-1 text-[9px] text-neutral-500">{vehicle.category} / {vehicle.condition}</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 border-t border-white/10">
                                        <button onClick={() => openEdit(vehicle)} className="border-r border-white/10 py-3 text-[9px] font-black tracking-widest text-white transition active:bg-white/10">EDIT</button>
                                        <button onClick={() => toggleStatus(vehicle)} disabled={updatingId === vehicle.id} className="border-r border-white/10 py-3 text-[9px] font-black tracking-widest text-neutral-300 transition active:bg-white/10 disabled:opacity-40">{updatingId === vehicle.id ? "..." : "STATUS"}</button>
                                        <button onClick={() => deleteVehicle(vehicle)} disabled={deletingId === vehicle.id} className="py-3 text-[9px] font-black tracking-widest text-red-500 transition active:bg-red-500/10 disabled:opacity-40">{deletingId === vehicle.id ? "..." : "HAPUS"}</button>
                                    </div>
                                </article>
                            ))
                        )}
                    </div>

                    <p className="mt-4 text-[10px] tracking-wider text-neutral-600">
                        MENAMPILKAN {filteredVehicles.length} DARI {total} KENDARAAN
                    </p>
                </section>
            </div>

            {/* CREATE / EDIT MODAL */}
            {modalOpen && (
                <div
                    className="fixed inset-0 z-[9999] flex items-end justify-center overflow-y-auto bg-black/85 p-0 backdrop-blur-sm sm:items-center sm:p-5"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget && !saving) {
                            closeModal();
                        }
                    }}
                >
                    <div className="my-auto flex max-h-[94dvh] w-full max-w-3xl flex-col overflow-hidden border border-white/10 bg-[#101010] shadow-2xl sm:max-h-[calc(100dvh-40px)]">

                        {/* MODAL HEADER */}
                        <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#101010] p-4 sm:p-6">
                            <div>
                                <p className="text-[9px] font-black tracking-[0.3em] text-red-500">
                                    ANDRIAN MOTOR / INVENTORY
                                </p>

                                <h2 className="mt-2 text-lg font-black uppercase sm:text-xl">
                                    {editingId ? "EDIT KENDARAAN" : "TAMBAH KENDARAAN"}
                                    <span className="text-red-600">.</span>
                                </h2>
                            </div>

                            <button
                                type="button"
                                onClick={closeModal}
                                disabled={saving}
                                className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/10 text-neutral-400 transition hover:border-red-500 hover:text-white disabled:opacity-50"
                            >
                                ✕
                            </button>
                        </div>

                        {/* SCROLLABLE FORM */}
                        <form
                            id="vehicle-admin-form"
                            onSubmit={saveVehicle}
                            className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
                        >
                            <div className="p-4 sm:p-6">

                                {/* MULTIPLE VEHICLE IMAGES */}
                                <div className="mb-7">
                                    <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
                                        <div>
                                            <label className="block text-[10px] font-bold tracking-widest text-neutral-400">
                                                FOTO KENDARAAN
                                            </label>
                                            <p className="mt-1 text-[10px] text-neutral-600">
                                                Atur urutan lewat tombol panah di kanan. Foto paling atas menjadi foto utama.
                                            </p>
                                        </div>
                                        <span className="text-[10px] font-bold text-red-500">{imageItems.length} FOTO</span>
                                    </div>

                                    <div className="space-y-2">
                                        {imageItems.map((item, index) => (
                                            <div
                                                key={item.id}
                                                className="flex items-center gap-3 border border-white/10 bg-[#0b0b0b] p-2"
                                            >
                                                <div className="h-16 w-20 shrink-0 overflow-hidden bg-[#1a1a1a]">
                                                    {item.url && (
                                                        <img
                                                            src={item.url}
                                                            alt={`Foto kendaraan ${index + 1}`}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    )}
                                                </div>

                                                <div className="min-w-0 flex-1">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="text-[10px] font-black text-white">
                                                            FOTO {String(index + 1).padStart(2, "0")}
                                                        </span>
                                                        {index === 0 && (
                                                            <span className="bg-red-600 px-2 py-1 text-[8px] font-black tracking-wider text-white">
                                                                FOTO UTAMA
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="mt-1 truncate text-[9px] text-neutral-600">
                                                        {item.file?.name || "Foto tersimpan"}
                                                    </p>
                                                </div>

                                                <div className="flex shrink-0 items-center gap-1">
                                                    <button
                                                        type="button"
                                                        onClick={() => moveImageBy(index, -1)}
                                                        disabled={index === 0}
                                                        className="flex h-9 w-9 items-center justify-center border border-white/10 text-lg text-white transition active:bg-white/10 disabled:opacity-20"
                                                        aria-label={`Pindahkan foto ${index + 1} ke atas`}
                                                        title="Naikkan urutan"
                                                    >
                                                        ↑
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => moveImageBy(index, 1)}
                                                        disabled={index === imageItems.length - 1}
                                                        className="flex h-9 w-9 items-center justify-center border border-white/10 text-lg text-white transition active:bg-white/10 disabled:opacity-20"
                                                        aria-label={`Pindahkan foto ${index + 1} ke bawah`}
                                                        title="Turunkan urutan"
                                                    >
                                                        ↓
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeImage(item.id)}
                                                        className="flex h-9 w-9 items-center justify-center border border-red-500/20 text-lg font-bold text-red-500 transition active:bg-red-500/10"
                                                        aria-label={`Hapus foto ${index + 1}`}
                                                        title="Hapus foto"
                                                    >
                                                        ×
                                                    </button>
                                                </div>
                                            </div>
                                        ))}

                                        <label className="flex min-h-16 cursor-pointer items-center justify-center gap-3 border border-dashed border-white/20 bg-[#0b0b0b] px-4 py-4 text-center transition hover:border-red-500 hover:bg-red-500/5">
                                            <span className="text-2xl text-neutral-500">+</span>
                                            <span>
                                                <span className="block text-[10px] font-black tracking-widest">TAMBAH FOTO</span>
                                                <span className="mt-1 block text-[9px] text-neutral-600">JPG, PNG, WEBP · Maks. 5 MB/foto</span>
                                            </span>
                                            <input
                                                type="file"
                                                accept="image/jpeg,image/png,image/webp,image/avif"
                                                multiple
                                                className="hidden"
                                                onChange={(e) => {
                                                    handleFilesChange(e.target.files);
                                                    e.currentTarget.value = "";
                                                }}
                                            />
                                        </label>
                                    </div>
                                    {imageItems.length > 1 && (
                                        <p className="mt-3 text-[10px] text-neutral-600">
                                            Gunakan ↑ dan ↓ di sisi kanan untuk mengatur posisi foto. Foto nomor 01 menjadi foto utama.
                                        </p>
                                    )}
                                </div>

                                {/* FORM FIELDS */}
                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <Field label="NAMA KENDARAAN">
                                        <input
                                            required
                                            value={form.name}
                                            onChange={(e) => {
                                                const name = e.target.value;

                                                setForm((current) => ({
                                                    ...current,
                                                    name,
                                                    slug: makeSlug(name),
                                                }));
                                            }}
                                            placeholder="Contoh: Kawasaki ZX-25R"
                                            className="admin-input"
                                        />
                                    </Field>

                                    <Field label="BRAND">
                                        <input
                                            required
                                            value={form.brand}
                                            onChange={(e) =>
                                                updateField("brand", e.target.value)
                                            }
                                            placeholder="Contoh: Kawasaki"
                                            className="admin-input"
                                        />
                                    </Field>

                                    <Field label="SLUG">
                                        <input
                                            required
                                            value={form.slug}
                                            onChange={(e) =>
                                                updateField("slug", makeSlug(e.target.value))
                                            }
                                            placeholder="kawasaki-zx-25r"
                                            className="admin-input"
                                        />
                                    </Field>

                                    <Field label="KATEGORI">
                                        <select
                                            value={form.category}
                                            onChange={(e) =>
                                                updateField("category", e.target.value)
                                            }
                                            className="admin-input"
                                        >
                                            <option value="Motor">Motor</option>
                                            <option value="Mobil">Mobil</option>
                                        </select>
                                    </Field>

                                    <Field label="TAHUN">
                                        <input
                                            required
                                            type="number"
                                            min="1900"
                                            max="2100"
                                            value={form.year}
                                            onChange={(e) =>
                                                updateField("year", e.target.value)
                                            }
                                            placeholder="2024"
                                            className="admin-input"
                                        />
                                    </Field>

                                    <Field label="HARGA (RUPIAH)">
                                        <input
                                            required
                                            type="number"
                                            min="1"
                                            value={form.price}
                                            onChange={(e) =>
                                                updateField("price", e.target.value)
                                            }
                                            placeholder="105000000"
                                            className="admin-input"
                                        />
                                    </Field>

                                    <Field label="TRANSMISI">
                                        <select
                                            value={form.transmission}
                                            onChange={(e) =>
                                                updateField("transmission", e.target.value)
                                            }
                                            className="admin-input"
                                        >
                                            <option value="Manual">Manual</option>
                                            <option value="Automatic">Automatic</option>
                                            <option value="CVT">CVT</option>
                                        </select>
                                    </Field>

                                    <Field label="KONDISI">
                                        <select
                                            value={form.condition}
                                            onChange={(e) =>
                                                updateField("condition", e.target.value)
                                            }
                                            className="admin-input"
                                        >
                                            <option value="Baru">Baru</option>
                                            <option value="Bekas">Bekas</option>
                                        </select>
                                    </Field>

                                    <Field label="STATUS">
                                        <select
                                            value={form.status}
                                            onChange={(e) =>
                                                updateField("status", e.target.value)
                                            }
                                            className="admin-input"
                                        >
                                            <option value="Available">Available</option>
                                            <option value="Sold">Sold</option>
                                        </select>
                                    </Field>

                                    <Field label="ODOMETER (KM)">
                                        <input
                                            type="number"
                                            min="0"
                                            value={form.mileage}
                                            onChange={(e) =>
                                                updateField("mileage", e.target.value)
                                            }
                                            placeholder="15000"
                                            className="admin-input"
                                        />
                                    </Field>

                                    <Field label="WARNA">
                                        <input
                                            value={form.color}
                                            onChange={(e) =>
                                                updateField("color", e.target.value)
                                            }
                                            placeholder="Hitam"
                                            className="admin-input"
                                        />
                                    </Field>

                                    <Field label="MESIN">
                                        <input
                                            value={form.engine}
                                            onChange={(e) =>
                                                updateField("engine", e.target.value)
                                            }
                                            placeholder="250cc"
                                            className="admin-input"
                                        />
                                    </Field>

                                    <Field label="NOMOR PLAT">
                                        <input
                                            value={form.plate_number}
                                            onChange={(e) =>
                                                updateField("plate_number", e.target.value)
                                            }
                                            placeholder="N 1234 ABC"
                                            className="admin-input"
                                        />
                                    </Field>

                                    <div className="sm:col-span-2">
                                        <Field label="DESKRIPSI">
                                            <textarea
                                                rows={4}
                                                value={form.description}
                                                onChange={(e) =>
                                                    updateField("description", e.target.value)
                                                }
                                                placeholder="Deskripsi kendaraan..."
                                                className="admin-input resize-y"
                                            />
                                        </Field>
                                    </div>
                                </div>

                                {modalError && (
                                    <p className="mt-5 border border-red-500/20 bg-red-500/5 p-3 text-xs text-red-400">
                                        {modalError}
                                    </p>
                                )}
                            </div>
                        </form>

                        {/* FIXED FOOTER */}
                        <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-white/10 bg-[#101010] p-4 sm:flex-row sm:justify-end sm:gap-3 sm:p-6">
                            <button
                                type="button"
                                disabled={saving}
                                onClick={closeModal}
                                className="w-full border border-white/15 px-6 py-4 text-xs font-bold tracking-widest transition hover:border-white disabled:opacity-50 sm:w-auto"
                            >
                                BATAL
                            </button>

                            <button
                                type="submit"
                                form="vehicle-admin-form"
                                disabled={saving}
                                className="w-full bg-red-600 px-8 py-4 text-xs font-black tracking-widest transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                            >
                                {saving
                                    ? "MENYIMPAN..."
                                    : editingId
                                        ? "SIMPAN PERUBAHAN"
                                        : "TAMBAHKAN KENDARAAN"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* GLOBAL INPUT STYLE */}
            <style jsx global>{`
                .admin-input {
                    width: 100%;
                    border: 1px solid rgba(255,255,255,0.12);
                    background: #090909;
                    padding: 13px 14px;
                    color: white;
                    font-size: 12px;
                    outline: none;
                    transition: border-color 0.2s;
                    border-radius: 0;
                }

                .admin-input:focus {
                    border-color: #dc2626;
                }

                .admin-input::placeholder {
                    color: #555;
                }

                .admin-input option {
                    background: #111;
                    color: white;
                }

                .admin-input:disabled {
                    opacity: 0.5;
                }
            `}</style>
        </main>
    );
}

// FORM FIELD COMPONENT
function Field({
    label,
    children,
}: {
    label: string;
    children: ReactNode;
}) {
    return (
        <label className="block">
            <span className="mb-2 block text-[10px] font-bold tracking-widest text-neutral-400">
                {label}
            </span>

            {children}
        </label>
    );
}
