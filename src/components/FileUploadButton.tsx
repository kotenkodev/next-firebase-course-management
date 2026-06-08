import React from "react";
import { Button } from "@mui/material";
import { CloudUploadIcon } from "lucide-react";

export default function FileUploadButton() {
  const handleFileChange = (event) => {
    const files = event.target.files;
    console.log(files);
  };

  return (
    <Button
      component="label"
      role={undefined}
      variant="contained"
      tabIndex={-1}
      startIcon={<CloudUploadIcon />}
    >
      Загрузить файл
      <input
        type="file"
        onChange={handleFileChange}
        style={{
          clip: "rect(0 0 0 0)",
          clipPath: "inset(50%)",
          height: 1,
          overflow: "hidden",
          position: "absolute",
          bottom: 0,
          left: 0,
          whiteSpace: "nowrap",
          width: 1,
        }}
      />
    </Button>
  );
}
