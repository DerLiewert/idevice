import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getOptionSet } from "@/entities/option-sets";
import { getOptionsBySet } from "@/entities/options";
import { OptionsHeader } from "./ui/page-header";
import { OptionsViewer } from "./ui/data-viewer";

export const metadata: Metadata = {
  title: "iDevise | Админ | Справочник {name}",
};

type PageProps = {
  params: Promise<{ id: string }>;
};

export const OptionSetValuesPage = async ({ params }: PageProps) => {
  const { id } = await params;
  const numericId = Number(id);

  if (!Number.isSafeInteger(numericId) || numericId <= 0) return notFound();

  const { data: dataSet, error: errorSet } = await getOptionSet(numericId);

  if (errorSet) return notFound();

  const { data, error } = await getOptionsBySet(numericId);

  return (
    <div className="container">
      <OptionsHeader
        className="mb-7.5"
        item={dataSet}
        optionSetId={numericId}
      />
      <div>
        {data ? (
          <OptionsViewer items={data} optionSetId={numericId} />
        ) : (
          error.code
        )}
      </div>
    </div>
  );
};

export default OptionSetValuesPage;
