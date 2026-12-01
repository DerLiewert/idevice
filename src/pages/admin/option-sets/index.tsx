import type { Metadata } from "next";
import { Header } from "./ui/option-set-header";
import { OptionSetsViewer } from "./ui/option-sets-viewer";
import { getOptionSets } from "@/entities/option-sets/api/get-option-sets";

export const metadata: Metadata = {
  title: "iDevise | Админ | Справочники",
};

export const OptionSetsPage = async () => {
  const { data, error } = await getOptionSets();
  return (
    <div className="container">
      <Header className="mb-7.5" />
      <div>{data ? <OptionSetsViewer items={data} /> : error.code}</div>
    </div>
  );
};

export default OptionSetsPage;
