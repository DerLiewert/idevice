export const IMAGE_CONFIG = {
  maxSize: 5 * 1024 * 1024,

  allowedTypes: [
    "image/jpeg",
    "image/png",
    "image/webp",
  ],
} as const;

export const IMAGE_EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;