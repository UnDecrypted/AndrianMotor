
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();

        setLoading(true);
        setError("");

        const supabase = createClient();

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error || !data.user) {
            setError(error?.message || "Login gagal.");
            setLoading(false);
            return;
        }

        if (data.user.app_metadata?.role !== "admin") {
            await supabase.auth.signOut();
            setError("Akun ini tidak memiliki akses administrator.");
            setLoading(false);
            return;
        }

        router.replace("/admin");
        router.refresh();
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#090909] px-6 text-white">
            <div className="w-full max-w-md border border-white/10 bg-[#101010] p-8 sm:p-10">
                <div className="mb-10">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center bg-red-600 text-xl font-black italic">
                            AM
                        </div>

                        <div>
                            <h1 className="text-lg font-black">
                                ANDRIAN<span className="text-red-500">MOTOR</span>
                            </h1>
                            <p className="text-[9px] tracking-[0.3em] text-neutral-500">
                                ADMINISTRATOR
                            </p>
                        </div>
                    </div>

                    <h2 className="mt-10 text-3xl font-black">
                        WELCOME <span className="text-red-600">BACK.</span>
                    </h2>

                    <p className="mt-2 text-xs text-neutral-500">
                        Masuk untuk mengelola inventaris kendaraan.
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-[10px] font-bold tracking-widest text-neutral-400">
                            EMAIL
                        </label>

                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@example.com"
                            className="w-full border border-white/10 bg-[#090909] px-4 py-4 text-sm outline-none focus:border-red-600"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-[10px] font-bold tracking-widest text-neutral-400">
                            PASSWORD
                        </label>

                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Masukkan password"
                            className="w-full border border-white/10 bg-[#090909] px-4 py-4 text-sm outline-none focus:border-red-600"
                        />
                    </div>

                    {error && (
                        <div className="border border-red-600/30 bg-red-600/5 p-3 text-xs text-red-400">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-red-600 py-4 text-xs font-black tracking-widest transition hover:bg-red-700 disabled:opacity-50"
                    >
                        {loading ? "AUTHENTICATING..." : "SIGN IN"}
                    </button>
                </form>

                <p className="mt-8 text-center text-[9px] tracking-widest text-neutral-600">
                    ANDRIAN MOTOR / SECURE ADMIN PANEL
                </p>
            </div>
        </main>
    );
}
