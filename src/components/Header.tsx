"use client";

import { useUserStore } from "@/store/userStore";
import Link from "next/link";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const pictureUrl = useUserStore((state) => state.user?.pictureUrl);
  const isLoggedIn = useUserStore((state) => state.isLoggedIn);
  const logout = useUserStore((state) => state.logout);
  const user = useUserStore((state) => state.user);

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: "divider" }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{ justifyContent: "space-between", minHeight: 64 }}
        >
          <Typography
            variant="h6"
            component={Link}
            href="/"
            sx={{
              fontWeight: "bold",
              color: "primary.main",
              textDecoration: "none",
            }}
          >
            Course Management
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {user?.roles?.admin && (
              <Button
                component={Link}
                href="/admin/create-user"
                sx={{
                  color: "text.secondary",
                  "&:hover": { color: "primary.main" },
                  textTransform: "none",
                  fontWeight: "medium",
                }}
              >
                Add User
              </Button>
            )}

            <Button
              component={Link}
              href="/"
              sx={{
                color: "text.secondary",
                "&:hover": { color: "primary.main" },
                textTransform: "none",
                fontWeight: "medium",
              }}
            >
              Home
            </Button>

            {isLoggedIn ? (
              <Button
                onClick={(e) => {
                  e.preventDefault();
                  logout();
                  router.push("/login");
                }}
                sx={{
                  color: "text.secondary",
                  "&:hover": { color: "primary.main" },
                  textTransform: "none",
                  fontWeight: "medium",
                }}
              >
                Logout
              </Button>
            ) : (
              <Button
                component={Link}
                href="/login"
                sx={{
                  color: "text.secondary",
                  "&:hover": { color: "primary.main" },
                  textTransform: "none",
                  fontWeight: "medium",
                }}
              >
                Login
              </Button>
            )}

            {isLoggedIn && pictureUrl && (
              <Avatar
                src={pictureUrl}
                alt="User Avatar"
                sx={{ width: 32, height: 32, ml: 1 }}
              />
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
