export const env = {
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL!,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  },
  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY,
    publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
  },
  easypost: {
    apiKey: process.env.EASYPOST_API_KEY,
  },
  admin: {
    jwtSecret: process.env.JWT_SECRET,
    password: process.env.ADMIN_PASSWORD,
  },
  resend: {
    apiKey: process.env.RESEND_API_KEY,
  },
  site: {
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://phocusplus.com",
  },
} as const;
