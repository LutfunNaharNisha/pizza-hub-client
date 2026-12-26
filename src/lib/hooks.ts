"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch, clearApiToken } from "./api";
import { getSessionUser, useSession, signOut } from "./auth-client";
import type { Profile } from "./types";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const FAV_KEY = "pizzahub-favorites";

/** Live role/profile for the signed-in user. `loading` stays true while
 *  the session is being resolved, so guards never redirect prematurely
 *  on reload. */
export function useAuthProfile() {
  const { data: session, isPending } = useSession();
  const user = getSessionUser(session?.user);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const router = useRouter();

  const refresh = useCallback(async () => {
    if (!session) {
      setProfile(null);
      return;
    }
    setProfileLoading(true);
    try {
      const data = await apiFetch<Profile>("/api/users/me");
      setProfile(data);
    } catch (e: any) {
      if (e?.status === 403) {
        toast.error("Your account is blocked. You have been signed out.");
        clearApiToken();
        await signOut();
        router.push("/sign-in");
      }
      // Transient errors keep the session-derived role; pages can retry.
    } finally {
      setProfileLoading(false);
    }
  }, [session, router]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return {
    session,
    user,
    isPending,
    profile,
    profileLoading,
    role: (profile?.role || user?.role || null) as string | null,
    refresh,
  };
}

/** Customer favorites stored locally (no extra collection needed). */
export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try {
      setFavorites(JSON.parse(localStorage.getItem(FAV_KEY) || "[]"));
    } catch {
      setFavorites([]);
    }
  }, []);

  const toggle = useCallback(
    (id: string) => {
      setFavorites((prev) => {
        const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
        localStorage.setItem(FAV_KEY, JSON.stringify(next));
        return next;
      });
    },
    []
  );

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  return { favorites, toggle, isFavorite };
}
