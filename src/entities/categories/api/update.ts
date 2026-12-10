"use server";

import { getSupabase } from "@/shared/api/lib/supabase/server";
import { IMAGE_CONFIG, IMAGE_EXTENSIONS } from "@/shared/config";

import type {
  CategoryCreateResponse,
  CategoryImage,
  CategoryInsert,
  CategoryCreateResult,
  CategoryCreatePayload,
  CategoryUpdatePayload,
  CategoryUpdateResponse,
  CategoryUpdateResult,
} from "../model/types";
import { ExistingImage, NewImage } from "../model/schemas";

export async function updateCategoryRecord(
  id: number,
  payload: CategoryUpdatePayload,
): Promise<CategoryUpdateResponse> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("update_category", {
    p_id: id,
    p_changes: payload,
  });

  if (error) {
    return {
      data: null,
      errors: null,
      error: { code: "DATABASE_ERROR" },
    };
  }

  return data as CategoryUpdateResponse;
}


async function rollbackCategoryImage(
  categoryId: number,
  previousImage: {
    id: number;
    alt: string | null;
    storage_path: string;
    sort_order: number | null;
  } | null,
  newStoragePath: string,
) {
  const supabase = await getSupabase();

  if (previousImage) {
    // Восстанавливаем прежние метаданные изображения.
    const { error } = await supabase
      .from("images")
      .update({
        alt: previousImage.alt,
        storage_path: previousImage.storage_path,
        sort_order: previousImage.sort_order,
      })
      .eq("id", previousImage.id)
      .eq("category_id", categoryId);

    if (error) {
      console.error("Failed to rollback category image record:", error);
    }
  } else {
    // Если записи раньше не было, удаляем созданную.
    const { error } = await supabase
      .from("images")
      .delete()
      .eq("category_id", categoryId)
      .eq("storage_path", newStoragePath);

    if (error) {
      console.error("Failed to rollback category image record:", error);
    }
  }

  // Удаляем загруженный новый файл.
  const { error } = await supabase.storage
    .from("images")
    .remove([newStoragePath]);

  if (error) {
    console.error("Failed to remove new category image:", error);
  }
}


export async function updateCategory(
  id: number,
  payload: CategoryUpdatePayload,
  image: ExistingImage | NewImage,
): Promise<CategoryUpdateResult> {
  const supabase = await getSupabase();

  // 1. Получаем текущую запись изображения категории.
  const { data: previousImage, error: previousImageError } = await supabase
    .from("images")
    .select("id, alt, storage_path, sort_order")
    .eq("category_id", id)
    .maybeSingle();

  if (previousImageError) {
    console.error("Failed to get category image:", previousImageError);

    return {
      data: null,
      errors: null,
      error: { code: "DATABASE_ERROR" },
    };
  }

  let categoryImage: CategoryImage;
  let newStoragePath: string | null = null;

  // 2. Обрабатываем существующее изображение.
  if (image.type === "existing") {
    if (!previousImage || previousImage.id !== image.id) {
      return {
        data: null,
        errors: [{ key: "image", code: "INVALID_VALUE" }],
        error: null,
      };
    }

    const { data: imageRecord, error: imageError } = await supabase
      .from("images")
      .update({ alt: image.alt })
      .eq("id", image.id)
      .eq("category_id", id)
      .select("id, alt, storage_path")
      .single();

    if (imageError) {
      console.error("Category image update failed:", imageError);

      return {
        data: null,
        errors: null,
        error: { code: "DATABASE_ERROR" },
      };
    }

    categoryImage = {
      id: imageRecord.id,
      alt: imageRecord.alt,
      src: imageRecord.storage_path,
    };
  } else {
    // 3. Проверяем новое изображение.
    const { file, alt } = image;

    const extension =
      IMAGE_EXTENSIONS[file.type as keyof typeof IMAGE_EXTENSIONS];

    if (!extension || file.size === 0 || file.size > IMAGE_CONFIG.maxSize) {
      return {
        data: null,
        errors: [{ key: "image", code: "INVALID_VALUE" }],
        error: null,
      };
    }

    // 4. Загружаем новый файл.
    newStoragePath = `categories/${id}/${crypto.randomUUID()}.${extension}`;

    const { error: uploadImageError } = await supabase.storage
      .from("images")
      .upload(newStoragePath, file, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadImageError) {
      console.error("Category image upload failed:", uploadImageError);

      return {
        data: null,
        errors: null,
        error: { code: "DATABASE_ERROR" },
      };
    }

    // 5. Обновляем существующую запись или создаём новую.
    const imageQuery = previousImage
      ? supabase
          .from("images")
          .update({
            storage_path: newStoragePath,
            alt,
          })
          .eq("id", previousImage.id)
          .eq("category_id", id)
      : supabase.from("images").insert({
          category_id: id,
          storage_path: newStoragePath,
          alt,
          sort_order: 0,
        });

    const { data: imageRecord, error: imageError } = await imageQuery
      .select("id, alt, storage_path")
      .single();

    if (imageError) {
      await rollbackCategoryImage(id, null, newStoragePath);

      console.error("Category image record update failed:", imageError);

      return {
        data: null,
        errors: null,
        error: { code: "DATABASE_ERROR" },
      };
    }

    categoryImage = {
      id: imageRecord.id,
      alt: imageRecord.alt,
      src: imageRecord.storage_path,
    };
  }

  // 6. Обновляем данные категории через RPC.
  const categoryResult = await updateCategoryRecord(id, payload);

  if (
    categoryResult.error ||
    categoryResult.errors ||
    !categoryResult.data
  ) {
    if (image.type === "existing") {
      // Возвращаем прежний alt.
      const { error } = await supabase
        .from("images")
        .update({ alt: previousImage!.alt })
        .eq("id", previousImage!.id)
        .eq("category_id", id);

      if (error) {
        console.error("Failed to rollback category image alt:", error);
      }
    } else {
      await rollbackCategoryImage(
        id,
        previousImage,
        newStoragePath!,
      );
    }

    return categoryResult as CategoryUpdateResult;
  }

  // 7. Удаляем старый файл только после успешного обновления.
  if (image.type === "new" && previousImage) {
    const { error } = await supabase.storage
      .from("images")
      .remove([previousImage.storage_path]);

    if (error) {
      console.error("Failed to remove old category image:", error);
    }
  }

  // 8. Возвращаем категорию вместе с изображением.
  return {
    data: {
      ...categoryResult.data,
      images: [categoryImage],
    },
    errors: null,
    error: null,
  };
}