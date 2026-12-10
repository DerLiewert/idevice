import { IMAGE_CONFIG } from "./upload-image";

export function validateImage(file: File): boolean {
  return (
    file.size > 0 &&
    file.size <= IMAGE_CONFIG.maxSize &&
    IMAGE_CONFIG.allowedTypes.includes(
      file.type as (typeof IMAGE_CONFIG.allowedTypes)[number],
    )
  );
}