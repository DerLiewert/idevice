"use server";

import { getSupabase } from "@/shared/api/lib/supabase/server";
import { IMAGE_CONFIG, IMAGE_EXTENSIONS } from "@/shared/config";

import type {
  CategoryCreateResponse,
  CategoryImage,
  CategoryInsert,
  CategoryCreateResult,
  CategoryCreatePayload,
} from "../model/types";

async function createCategoryRecord(
  payload: CategoryInsert,
): Promise<CategoryCreateResponse> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("create_category", {
    p_data: payload,
  });

  if (error) {
    return {
      data: null,
      errors: null,
      error: {
        code: "DATABASE_ERROR",
      },
    };
  }

  return data as CategoryCreateResponse;
}

async function rollbackCategory(categoryId: number, storagePath?: string) {
  const supabase = await getSupabase();

  // Storage и БД независимы, поэтому удаляем файл отдельно.
  if (storagePath) {
    const { error } = await supabase.storage
      .from("images")
      .remove([storagePath]);

    if (error) {
      console.error("Failed to remove category image:", error);
    }
  }

  const { error } = await supabase
    .from("categories")
    .delete()
    .eq("id", categoryId);

  if (error) {
    console.error("Failed to rollback category:", error);
  }
}

export async function createCategory(
  payload: CategoryCreatePayload,
  image: {
    file: File;
    alt: string | null;
  },
): Promise<CategoryCreateResult> {
  const supabase = await getSupabase();

  const { file, alt } = image;

  // 1. Проверяем изображение на сервере.
  const extension =
    IMAGE_EXTENSIONS[file.type as keyof typeof IMAGE_EXTENSIONS];

  if (!extension || file.size === 0 || file.size > IMAGE_CONFIG.maxSize) {
    return {
      data: null,
      errors: [{ key: "image", code: "INVALID_VALUE" }],
      error: null,
    };
  }

  // 2. Создаём категорию через RPC.
  const categoryResult = await createCategoryRecord(payload);

  if (categoryResult.error || categoryResult.errors || !categoryResult.data) {
    return categoryResult as CategoryCreateResult;
  }

  const category = categoryResult.data;

  // 3. Формируем уникальный путь для изображения.
  const storagePath = `categories/${category.id}/${crypto.randomUUID()}.${extension}`;

  const { error: uploadImageError } = await supabase.storage
    .from("images")
    .upload(storagePath, file, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadImageError) {
    await rollbackCategory(category.id);

    console.error("Category image upload failed:", uploadImageError);

    return {
      data: null,
      errors: null,
      error: { code: "DATABASE_ERROR" },
    };
  }

  // 4. Сохраняем метаданные изображения.
  const { data: imageRecord, error: imageError } = await supabase
    .from("images")
    .insert({
      category_id: category.id,
      storage_path: storagePath,
      alt,
      sort_order: 0,
    })
    .select("id, alt, storage_path")
    .single();

  if (imageError) {
    await rollbackCategory(category.id, storagePath);

    console.error("Category image record creation failed:", imageError);

    return {
      data: null,
      errors: null,
      error: { code: "DATABASE_ERROR" },
    };
  }

  // 5. Возвращаем категорию вместе с изображением.
  const categoryImage: CategoryImage = {
    id: imageRecord.id,
    alt: imageRecord.alt,
    src: imageRecord.storage_path,
  };

  return {
    data: {
      ...category,
      images: [categoryImage],
    },
    errors: null,
    error: null,
  };
}
