import type { Metadata } from "next";
import { Header } from "./ui/page-header";
import { CategoriesViewer } from "./ui/data-viewer";
import { getCategories } from "@/entities/categories/api/get";

export const metadata: Metadata = {
  title: "iDevise | Админ | Категории",
};

export const CategoriesPage = async () => {
  const { data, error } = await getCategories();
  return (
    <>
      <div className="container">
        <Header className="mb-7.5" />
       
        <div>{data ? <CategoriesViewer items={data} /> : error.code}</div>
      </div>
    </>
  );
};
