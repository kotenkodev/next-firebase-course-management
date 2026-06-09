import { updateCourse } from "@/actions/courses";
import { Course } from "@/types/course";
import {
  Box,
  Button,
  Checkbox,
  Container,
  FormControlLabel,
  Stack,
  TextField,
  Typography,
  Alert,
} from "@mui/material";
import { useState, ChangeEvent } from "react";

type FormData = {
  description: string;
  longDescription: string;
  promo: boolean;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

interface EditCourseProps {
  course: Course;
  onClose: () => void;
  onUpdated: () => void;
}

export default function EditCourse({
  course,
  onClose,
  onUpdated,
}: EditCourseProps) {
  const [formData, setFormData] = useState<FormData>({
    description: course.description || "",
    longDescription: course.longDescription || "",
    promo: course.promo || false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.description.trim())
      newErrors.description = "Title is required";
    if (!formData.longDescription.trim())
      newErrors.longDescription = "Description is required";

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

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const changes: Partial<Course> = {
        description: formData.description,
        longDescription: formData.longDescription,
        promo: formData.promo,
      };

      await updateCourse(course.id, changes);
      onUpdated();
      onClose();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to update course";
      setSubmitError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h5" component="h1" gutterBottom>
        Edit Course
      </Typography>

      {submitError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {submitError}
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <Stack spacing={3}>
          <TextField
            fullWidth
            name="description"
            label="Course Title"
            value={formData.description}
            onChange={handleInputChange}
            error={!!errors.description}
            helperText={errors.description || "Enter a title for your course."}
          />
          <TextField
            fullWidth
            name="longDescription"
            label="Course Description"
            value={formData.longDescription}
            onChange={handleInputChange}
            error={!!errors.longDescription}
            helperText={
              errors.longDescription || "Enter a description for your course."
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
                name="promo"
                checked={formData.promo}
                onChange={handleInputChange}
              />
            }
            label="Is this a promotional course?"
          />
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
            <Button
              variant="outlined"
              onClick={onClose}
              disabled={isSubmitting}
              size="large"
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              type="submit"
              disabled={isSubmitting}
              size="large"
            >
              {isSubmitting ? "Updating..." : "Update Course"}
            </Button>
          </Box>
        </Stack>
      </form>
    </Container>
  );
}
