"use client";

import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [jwtClient()],
});

export const { signIn, signUp, signOut, useSession } = authClient;

type SessionUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role?: string;
  businessName?: string;
  subscriptionPlan?: string;
};

export function getSessionUser(user: unknown): SessionUser | null {
  if (!user || typeof user !== "object") return null;
  return user as SessionUser;
}
