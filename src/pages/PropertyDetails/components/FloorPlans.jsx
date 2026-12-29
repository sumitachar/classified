import React, { useState } from "react";
import { BASE_URL } from "../../../utils/constants";

const FloorPlans = ({ ItemsValue }) => {
  // Filter files of type 'docs'
  const docsFiles = ItemsValue.filter((item) => item.file_type === "docs");

  const [activeFile, setActiveFile] = useState(docsFiles[0]?.id || null);
  const [previewError, setPreviewError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const currentFile = docsFiles.find((file) => file.id === activeFile);

  // Disable right-click to prevent easy downloads
  const preventDownload = (e) => {
    e.preventDefault();
  };

  const renderFilePreview = () => {
    if (!currentFile) return <p>Select a file to preview</p>;

    const fileExtension = currentFile.file_path.split(".").pop().toLowerCase();
    const fileUrl = `${BASE_URL}/${currentFile.file_path}`;

    // Common styles for blur overlay
    const blurOverlayStyle = {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backdropFilter: "blur(8px)",
      WebkitBackdropFilter: "blur(8px)",
      backgroundColor: "rgba(255, 255, 255, 0.2)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 2,
    };

    const watermarkStyle = {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      fontSize: "24px",
      fontWeight: "bold",
      color: "rgba(0, 0, 0, 0.5)",
      zIndex: 3,
      pointerEvents: "none",
      textAlign: "center",
    };

    // PDF Preview using Google Docs Viewer iframe
    if (fileExtension === "pdf") {
      return (
        <div style={{ position: "relative", width: "100%", height: "500px" }}>
          <iframe
            src={`https://docs.google.com/viewer?url=${encodeURIComponent(
              fileUrl
            )}&embedded=true`}
            width="100%"
            height="100%"
            style={{ border: "none", position: "relative", zIndex: 1 }}
            title={currentFile.file_name}
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setPreviewError(true);
              setIsLoading(false);
            }}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin"
            onContextMenu={preventDownload}
          />
          <div style={blurOverlayStyle}>
            <div style={watermarkStyle}>Preview Only - Contact for Details</div>
          </div>
        </div>
      );
    }
    // DOC/DOCX Preview using Microsoft Office Viewer iframe
    else if (["doc", "docx"].includes(fileExtension)) {
      const fixedFileUrl = `${BASE_URL.replace(
        /\/+$/,
        ""
      )}/${currentFile.file_path.replace(/^\/+/, "")}`;
      const embedUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
        fixedFileUrl
      )}`;

      return (
        <div style={{ position: "relative", width: "100%", height: "500px" }}>
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            style={{ border: "none", position: "relative", zIndex: 1 }}
            title={currentFile.file_name}
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setPreviewError(true);
              setIsLoading(false);
            }}
            loading="lazy"
            onContextMenu={preventDownload}
          />
          <div style={blurOverlayStyle}>
            <div style={watermarkStyle}>Preview Only - Contact for Details</div>
          </div>
        </div>
      );
    }
    // Image preview for common image types
    else if (["jpg", "jpeg", "png", "gif"].includes(fileExtension)) {
      return (
        <div
          style={{ position: "relative", width: "100%", height: "500px" }}
          onContextMenu={preventDownload}
        >
          <img
            src={fileUrl}
            alt={currentFile.file_name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: isLoading ? "none" : "block",
              userSelect: "none",
              position: "relative",
              zIndex: 1,
            }}
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setPreviewError(true);
              setIsLoading(false);
            }}
            draggable={false}
          />
          <div style={blurOverlayStyle}>
            <div style={watermarkStyle}>Preview Only - Contact for Details</div>
          </div>
          {isLoading && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#f8f9fa",
                zIndex: 4,
              }}
            >
              <p>Loading preview...</p>
            </div>
          )}
        </div>
      );
    }
    // Unsupported file types
    else {
      return (
        <div
          style={{
            height: "500px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "#777",
            fontSize: "16px",
          }}
        >
          <p>Preview not available for .{fileExtension} files.</p>
        </div>
      );
    }
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "20px",
      }}
    >
      <div className="heading">
        <div className="spec-header text-center">
          <h2 className="spec-title">
            FLOOR PLANS
            <span className="spec-title_after"></span>
          </h2>
        </div>
      </div>

      {/* File selector buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        {docsFiles.length === 0 && <p>No documents available</p>}
        {docsFiles.map((doc) => (
          <button
            key={doc.id}
            onClick={() => {
              setActiveFile(doc.id);
              setPreviewError(false);
              setIsLoading(true);
            }}
            style={{
              padding: "12px 24px",
              backgroundColor: activeFile === doc.id ? "var( --tablinks-bg-active-color)" : "var(--tablinks-bg-color)",
              color: activeFile === doc.id ? "var(--tablinks-bg-color)" : "var( --tablinks-bg-active-color)",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "600",
              transition: "all 0.3s ease",
              minWidth: "180px",
              textAlign: "center",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            {doc.file_name}
          </button>
        ))}
      </div>

      {/* File preview area */}
      <div
        style={{
          backgroundColor: "#f8f9fa",
          borderRadius: "8px",
          padding: "20px",
          minHeight: "550px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
        }}
      >
        {currentFile ? (
          <>
            {isLoading && !previewError && (
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  zIndex: 10,
                }}
              >
                <p>Loading preview...</p>
              </div>
            )}

            {previewError && (
              <div
                style={{
                  height: "500px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "red",
                  fontWeight: "bold",
                }}
              >
                <p>Preview not available</p>
                <p>There was an error loading the file.</p>
              </div>
            )}

            {!previewError && renderFilePreview()}
          </>
        ) : (
          <p
            style={{
              fontSize: "18px",
              color: "#666",
              textAlign: "center",
              marginTop: "40px",
            }}
          >
            Select a file to preview
          </p>
        )}
      </div>
    </div>
  );
};

export default FloorPlans;
