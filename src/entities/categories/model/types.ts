import { ApiResponse, ApiRpcResponse, Database } from "@/shared/api";
// export type CategoryFormField = Exclude<keyof Category, "id"> | "image";

// // ====== Request Payload ======
// export type CategoryCreatePayload = Omit<CategoriesTable["Insert"], "id"> & {
//   image: CategoryCreateImage;
// };
// // export type OptionsUpdatePayload = Partial<OptionsCreatePayload>;

// // ====== Response Data ======
// export type CategoriesGetResponse = ApiResponse<CategoryFull[]>;

// export type CategoryCreateResponse = ApiRpcResponse<
//   CategoryFull,
//   CategoryFormField
// >;
// export type OptionsUpdateResponse = ApiRpcResponse<Option, OptionsFormField>;

type CategoriesTable = Database["public"]["Tables"]["categories"];
type ImagesTable = Database["public"]["Tables"]["images"];

type Image = ImagesTable["Row"];

export type Category = CategoriesTable["Row"];
export type CategoryInsert = CategoriesTable["Insert"];
export type CategoryUpdate = CategoriesTable["Update"];

export type CategoryCreatePayload = Omit<CategoryInsert, "id">;

export type CategoryImage = Pick<Image, "id" | "alt"> & {
  src: Image["storage_path"];
};

export type CategoryWithImages = Category & {
  images: CategoryImage[];
};

export type CategoryUploadImage = {
  file: File;
  alt: string | null;
};

export type CategoryField = Exclude<keyof Category, "id">;

export type CategoryCreateResponse = ApiRpcResponse<Category, CategoryField>;
export type CategoriesGetResponse = ApiResponse<CategoryWithImages[]>;

export type CategoryCreateField = CategoryField | "image";

export type CategoryCreateResult = ApiRpcResponse<
  CategoryWithImages,
  CategoryCreateField
>;

export type CategoryUpdatePayload = Partial<CategoryCreatePayload>;

export type CategoryUpdateResponse = ApiRpcResponse<
  Category,
  CategoryField
>;

export type CategoryUpdateResult = ApiRpcResponse<
  CategoryWithImages,
  CategoryField | "image"
>;

