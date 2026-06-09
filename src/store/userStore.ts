import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface User {
  idToken: string;
  pictureUrl: string;
}

interface UserState {
  isLoggedIn: boolean;
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  devtools(
    persist(
      (set) => ({
        isLoggedIn: false,
        user: null,
        setUser: (user) => set({ user, isLoggedIn: !!user }, false, "setUser"),
        logout: () => set({ user: null, isLoggedIn: false }, false, "logout"),
      }),
      {
        name: "user-auth-storage",
      },
    ),
    { name: "UserStore" },
  ),
);
