"use client";

import { useState, useMemo } from "react";
import type { ChangeEvent } from "react";
import type { SelectChangeEvent } from "@mui/material/Select";
import { Timestamp, collection, doc } from "firebase/firestore";
import { createCourse } from "@/actions/courses";
import { db } from "@/config/firebaseConfig";
import FileUploadButton from "@/components/FileUploadButton";
import {
  TextField,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Checkbox,
  FormControlLabel,
  Stack,
  Container,
  Typography,
  Button,
  Alert,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { AuthGuard } from "@/components/AuthGuard";

type FormData = {
  admin: boolean;
  email: string;
  password: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function CreateCoursePage() {
  const router = useRouter();

  const courseId = useMemo(() => doc(collection(db, "courses")).id, []);

  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
    admin: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    if (formData.admin === undefined)
      newErrors.admin = "Admin status is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));

    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(false);

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const userData = {
        email: formData.email,
        password: formData.password,
        admin: formData.admin,
      };

      await createUser(userData);
      setSubmitSuccess(true);
      setFormData({
        email: "",
        password: "",
        admin: false,
      });
      router.push("/");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to create user";
      setSubmitError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthGuard adminOnly>
      <Container maxWidth="sm">
        <form onSubmit={handleSubmit}>
          <Stack spacing={3} sx={{ py: 3 }}>
            <Typography variant="h5">Create New User</Typography>

            {submitError && <Alert severity="error">{submitError}</Alert>}
            {submitSuccess && (
              <Alert severity="success">User created successfully!</Alert>
            )}

            <TextField
              fullWidth
              name="email"
              label="Email"
              value={formData.email}
              onChange={handleInputChange}
              error={!!errors.email}
              helperText={errors.email || "Enter an email for your user."}
            />

            <TextField
              fullWidth
              name="password"
              label="Password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              error={!!errors.password}
              helperText={errors.password || "Enter a password for your user."}
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.admin}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      admin: e.target.checked,
                    }))
                  }
                />
              }
              label="Is this an admin user?"
            />

            <Button
              variant="contained"
              type="submit"
              disabled={isSubmitting}
              size="large"
            >
              {isSubmitting ? "Creating..." : "Create User"}
            </Button>
          </Stack>
        </form>
      </Container>
    </AuthGuard>
  );
}
