import { Database } from "@/shared/api/types/database.types";

type ImagesTable = Database["public"]["Tables"]["images"];

type Image = ImagesTable["Row"];

export const toFormImage = (
  image: Image,
): CategoryFormData | DefaultValues<CategoryFormData> => ({
  name: c.name,
  slug: c.slug,
  image: c.image ? { type: "existing", ...c.image } : undefined,
});