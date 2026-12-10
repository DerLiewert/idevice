"use client";
import { useRouter } from "next/navigation";
import {
  Controller,
  DefaultValues,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Field,
  FieldLegend,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldSet,
  FieldLabel,
  FieldSeparator,
} from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { toast } from "@/shared/ui/toast";

// import { generateSlug } from "@/shared/lib";
import {
  CategoryFormData,
  CategoryFormSchema,
  createCategory,
  updateCategory,
} from "@/entities/categories";
import { FormMode } from "@/shared/types";
import { useTranslations } from "next-intl";
import { LOCALIZED_NAME_FIELDS } from "@/shared/constants";
import { typedEntries } from "@/shared/lib";
import { SingleImageUploader } from "@/entities/image-upload";

type CategoryFormProps = { className?: string; onSuccess?: () => void } & {
  mode?: FormMode<{
    id: number;
    defaultValues: DefaultValues<CategoryFormData>;
  }>;
};

export const CategoryForm = ({
  className,
  mode = { type: "add" },
  onSuccess,
}: CategoryFormProps) => {
  const router = useRouter();
  const isEdit = mode.type === "edit";

  const formTranslate = useTranslations("Categories.form");
  const toastTranslate = useTranslations("Categories.toast");

  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
    setValue,
  } = useForm<CategoryFormData>({
    resolver: zodResolver(CategoryFormSchema),
    defaultValues: (isEdit && mode.defaultValues) || {
      name_en: "",
      name_uk: "",
      name_ru: "",
      slug: "",
      image: { type: "new" },
    },
  });

  const onSubmitHandle: SubmitHandler<CategoryFormData> = async (data) => {
    let successToastText = null;

    if (!isEdit) {
      if (data.image.type !== "new") return;

      const { image, ...payload } = data;
      const result = await createCategory(payload, image);

      //   if (!result.success) {
      //     if (result.field) {
      //       setError(result.field, {
      //         type: "server",
      //         message: result.message,
      //       });
      //     } else {
      //       setError("root", {
      //         type: "server",
      //         message: result.message,
      //       });
      //     }

      //     return;
      //   }

      successToastText = "Категория успешно добавлена";
    } else if (isEdit) {
      try {
        const { image, ...payload } = data;
        const { error, errors } = await updateCategory(mode.id, payload, image);
        console.log(error, errors);

        successToastText = "Категория успешно обновлена";
      } catch (error) {
        toast.add({
          type: "error",
          description: "Не удалось обновить категорию",
          priority: "high",
        });
      }
    }

    if (successToastText) {
      toast.add({
        type: "success",
        description: successToastText,
      });
    }

    reset();
    onSuccess?.();
    router.refresh();
    return;
  };

  return (
    <form onSubmit={handleSubmit(onSubmitHandle)} className={className}>
      <FieldSet className="mb-5">
        <Controller
          name={"image"}
          control={control}
          render={({ field, fieldState }) => (
            <Field>
              <SingleImageUploader
                name={field.name}
                image={field.value}
                onChange={field.onChange}
                isInvalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <FieldSeparator />

        <div>
          <div className="mb-2">
            <p className="text-sm font-medium">{formTranslate("name.title")}</p>
            <FieldDescription>
              {formTranslate("name.description")}
            </FieldDescription>
          </div>

          <FieldGroup>
            {typedEntries(LOCALIZED_NAME_FIELDS).map(([name, locale]) => (
              <Controller
                key={name}
                name={name}
                control={control}
                render={({ field, fieldState }) => (
                  <Field className="grid grid-cols-[32px_1fr]">
                    <FieldLabel className="text-[12px] uppercase">
                      {formTranslate(`name.labels.${locale}`)}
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
          name={"slug"}
          control={control}
          render={({ field, fieldState }) => (
            <Field className="mb-5">
              <FieldLabel>Ярлык</FieldLabel>
              <Input type="text" {...field} aria-invalid={fieldState.invalid} />
              <FieldDescription>
                «Ярлык» - это вариант названия, подходящий для URL. Содержит
                только латинские буквы в нижнем регистре, цифры и дефисы.
                Пробелы автоматически будут заменены на символ дефиса "-", а
                буквы преобразованы к нижнему регистру.
              </FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldSet>

      <Button className="min-w-60" size="lg" type="submit">
        {isEdit ? "Сохранить изменения" : "Добавить категорию"}
      </Button>
    </form>
  );
};
