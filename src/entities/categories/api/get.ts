import { getSupabase } from "@/shared/api/lib/supabase/server";
import { CategoriesGetResponse } from "../model/types";

export const getCategories = async (): Promise<CategoriesGetResponse> => {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from("categories")
    .select(
      `
    *,
    images:images (
      id,
      src: storage_path,
      alt
    )`,
    )
    .order("id", { ascending: true });

  if (error) {
    return { data, error: { code: "DATABASE_ERROR" } };
  }

  return {
    data: data.map((category) => ({
      ...category,
      images: category.images.map((image) => ({
        ...image,
        src: supabase.storage.from("images").getPublicUrl(image.src).data
          .publicUrl,
      })),
    })),
    error,
  };
};
