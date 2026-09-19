/**
 * Public Supabase settings for the browser client.
 *
 * The publishable/anon key is designed to be public. Never put a Supabase service-role
 * key, database password, or other secret in this file or any frontend file.
 */
window.CODEQUEST_SUPABASE_CONFIG = Object.freeze({
  url: "https://YOUR_PROJECT_REF.supabase.co",
  // Prefer the newer publishable key. The legacy anon key is also supported.
  publishableKey: "YOUR_SUPABASE_PUBLISHABLE_KEY",
  anonKey: "",
});
