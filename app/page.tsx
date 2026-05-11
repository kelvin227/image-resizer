"use client";

import { useState, useRef } from "react";

export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [resizedImage, setResizedImage] = useState<string | null>(null);

  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result as string);
      setResizedImage(null);
    };

    reader.readAsDataURL(file);
  };

  const resizeImage = () => {
    if (!image || !imgRef.current) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const img = imgRef.current;

    let newWidth = Number(width);
    let newHeight = Number(height);

    // Maintain aspect ratio if one field is empty
    if (newWidth && !newHeight) {
      newHeight = (img.height / img.width) * newWidth;
    }

    if (newHeight && !newWidth) {
      newWidth = (img.width / img.height) * newHeight;
    }

    canvas.width = newWidth;
    canvas.height = newHeight;

    ctx.drawImage(img, 0, 0, newWidth, newHeight);

    const resizedDataUrl = canvas.toDataURL("image/png");

    setResizedImage(resizedDataUrl);
  };

  const downloadImage = () => {
    if (!resizedImage) return;

    const link = document.createElement("a");
    link.href = resizedImage;
    link.download = "resized-image.png";
    link.click();
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#111",
        color: "#fff",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "#1e1e1e",
          padding: "24px",
          borderRadius: "16px",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            marginBottom: "20px",
            fontWeight: "bold",
          }}
        >
          Image Resizer
        </h1>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          style={{ marginBottom: "20px" }}
        />

        {image && (
          <>
            <img
              ref={imgRef}
              src={image}
              alt="Preview"
              style={{
                width: "100%",
                borderRadius: "10px",
                marginBottom: "20px",
              }}
            />

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginBottom: "20px",
              }}
            >
              <input
                type="number"
                placeholder="Width"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: "8px",
                  border: "none",
                }}
              />

              <input
                type="number"
                placeholder="Height"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: "8px",
                  border: "none",
                }}
              />
            </div>

            <button
              onClick={resizeImage}
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
                fontWeight: "bold",
                marginBottom: "20px",
              }}
            >
              Resize Image
            </button>
          </>
        )}

        {resizedImage && (
          <>
            <h2 style={{ marginBottom: "10px" }}>
              Resized Image
            </h2>

            <img
              src={resizedImage}
              alt="Resized"
              style={{
                width: "100%",
                borderRadius: "10px",
                marginBottom: "20px",
              }}
            />

            <button
              onClick={downloadImage}
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Download Image
            </button>
          </>
        )}
      </div>
    </main>
  );
}