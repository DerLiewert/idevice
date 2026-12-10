import z from "zod";
import { IMAGE_CONFIG } from "@/shared/config";

export const imageFileSchema = z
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
  file: imageFileSchema,
  alt: z.string().nullable(),
});

export const CategoryFormSchema = z.object({
  name_en: z.string().trim().min(1, "Введите название категории"),
  name_uk: z.string().trim().min(1, "Введите название категории"),
  name_ru: z.string().trim().min(1, "Введите название категории"),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Ярлык категории обязателен")
    .regex(
      /^(?!-)(?!.*-$)/,
      "Ярлык не должен начинаться или заканчиваться дефисом",
    )
    .regex(
      /^[a-z0-9-]+$/,
      "Ярлык может содержать только латинские буквы, цифры и дефисы",
    )
    .regex(
      /^(?!.*--)/,
      "Ярлык не должен содержать два и больше дефисов подряд",
    ),
  image: z.union([ExistingImageSchema, NewImageSchema], {
    error: "Загрузите изображение категории",
  }),
});

export type ExistingImage = z.infer<typeof ExistingImageSchema>;
export type NewImage = z.infer<typeof NewImageSchema>;
// export type CategoryFormData = z.infer<typeof CategoryFormSchema>;

export type CategoryFormInput = z.input<typeof CategoryFormSchema>;
export type CategoryFormData = z.output<typeof CategoryFormSchema>;
