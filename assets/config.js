// Wearly site settings. Fill these in to switch features on; leave a value empty to keep
// that feature off. Everything here is public by design — never put a secret key here.
window.WEARLY_CONFIG = {
  // Waitlist (Supabase). Dashboard → Project Settings → API:
  //   supabaseUrl     = "Project URL", e.g. "https://abcd1234.supabase.co"
  //   supabaseAnonKey = the "anon" / "publishable" key (NOT the service_role / secret key)
  // Run supabase/waitlist.sql first so the table and its insert-only rules exist.
  supabaseUrl: "",
  supabaseAnonKey: "",

  // Shown on the privacy page so people can ask to be removed. The waitlist stays
  // hidden until this is set too.
  contactEmail: "",

  // Cloudflare Web Analytics (cookieless). Cloudflare dashboard → Analytics & Logs →
  // Web Analytics → Add a site → copy the token from the snippet's data-cf-beacon.
  cloudflareAnalyticsToken: "",

  // Instagram "Comment WAITLIST" DM signups. Set to true only once the DM automation is
  // live and tested; the privacy page then describes it. Needs
  // contactEmail too, so people know where to ask for removal.
  instagramWaitlist: false,
};
