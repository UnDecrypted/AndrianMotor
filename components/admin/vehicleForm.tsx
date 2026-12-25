
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type VehicleFormData = {
    name: string;
    slug: string;
    brand: string;
    category: string;
    year: string;
    price: string;
    transmission: string;
    condition: string;
    status: string;
    mileage: string;
    description: string;
    image: string;
};

const initialForm: VehicleFormData = {
    name: "",
    slug: "",
    brand: "",
    category: "Motor",
    year: "",
    price: "",
    transmission: "Manual",
    condition: "Bekas",
    status: "available",
    mileage: "",
    description: "",
    image: "",
};

export default function VehicleForm({
    vehicleId,
}: {
    vehicleId?: string;
}) {
    const router = useRouter();

    const [form, setForm] = useState<VehicleFormData>(initialForm);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(!!vehicleId);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!vehicleId) return;

        async function fetchVehicle() {
            const supabase = createClient();

            const { data, error } = await supabase
                .from("vehicles")
                .select("*")
                .eq("id", vehicleId)
                .single();

            if (error || !data) {
                setError(error?.message || "Kendaraan tidak ditemukan.");
                setFetching(false);
                return;
            }

            setForm({
                name: data.name || "",
                slug: data.slug || "",
                brand: data.brand || "",
                category: data.category || "Motor",
                year: String(data.year || ""),
                price: String(data.price || ""),
                transmission: data.transmission || "Manual",
                condition: data.condition || "Bekas",
                status: data.status || "available",
                mileage: String(data.mileage || ""),
                description: data.description || "",
                image: data.image || "",
            });

            setPreview(data.image || "");
            setFetching(false);
        }

        fetchVehicle();
    }, [vehicleId]);

    function updateField(
        key: keyof VehicleFormData,
        value: string
    ) {
        setForm((prev) => ({
            ...prev,
            [key]: value,
        }));
    }

    function handleNameChange(value: string) {
        setForm((prev) => ({
            ...prev,
            name: value,
            slug: value
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, ""),
        }));
    }

    function handleImageChange(file: File | null) {
        setImageFile(file);

        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        setLoading(true);
        setError("");

        const supabase = createClient();

        try {
            let imageUrl = form.image;

            if (imageFile) {
                const fileExtension = imageFile.name.split(".").pop();
                const fileName = `${crypto.randomUUID()}.${fileExtension}`;
                const filePath = `vehicles/${fileName}`;

                const { error: uploadError } = await supabase.storage
                    .from("vehicle-images")
                    .upload(filePath, imageFile, {
                        cacheControl: "3600",
                        upsert: false,
                    });

                if (uploadError) {
                    throw uploadError;
                }

                const { data } = supabase.storage
                    .from("vehicle-images")
                    .getPublicUrl(filePath);

                imageUrl = data.publicUrl;
            }

            if (!imageUrl) {
                throw new Error("Foto kendaraan wajib diisi.");
            }

            const payload = {
                name: form.name.trim(),
                slug: form.slug.trim(),
                brand: form.brand.trim(),
                category: form.category,
                year: Number(form.year),
                price: Number(form.price),
                transmission: form.transmission,
                condition: form.condition,
                status: form.status,
                mileage: Number(form.mileage || 0),
                description: form.description.trim(),
                image: imageUrl,
            };

            if (vehicleId) {
                const { error: updateError } = await supabase
                    .from("vehicles")
                    .update(payload)
                    .eq("id", vehicleId);

                if (updateError) throw updateError;
            } else {
                const { error: insertError } = await supabase
                    .from("vehicles")
                    .insert(payload);

                if (insertError) throw insertError;
            }

            router.push("/admin/vehicles");
            router.refresh();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Terjadi kesalahan."
            );
            setLoading(false);
        }
    }

    const inputClass =
        "w-full border border-white/10 bg-[#090909] px-4 py-3 text-sm text-white outline-none transition focus:border-red-600";

    const labelClass =
        "mb-2 block text-[10px] font-bold tracking-widest text-neutral-400";

    if (fetching) {
        return (
            <div className="py-20 text-center text-sm text-neutral-500">
                Memuat data kendaraan...
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_340px]">

                <div className="space-y-6">
                    <section className="border border-white/10 bg-[#101010] p-6">
                        <h2 className="mb-6 text-sm font-black tracking-widest">
                            INFORMASI KENDARAAN
                        </h2>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <label className={labelClass}>NAMA KENDARAAN</label>
                                <input
                                    required
                                    className={inputClass}
                                    value={form.name}
                                    onChange={(e) => handleNameChange(e.target.value)}
                                    placeholder="Contoh: Kawasaki Ninja ZX-25R"
                                />
                            </div>

                            <div>
                                <label className={labelClass}>SLUG / URL</label>
                                <input
                                    required
                                    className={inputClass}
                                    value={form.slug}
                                    onChange={(e) => updateField("slug", e.target.value)}
                                    placeholder="kawasaki-ninja-zx-25r"
                                />
                            </div>

                            <div>
                                <label className={labelClass}>BRAND</label>
                                <input
                                    required
                                    className={inputClass}
                                    value={form.brand}
                                    onChange={(e) => updateField("brand", e.target.value)}
                                    placeholder="Kawasaki"
                                />
                            </div>

                            <div>
                                <label className={labelClass}>KATEGORI</label>
                                <select
                                    className={inputClass}
                                    value={form.category}
                                    onChange={(e) => updateField("category", e.target.value)}
                                >
                                    <option value="Motor">Motor</option>
                                    <option value="Mobil">Mobil</option>
                                </select>
                            </div>

                            <div>
                                <label className={labelClass}>TAHUN</label>
                                <input
                                    required
                                    type="number"
                                    min="1900"
                                    className={inputClass}
                                    value={form.year}
                                    onChange={(e) => updateField("year", e.target.value)}
                                    placeholder="2024"
                                />
                            </div>

                            <div>
                                <label className={labelClass}>HARGA (RUPIAH)</label>
                                <input
                                    required
                                    type="number"
                                    min="0"
                                    className={inputClass}
                                    value={form.price}
                                    onChange={(e) => updateField("price", e.target.value)}
                                    placeholder="105000000"
                                />
                            </div>

                            <div>
                                <label className={labelClass}>ODOMETER (KM)</label>
                                <input
                                    type="number"
                                    min="0"
                                    className={inputClass}
                                    value={form.mileage}
                                    onChange={(e) => updateField("mileage", e.target.value)}
                                    placeholder="12000"
                                />
                            </div>

                            <div>
                                <label className={labelClass}>TRANSMISI</label>
                                <select
                                    className={inputClass}
                                    value={form.transmission}
                                    onChange={(e) => updateField("transmission", e.target.value)}
                                >
                                    <option value="Manual">Manual</option>
                                    <option value="Matic">Matic</option>
                                    <option value="Automatic">Automatic</option>
                                </select>
                            </div>

                            <div>
                                <label className={labelClass}>KONDISI</label>
                                <select
                                    className={inputClass}
                                    value={form.condition}
                                    onChange={(e) => updateField("condition", e.target.value)}
                                >
                                    <option value="Baru">Baru</option>
                                    <option value="Bekas">Bekas</option>
                                </select>
                            </div>

                            <div>
                                <label className={labelClass}>STATUS UNIT</label>
                                <select
                                    className={inputClass}
                                    value={form.status}
                                    onChange={(e) => updateField("status", e.target.value)}
                                >
                                    <option value="available">Tersedia</option>
                                    <option value="sold">Terjual</option>
                                </select>
                            </div>

                            <div className="sm:col-span-2">
                                <label className={labelClass}>DESKRIPSI</label>
                                <textarea
                                    rows={5}
                                    className={inputClass}
                                    value={form.description}
                                    onChange={(e) => updateField("description", e.target.value)}
                                    placeholder="Deskripsikan kondisi dan detail kendaraan..."
                                />
                            </div>
                        </div>
                    </section>
                </div>

                <div>
                    <section className="border border-white/10 bg-[#101010] p-6">
                        <h2 className="mb-6 text-sm font-black tracking-widest">
                            FOTO KENDARAAN
                        </h2>

                        <div className="mb-5 flex aspect-[3/4] items-center justify-center overflow-hidden border border-dashed border-white/20 bg-[#090909]">
                            {preview ? (
                                <img
                                    src={preview}
                                    alt="Preview kendaraan"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="text-center text-neutral-600">
                                    <div className="mb-2 text-4xl">＋</div>
                                    <p className="text-xs">Belum ada foto</p>
                                </div>
                            )}
                        </div>

                        <label className={labelClass}>
                            PILIH FOTO
                        </label>

                        <input
                            type="file"
                            accept="image/*"
                            required={!form.image}
                            onChange={(e) =>
                                handleImageChange(e.target.files?.[0] || null)
                            }
                            className="w-full text-xs text-neutral-400 file:mr-3 file:border-0 file:bg-red-600 file:px-4 file:py-3 file:text-xs file:font-bold file:text-white"
                        />

                        <p className="mt-3 text-[10px] leading-relaxed text-neutral-500">
                            Format gambar JPG, PNG, atau WEBP.
                            Saat edit, foto lama tetap digunakan jika tidak memilih foto baru.
                        </p>
                    </section>
                </div>
            </div>

            {error && (
                <div className="border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-400">
                    {error}
                </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="px-5 py-3 text-xs font-bold tracking-widest text-neutral-400 transition hover:text-white"
                >
                    BATAL
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-red-600 px-8 py-4 text-xs font-black tracking-widest transition hover:bg-red-700 disabled:opacity-50"
                >
                    {loading
                        ? "MENYIMPAN..."
                        : vehicleId
                            ? "SIMPAN PERUBAHAN ↗"
                            : "TAMBAHKAN KENDARAAN ↗"}
                </button>
            </div>
        </form>
    );
}
