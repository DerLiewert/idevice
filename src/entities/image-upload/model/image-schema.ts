import z from "zod";
import { IMAGE_CONFIG } from "@/shared/config";

export const ImageFileSchema = z
  .instanceof(File)
  .refine((file) => file.size > 0, "Изображение не может быть пустым")
  .refine(
    (file) => file.size <= IMAGE_CONFIG.maxSize,
    "Максимальный размер изображения — 5 MB",
  )
  .refine(
    (file) =>
      IMAGE_CONFIG.allowedTypes.includes(
        file.type as (typeof IMAGE_CONFIG.allowedTypes)[number],
      ),
    "Допустимые форматы: JPEG, PNG, WebP",
  );

export const ExistingImageSchema = z.object({
  type: z.literal("existing"),
  id: z.number(),
  src: z.string().min(1, "Ссылка на изображение не может быть пустой"),
  alt: z.string().nullable(),
});

export const NewImageSchema = z.object({
  type: z.literal("new"),
  file: ImageFileSchema,
  alt: z.string().nullable(),
});

export const DataImageSchema = z.union([ExistingImageSchema, NewImageSchema], {
  error: "Загрузите изображение категории",
});


export type ExistingImage = z.infer<typeof ExistingImageSchema>;
export type NewImage = z.infer<typeof NewImageSchema>;
export type DataImage = z.infer<typeof DataImageSchema>;