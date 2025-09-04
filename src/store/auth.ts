import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UserRole = "PRIVATE_NETWORK" | "MIS_ADMIN";

interface AuthState {
  token: string | null;
  username: string | null;
  role: UserRole | null;
  setAuth: (token: string, username: string, role: UserRole) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      role: null,
      username: null,
      setAuth: (token, username, role) => set({ token, username, role }),
      clearAuth: () => set({ token: null, username: null, role: null }),
    }),
    {
      name: "savix-auth",
    }
  )
);
