"use client";

import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/config/firebaseConfig";
import { useUserStore } from "@/store/userStore";

export function FirebaseAuthProvider({ children }: { children: React.ReactNode }) {
  const setUser = useUserStore((state) => state.setUser);
  const setInitialising = useUserStore((state) => state.setInitialising);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const idToken = await firebaseUser.getIdToken();
        const tokenResult = await firebaseUser.getIdTokenResult();

        setUser({
          idToken,
          pictureUrl: firebaseUser.photoURL || "",
          roles: tokenResult.claims ?? { admin: false },
        });
      } else {
        setUser(null);
      }
      setInitialising(false);
    });

    return () => unsubscribe();
  }, [setUser, setInitialising]);

  return <>{children}</>;
}
