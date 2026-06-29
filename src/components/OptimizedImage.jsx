import { useState } from "react";

function OptimizedImage({ src, alt, width, height, lazy = true }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  function optimizeCloudinaryUrl(url, w, h) {
    if (!url) return null;
    if (!url.includes("cloudinary.com")) {
      return url;
    }

    const optimized = url.replace(
      "/upload/",
      `/upload/w_${w},h_${h},c_fill,f_auto,q_auto/`,
    );

    return optimized;
  }

  const optimizedSrc = optimizeCloudinaryUrl(src, width, height, "auto");

  return (
    <picture>
      <img
        src={optimizedSrc}
        alt={alt}
        width={width}
        height={height}
        loading={lazy ? "lazy" : "eager"}
        onLoad={() => setImageLoaded(true)}
        style={{
          opacity: imageLoaded ? 1 : 0.5,
          transition: "opacity 0.3s",
        }}
      />
    </picture>
  );
}

export default OptimizedImage;
