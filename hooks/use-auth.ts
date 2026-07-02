import { useSession, signOut } from "@/lib/auth/client";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

export function useAuth() {
  const { data: session, isPending, error } = useSession();
  const router = useRouter();

  const handleSignOut = useCallback(async () => {
    await signOut();
    router.push("/sign-in");
  }, [router]);

  return {
    user: session?.user ?? null,
    session,
    isAuthenticated: !!session,
    isPending,
    error,
    signOut: handleSignOut,
  };
}
