"use client";

import { auth } from "@/config/firebaseConfig";
import { useUserStore } from "@/store/userStore";
import { Container, Typography } from "@mui/material";
import { EmailAuthProvider, GoogleAuthProvider } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useCallback, useMemo } from "react";
import { StyledFirebaseAuth } from "react-firebaseui";

export default function LoginPage() {
  const setUser = useUserStore((state) => state.setUser);
  const router = useRouter();

  const onLoginSuccessful = useCallback(
    async (result: any) => {
      if (result.user) {
        setUser({
          idToken: await result.user.getIdToken(),
          pictureUrl: result.user.photoURL,
        });

        return false;
      }

      return false;
    },
    [setUser],
  );

  const uiConfig = useMemo(
    () => ({
      signInFlow: "popup",
      signInOptions: [
        EmailAuthProvider.PROVIDER_ID,
        GoogleAuthProvider.PROVIDER_ID,
      ],
      callbacks: {
        signInSuccessWithAuthResult: onLoginSuccessful,
      },
      signInSuccessUrl: "/",
    }),
    [onLoginSuccessful],
  );

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h5" align="center" gutterBottom>
        Sign In
      </Typography>
      <StyledFirebaseAuth uiConfig={uiConfig} firebaseAuth={auth} />
    </Container>
  );
}
