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
  title: string;
  category: string;
  url: string;
  description: string;
  isPromotion: boolean;
  startDate: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function CreateCoursePage() {
  const router = useRouter();

  // Pre-generate a Firestore ID for the course so we can use it for Storage paths
  const courseId = useMemo(() => doc(collection(db, "courses")).id, []);

  const [formData, setFormData] = useState<FormData>({
    title: "",
    category: "",
    url: "",
    description: "",
    isPromotion: false,
    startDate: "",
  });

  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.category) newErrors.category = "Category is required";
    if (!formData.url.trim()) newErrors.url = "URL is required";
    if (!formData.description.trim())
      newErrors.description = "Description is required";
    if (formData.isPromotion && !formData.startDate) {
      newErrors.startDate = "Start date is required for promotional courses";
    }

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

  const handleSelectChange = (e: SelectChangeEvent) => {
    const value = e.target.value;
    setFormData((prev) => ({
      ...prev,
      category: value,
    }));

    if (errors.category) {
      setErrors((prev) => ({ ...prev, category: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(false);

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const courseData = {
        description: formData.title,
        longDescription: formData.description,
        url: formData.url,
        categories: [formData.category],
        promo: formData.isPromotion,
        seqNo: 0,
        lessonsCount: 0,
        iconUrl: thumbnailUrl,
        ...(formData.isPromotion && {
          promoStartAt: Timestamp.fromDate(new Date(formData.startDate)),
        }),
      };

      await createCourse(courseData, courseId);
      setSubmitSuccess(true);
      setFormData({
        title: "",
        category: "",
        url: "",
        description: "",
        isPromotion: false,
        startDate: "",
      });
      router.push("/");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to create course";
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
            <Typography variant="h5">Create New Course</Typography>

            {submitError && <Alert severity="error">{submitError}</Alert>}
            {submitSuccess && (
              <Alert severity="success">Course created successfully!</Alert>
            )}

            <TextField
              fullWidth
              name="title"
              label="Course Title"
              value={formData.title}
              onChange={handleInputChange}
              error={!!errors.title}
              helperText={errors.title || "Enter a title for your course."}
            />

            <FormControl fullWidth>
              <Typography variant="subtitle2" gutterBottom>
                Course Thumbnail
              </Typography>

              <FileUploadButton
                courseId={courseId}
                onUploadComplete={setThumbnailUrl}
              />

              <FormHelperText>
                Upload a thumbnail for your course.
              </FormHelperText>
            </FormControl>

            <FormControl fullWidth error={!!errors.category}>
              <InputLabel id="category-label">Course Category</InputLabel>

              <Select
                labelId="category-label"
                value={formData.category}
                label="Course Category"
                onChange={handleSelectChange}
              >
                <MenuItem value="BEGINNER">Beginner</MenuItem>
                <MenuItem value="ADVANCED">Advanced</MenuItem>
              </Select>
              {errors.category && (
                <FormHelperText>{errors.category}</FormHelperText>
              )}
            </FormControl>

            <TextField
              fullWidth
              name="url"
              label="Course URL"
              value={formData.url}
              onChange={handleInputChange}
              error={!!errors.url}
              helperText={errors.url || "Enter the URL for your course."}
            />

            <TextField
              fullWidth
              name="description"
              label="Course Description"
              value={formData.description}
              onChange={handleInputChange}
              error={!!errors.description}
              helperText={
                errors.description || "Enter a description for your course."
              }
              multiline
              minRows={4}
              inputProps={{
                style: { resize: "vertical" },
              }}
              sx={{
                "& .MuiInputBase-root": {
                  resize: "vertical",
                  overflow: "auto",
                  minHeight: "120px",
                  minWidth: "100%",
                },
              }}
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isPromotion}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      isPromotion: e.target.checked,
                    }))
                  }
                />
              }
              label="Is this a promotional course?"
            />

            <TextField
              fullWidth
              name="startDate"
              label="Start Date"
              type="date"
              value={formData.startDate}
              onChange={handleInputChange}
              error={!!errors.startDate}
              helperText={errors.startDate}
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
            />

            <Button
              variant="contained"
              type="submit"
              disabled={isSubmitting}
              size="large"
            >
              {isSubmitting ? "Creating..." : "Create Course"}
            </Button>
          </Stack>
        </form>
      </Container>
    </AuthGuard>
  );
}
