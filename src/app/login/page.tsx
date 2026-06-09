"use client";

import { auth } from "@/config/firebaseConfig";
import { Container, Typography } from "@mui/material";
import { EmailAuthProvider, GoogleAuthProvider } from "firebase/auth";
import { useRouter } from "next/navigation";
import { StyledFirebaseAuth } from "react-firebaseui";

export default function LoginPage() {
  const router = useRouter();
  const onLoginSuccessful = (result: any) => {
    console.log(result);
    if (result.user) {
      router.push("/");
    }
    return true;
  };

  const uiConfig = {
    signInOptions: [
      EmailAuthProvider.PROVIDER_ID,
      GoogleAuthProvider.PROVIDER_ID,
    ],
    callbacks: {
      signInSuccessWithAuthResult: onLoginSuccessful,
    },
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h5" align="center" gutterBottom>
        Sign In
      </Typography>
      <StyledFirebaseAuth uiConfig={uiConfig} firebaseAuth={auth} />
    </Container>
  );
}
