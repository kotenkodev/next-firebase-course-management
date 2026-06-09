import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { auth } from "@/config/firebaseConfig";
import { signOut } from "firebase/auth";
import { UserRoles } from "@/types/user-roles";

interface User {
  idToken: string;
  pictureUrl: string;
  roles: UserRoles;
}

interface UserState {
  isLoggedIn: boolean;
  isInitialising: boolean;
  user: User | null;
  setUser: (user: User | null) => void;
  setInitialising: (isInitialising: boolean) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  devtools(
    persist(
      (set) => ({
        isLoggedIn: false,
        isInitialising: true,
        user: null,
        setUser: (user) => set({ user, isLoggedIn: !!user, isInitialising: false }, false, "setUser"),
        setInitialising: (isInitialising) => set({ isInitialising }, false, "setInitialising"),
        logout: () => {
          try {
            signOut(auth).then(() => {
              set({ user: null, isLoggedIn: false }, false, "logout");
            });
          } catch (error) {
            console.error("Error during logout:", error);
          }
        },
      }),
      {
        name: "user-auth-storage",
      },
    ),
    { name: "UserStore" },
  ),
);
