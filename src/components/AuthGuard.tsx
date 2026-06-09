"use client";

import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Box, CircularProgress, Container } from "@mui/material";

interface AuthGuardProps {
  children: React.ReactNode;
  adminOnly?: boolean;
}

export function AuthGuard({ children, adminOnly = false }: AuthGuardProps) {
  const { isLoggedIn, isInitialising, user } = useUserStore();
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (isInitialising) return;

    if (!isLoggedIn) {
      router.replace("/login");
      return;
    }

    if (adminOnly && !user?.roles?.admin) {
      router.replace("/");
      return;
    }

    setIsAuthorized(true);
  }, [isLoggedIn, isInitialising, user, adminOnly, router]);

  if (!isAuthorized || isInitialising) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return <>{children}</>;
}
