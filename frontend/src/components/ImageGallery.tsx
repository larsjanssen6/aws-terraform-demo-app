import React, { useEffect, useState } from "react";
import { fetchImages, ImageItem } from "../api/images";
import ImageCard from "./ImageCard";

export default function ImageGallery() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchImages()
      .then(setImages)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p style={{ textAlign: "center", padding: "2rem" }}>Laden...</p>;
  }

  if (error) {
    return (
      <p style={{ textAlign: "center", padding: "2rem", color: "#e74c3c" }}>
        Fout: {error}
      </p>
    );
  }

  if (images.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <p>Geen afbeeldingen gevonden.</p>
        <p style={{ color: "#888", fontSize: "0.9rem" }}>
          Upload afbeeldingen naar je S3 bucket met:
          <br />
          <code>aws s3 cp mijn-foto.jpg s3://BUCKET_NAAM/</code>
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "1.5rem",
        padding: "1.5rem",
      }}
    >
      {images.map((image) => (
        <ImageCard key={image.key} image={image} />
      ))}
    </div>
  );
}
