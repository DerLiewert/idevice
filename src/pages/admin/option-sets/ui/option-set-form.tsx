"use client";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Controller,
  DefaultValues,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { OptionSetFormData } from "@/entities/option-sets/model/schemas";
import { createOptionSet } from "@/entities/option-sets/api/create-option-set";
import { updateOptionSet } from "@/entities/option-sets/api/update-option-set";
import { useOptionSetSchema } from "@/entities/option-sets/lib/useOptionSetSchema";

import { FormMode } from "@/shared/types/form-mode";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import {
  Field,
  FieldLegend,
  FieldDescription,
  FieldError,
  FieldSet,
  FieldGroup,
  FieldLabel,
} from "@/shared/ui/field";
import { toast } from "@/shared/ui/toast";

const fields = [
  { name: "name_en", label: "en" },
  { name: "name_uk", label: "uk" },
  { name: "name_ru", label: "ru" },
] as const;

type OptionSetFormProps = {
  className?: string;
  onSuccess?: () => void;
  mode?: FormMode<{
    id: number;
    defaultValues: DefaultValues<OptionSetFormData>;
  }>;
};

export const OptionSetForm = ({
  mode = { type: "add" },
  onSuccess,
  className,
}: OptionSetFormProps) => {
  const router = useRouter();
  const isEdit = mode.type === "edit";

  const formTranslate = useTranslations("OptionSets.form");
  const toastTranslate = useTranslations("OptionSets.toast");
  const OptionSetSchema = useOptionSetSchema();

  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
    setValue,
  } = useForm<OptionSetFormData>({
    resolver: zodResolver(OptionSetSchema),
    defaultValues: (isEdit && mode.defaultValues) || {
      name_en: "",
      name_uk: "",
      name_ru: "",
    },
  });

  const onSubmitHandle: SubmitHandler<OptionSetFormData> = async (data) => {
    try {
      const result = isEdit
        ? await updateOptionSet(mode.id, data)
        : await createOptionSet(data);

      if (result.error) {
        toast.add({
          type: "error",
          description: toastTranslate(isEdit ? "error.edit" : "error.add"),
        });
        return;
      }

      if (result.fieldErrors) {
        result.fieldErrors.forEach((error) => {
          setError(error.field, {
            type: "server",
            message: error.code,
          });
        });

        return;
      }

      toast.add({
        type: "success",
        description: toastTranslate(isEdit ? "success.edit" : "success.add"),
      });

      reset();
      onSuccess?.();
      router.refresh();
    } catch {
      toast.add({
        type: "error",
        description: toastTranslate(isEdit ? "error.edit" : "error.add"),
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmitHandle)} className={className}>
      <FieldSet className="mb-5">
        <FieldLegend> {formTranslate("fields.name")}</FieldLegend>
        <FieldDescription>
          {formTranslate("fields.description")}
        </FieldDescription>
        <FieldGroup>
          {fields.map(({ name, label }) => (
            <Controller
              key={name}
              name={name}
              control={control}
              render={({ field, fieldState }) => (
                <Field className="grid grid-cols-[40px_1fr]">
                  <FieldLabel className="uppercase">
                    {formTranslate(`fields.${label}`)}
                  </FieldLabel>
                  <Input
                    type="text"
                    {...field}
                    aria-invalid={fieldState.invalid}
                    onChange={field.onChange}
                  />
                  {fieldState.invalid && (
                    <FieldError
                      errors={[fieldState.error]}
                      className="col-start-2 basis-full"
                    />
                  )}
                </Field>
              )}
            />
          ))}
        </FieldGroup>
      </FieldSet>

      {errors.root && <FieldError className="mb-5" errors={[errors.root]} />}

      <div className="flex flex-wrap justify-end">
        <Button className="min-w-60" size="lg" type="submit">
          {formTranslate(isEdit ? "confirm.add" : "confirm.edit")}
        </Button>
      </div>
    </form>
  );
};
