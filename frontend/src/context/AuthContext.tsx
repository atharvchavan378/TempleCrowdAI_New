/**
 * Authentication context: exposes the current user, loading state, and
 * login/signup/logout actions to the entire component tree. Backed by
 * React Query for server-state caching of the "current user" resource.
 */

import { createContext, useCallback, useMemo, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { authService } from "@/services/authService";
import { userService } from "@/services/userService";
import { tokenStorage } from "@/utils/storage";
import type { LoginPayload, SignupPayload, User } from "@/types/auth";

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<User>;
  signup: (payload: SignupPayload) => Promise<User>;
  logout: () => void;
  refetchUser: () => Promise<unknown>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const hasToken = Boolean(tokenStorage.getAccessToken());

  const {
    data: user,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["auth", "me"],
    queryFn: userService.getMe,
    enabled: hasToken,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

  const login = useCallback(
    async (payload: LoginPayload) => {
      const tokens = await authService.login(payload);
      tokenStorage.setTokens(tokens.access_token, tokens.refresh_token);
      const result = await refetch();
      if (!result.data) throw new Error("Failed to load user profile after login");
      return result.data;
    },
    [refetch]
  );

  const signup = useCallback(async (payload: SignupPayload) => {
    return authService.signup(payload);
  }, []);

  const logout = useCallback(() => {
    tokenStorage.clearTokens();
    queryClient.setQueryData(["auth", "me"], null);
    queryClient.clear();
  }, [queryClient]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: user ?? null,
      isAuthenticated: Boolean(user),
      isLoading: hasToken && isLoading,
      login,
      signup,
      logout,
      refetchUser: refetch,
    }),
    [user, isLoading, hasToken, login, signup, logout, refetch]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
