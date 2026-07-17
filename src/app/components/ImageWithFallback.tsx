import { useState } from "react";

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallback?: string;
}

export function ImageWithFallback({ src, alt, fallback, ...props }: ImageWithFallbackProps) {
  const [error, setError] = useState(false);
  return (
    <img
      src={error ? (fallback || "https://images.unsplash.com/photo-1592237163215-c97b487faeb5?w=400&h=400&fit=crop&auto=format") : src}
      alt={alt}
      onError={() => setError(true)}
      {...props}
    />
  );
}
