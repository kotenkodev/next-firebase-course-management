"use client";

import { useState } from "react";
import FileUploadButton from "@/components/FileUploadButton";
import {
  Box,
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
} from "@mui/material";

export default function CreateCoursePage() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    isPromotion: false,
    startDate: "",
  });

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <Container maxWidth="sm">
      <Stack spacing={3} sx={{ padding: 2 }}>
        <Typography variant="h5" gutterBottom>
          Create New Course
        </Typography>
        <TextField
          name="title"
          label="Course Title"
          value={formData.title}
          onChange={handleChange}
          helperText="Enter a title for your course."
        />

        <FormControl>
          <InputLabel>Course Thumbnail</InputLabel>
          <Box sx={{ mt: 3 }}>
            <FileUploadButton />
          </Box>
          <FormHelperText>Upload a thumbnail for your course.</FormHelperText>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel id="desc-label">Course Category</InputLabel>
          <Select
            labelId="desc-label"
            name="category"
            value={formData.category}
            label="Course Category"
            onChange={handleChange}
          >
            <MenuItem value="BEGINNER">Beginner</MenuItem>
            <MenuItem value="INTERMEDIATE">Intermediate</MenuItem>
          </Select>
        </FormControl>

        <TextField
          name="description"
          label="Course Description"
          value={formData.description}
          onChange={handleChange}
          helperText="Enter a description for your course."
          multiline
        />

        <FormControlLabel
          control={
            <Checkbox
              name="isPromotion"
              checked={formData.isPromotion}
              onChange={handleChange}
            />
          }
          label="Is this a promotional course?"
        />

        <TextField
          name="startDate"
          label="Start Date"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={formData.startDate}
          onChange={handleChange}
        />
      </Stack>
    </Container>
  );
}
