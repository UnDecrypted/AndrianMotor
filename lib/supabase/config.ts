export function getSupabaseConfig() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseAnonKey) {
    const missing = [
      !supabaseUrl && "NEXT_PUBLIC_SUPABASE_URL",
      !supabaseAnonKey && "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    ].filter((name): name is string => Boolean(name));

    throw new Error(
      `Missing Supabase environment variable(s): ${missing.join(", ")}. Set them in the deployment environment and rebuild.`
    );
  }

  return { supabaseUrl, supabaseAnonKey };
}
