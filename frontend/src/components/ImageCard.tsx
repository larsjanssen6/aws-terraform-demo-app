import React from "react";
import { ImageItem } from "../api/images";

interface Props {
  image: ImageItem;
}

export default function ImageCard({ image }: Props) {
  // Toon alleen de bestandsnaam, niet het volledige pad
  const fileName = image.key.split("/").pop() ?? image.key;

  return (
    <div
      style={{
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
      }}
    >
      <img
        src={image.url}
        alt={fileName}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          display: "block",
        }}
      />
      <div style={{ padding: "0.75rem" }}>
        <p
          style={{
            margin: 0,
            fontWeight: 600,
            fontSize: "0.9rem",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {fileName}
        </p>
        <p style={{ margin: "0.25rem 0 0", color: "#888", fontSize: "0.8rem" }}>
          {(image.size / 1024).toFixed(1)} KB
        </p>
      </div>
    </div>
  );
}
