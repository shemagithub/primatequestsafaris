import { useEffect, useState, type ImgHTMLAttributes } from "react";
import { localUploadFallback, mediaUrl } from "@/lib/media";
import logoFallback from "@/assets/logo.png";

type SeoImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  alt: string;
  priority?: boolean;
  fallbackSrc?: string;
};

export default function SeoImage({
  alt,
  src,
  priority = false,
  loading,
  decoding,
  fetchPriority,
  fallbackSrc,
  onError,
  ...rest
}: SeoImageProps) {
  const resolved = mediaUrl(src);
  const [currentSrc, setCurrentSrc] = useState(resolved);

  useEffect(() => {
    setCurrentSrc(resolved);
  }, [resolved]);

  return (
    <img
      alt={alt}
      src={currentSrc || undefined}
      loading={loading ?? (priority ? "eager" : "lazy")}
      decoding={decoding ?? "async"}
      fetchPriority={fetchPriority ?? (priority ? "high" : "auto")}
      onError={(event) => {
        setCurrentSrc((prev) => {
          const local = localUploadFallback(String(src || prev || ""));
          if (local && local !== prev) return local;
          if (fallbackSrc && fallbackSrc !== prev) return fallbackSrc;
          if (prev !== logoFallback) return logoFallback;
          return prev;
        });
        onError?.(event);
      }}
      {...rest}
    />
  );
}
