const missingEnvironmentMessage =
  "Supabase environment variables are not configured for this project.";

export function getSupabaseEnvironment() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return {
      isConfigured: false as const,
      message: missingEnvironmentMessage,
    };
  }

  return {
    isConfigured: true as const,
    url,
    anonKey,
  };
}
