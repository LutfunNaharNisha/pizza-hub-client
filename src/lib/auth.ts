import { betterAuth, APIError } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { getDbInstance, getMongoClientInstance } from "./mongodb";

const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
const appUrl = (process.env.NEXT_PUBLIC_APP_URL || process.env.BETTER_AUTH_URL || "http://localhost:3000").replace(/\/$/, "");

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  // Normalize: a trailing slash or missing value here causes
  // "Invalid origin" failures on Vercel deployments.
  baseURL: appUrl,
  database: mongodbAdapter(getDbInstance(), {
    client: getMongoClientInstance(),
    transaction: false,
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    maxPasswordLength: 128,
  },
  // Generous limits: default endpoint rules 429 legitimate back-to-back
  // registrations (vendor/customer/admin demo accounts) too aggressively.
  rateLimit: {
    enabled: true,
    window: 60,
    max: 100,
    customRules: {
      "/sign-in/email": { window: 60, max: 20 },
      "/sign-up/email": { window: 60, max: 20 },
    },
  },
  ...(googleEnabled
    ? {
        socialProviders: {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
          },
        },
      }
    : {}),
  // Wildcard covers Vercel production alias + deployment/preview URLs
  // (e.g. pizza-hub-client.vercel.app AND pizza-hub-client-<hash>-team.vercel.app),
  // which otherwise intermittently fail with "Invalid origin".
  trustedOrigins: [
    appUrl,
    "https://*.vercel.app",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
  ],
  user: {
    // Business collections: Better Auth owns `users` (mapped below),
    // `session`, `account`, `verification`, `jwks`. Our API adds
    // menuItems / orders / transactions in the SAME database.
    modelName: "users",
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: true,
      },
      businessName: {
        type: "string",
        required: false,
        defaultValue: "",
        input: true,
      },
      subscriptionPlan: {
        type: "string",
        required: false,
        defaultValue: "free",
        input: false,
      },
      isBlocked: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
      subscriptionExpiresAt: {
        type: "date",
        required: false,
        input: false,
      },
    },
  },
  session: {
    modelName: "sessions",
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
    cookieCache: { enabled: true, maxAge: 5 * 60 },
  },
  account: { modelName: "accounts" },
  verification: { modelName: "verifications" },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          // Admin accounts must never be creatable via public registration.
          const role = (user as any).role as string | undefined;
          if (role && role !== "customer" && role !== "vendor") {
            throw new APIError("FORBIDDEN", { message: "Invalid account role" });
          }
          return { data: { ...user, role: role || "customer" } };
        },
      },
    },
  },
  plugins: [jwt()],
});
