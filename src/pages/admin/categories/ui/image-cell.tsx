import Image from "next/image";
import { ImageOffIcon } from "lucide-react";
import { CategoryWithImages } from "@/entities/categories";

export const CategoryImageCell = ({
  category,
}: {
  category: CategoryWithImages;
}) => {
  const image = category.images?.[0];
  return image ? (
    <Image
      src={image.src || "/"}
      alt={image.alt || "Изображение категории " + category.name_en}
      width="50"
      height="50"
      className="mx-auto h-auto max-h-12.5 w-auto max-w-12.5 object-contain"
    />
  ) : (
    <ImageOffIcon size="18" strokeWidth="1.5px" className="mx-auto" />
  );
};
