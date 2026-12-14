import { loadEnv, defineConfig } from "@medusajs/framework/utils";

loadEnv(process.env.NODE_ENV || "development", process.cwd());

/**
 * Payments: the built-in manual provider pp_system_default is registered by
 * Medusa itself. Do not add Stripe here until a later phase.
 * The insertion point is documented in docs/PAYMENTS.md.
 */
const databaseDriverOptions = process.env.DATABASE_URL?.includes("sslmode=")
  ? { connection: { ssl: { rejectUnauthorized: false } } }
  : null;

module.exports = defineConfig({
  admin: {
    disable: process.env.NODE_ENV === "production",
  },
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    ...(databaseDriverOptions ? { databaseDriverOptions } : {}),
    http: {
      storeCors: process.env.STORE_CORS,
      adminCors: process.env.ADMIN_CORS,
      authCors: process.env.AUTH_CORS,
      jwtSecret: process.env.JWT_SECRET,
      cookieSecret: process.env.COOKIE_SECRET,
    },
  },
});
