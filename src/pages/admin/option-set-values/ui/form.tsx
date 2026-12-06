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

import {
  OptionsFormData,
  OptionsFormInput,
} from "@/entities/options/model/schemas";
import { createOption } from "@/entities/options/api/create";
import { updateOption } from "@/entities/options/api/update";
import { useOptionsSchema } from "@/entities/options/lib/useOptionsSchema";

import { FormMode } from "@/shared/types/form-mode";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldSet,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/shared/ui/field";
import { toast } from "@/shared/ui/toast";
import { ColorPicker } from "@/shared/ui/color-picker/color-picker";

const fields = [
  { name: "name_en", locale: "en" },
  { name: "name_uk", locale: "uk" },
  { name: "name_ru", locale: "ru" },
] as const;

type OptionsFormProps = {
  optionSetId: number;
  className?: string;
  onSuccess?: () => void;
  mode?: FormMode<{
    id: number;
    defaultValues: DefaultValues<OptionsFormInput>;
  }>;
};

export const OptionsForm = ({
  optionSetId,
  mode = { type: "add" },
  onSuccess,
  className,
}: OptionsFormProps) => {
  const router = useRouter();
  const isEdit = mode.type === "edit";

  const t = useTranslations("Options");
  const OptionsSchema = useOptionsSchema(optionSetId);
  // const OptionsSchema = useOptionsSchema();

  const { control, handleSubmit, reset, setError, setValue, getValues } =
    useForm<OptionsFormInput, unknown, OptionsFormData>({
      resolver: zodResolver(OptionsSchema),
      defaultValues: (isEdit && mode.defaultValues) || {
        name_en: "",
        name_uk: "",
        name_ru: "",
        value: "",
      },
    });

  const onSubmitHandle: SubmitHandler<OptionsFormInput> = async (data) => {
    const showErrorToast = () =>
      toast.add({
        type: "error",
        description: t(isEdit ? "toast.error.edit" : "toast.error.add"),
      });

    try {
      const result = isEdit
        ? await updateOption(mode.id, data)
        : await createOption(optionSetId, data);

      if (result.errors) {
        const formFields = new Set(Object.keys(getValues()));
        let hasUnmappedError = false;

        result.errors.forEach(({ key, code }) => {
          if (formFields.has(key)) {
            setError(key as keyof OptionsFormInput, {
              type: "server",
              message: code,
            });
          } else {
            hasUnmappedError = true;
          }
        });

        if (hasUnmappedError || result.error) showErrorToast();

        return;
      }

      if (result.error) {
        showErrorToast();
        return;
      }

      toast.add({
        type: "success",
        description: t(isEdit ? "toast.success.edit" : "toast.success.add"),
      });

      reset();
      onSuccess?.();
      router.refresh();
    } catch {
      showErrorToast();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmitHandle)} className={className}>
      <FieldSet className="mb-5">
        <div>
          <div className="mb-2">
            <p className="text-sm font-medium"> {t("form.name.title")}</p>
            <FieldDescription>{t("form.name.description")}</FieldDescription>
          </div>

          <FieldGroup>
            {fields.map(({ name, locale }) => (
              <Controller
                key={name}
                name={name}
                control={control}
                render={({ field, fieldState }) => (
                  <Field className="grid grid-cols-[32px_1fr]">
                    <FieldLabel className="text-[12px] uppercase">
                      {t(`form.name.labels.${locale}`)}
                    </FieldLabel>

                    <Input
                      type="text"
                      {...field}
                      aria-invalid={fieldState.invalid}
                    />

                    {fieldState.invalid && (
                      <FieldError
                        errors={[fieldState.error]}
                        className="col-start-2"
                      />
                    )}
                  </Field>
                )}
              />
            ))}
          </FieldGroup>
        </div>

        <FieldSeparator />

        <Controller
          name={"value"}
          control={control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel>{t("form.value.label")}</FieldLabel>
              <Input
                type="text"
                {...field}
                aria-invalid={fieldState.invalid}
                onChange={field.onChange}
              />
              <FieldDescription>{t("form.value.description")}</FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {optionSetId === 1 && (
          <>
            <FieldSeparator />
            <Controller
              name={"hex"}
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>{t("form.hex.label")}</FieldLabel>
                  <ColorPicker
                    value={field.value ?? undefined}
                    onChange={field.onChange}
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldDescription>
                    {t("form.hex.description")}
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </>
        )}
      </FieldSet>

      <div className="flex flex-wrap justify-end">
        <Button className="min-w-60" size="lg" type="submit">
          {t(isEdit ? "form.confirm.edit" : "form.confirm.add")}
        </Button>
      </div>
    </form>
  );
};
