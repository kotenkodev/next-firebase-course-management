"use client";

import { storage } from "@/config/firebaseConfig";
import { Box, Button, Typography, LinearProgress } from "@mui/material";
import { getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";
import { CloudUploadIcon } from "lucide-react";
import { useState } from "react";

interface FileUploadButtonProps {
  courseId: string;
  onUploadComplete: (url: string) => void;
}

export default function FileUploadButton({
  courseId,
  onUploadComplete,
}: FileUploadButtonProps) {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [url, setUrl] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setUrl("");
    }
  };

  const handleUpload = () => {
    if (!file || !courseId) return;

    setIsUploading(true);
    const storageRef = ref(storage, `courses/${courseId}/${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const percentage = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100,
        );
        setProgress(percentage);
      },
      (error) => {
        console.error("Upload failed:", error);
        setIsUploading(false);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          setUrl(downloadURL);
          setProgress(0);
          setIsUploading(false);
          onUploadComplete(downloadURL);
        });
      },
    );
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        width: "100%",
      }}
    >
      <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
        <Button
          component="label"
          variant="outlined"
          startIcon={<CloudUploadIcon />}
          disabled={isUploading}
          sx={{ flexGrow: 1 }}
        >
          {file ? "Change File" : "Select Thumbnail"}
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={handleFileChange}
          />
        </Button>

        {file && !url && (
          <Button
            onClick={handleUpload}
            variant="contained"
            disabled={isUploading}
          >
            {isUploading ? "Uploading..." : "Upload"}
          </Button>
        )}
      </Box>

      {file && (
        <Image
          unoptimized
          loading="eager"
          src={file ? URL.createObjectURL(file) : url}
          alt="Uploaded thumbnail"
          width={300}
          height={200}
        />
      )}
      {file && (
        <Typography variant="caption" color="text.secondary" sx={{ mt: -1 }}>
          Selected: {file.name}
        </Typography>
      )}

      {isUploading && (
        <Box sx={{ width: "100%", mt: 1 }}>
          <LinearProgress variant="determinate" value={progress} />
          <Typography variant="caption" sx={{ mt: 0.5, display: "block" }}>
            {progress}% uploaded
          </Typography>
        </Box>
      )}

      {url && (
        <Alert severity="success" sx={{ mt: 1 }}>
          Thumbnail uploaded successfully!
        </Alert>
      )}
    </Box>
  );
}

import { Alert } from "@mui/material";
import Image from "next/image";
