"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  DialogContent,
  DialogHeader,
  DialogFooter,
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/shared/ui/dialog";
import { FieldGroup, Field, FieldDescription } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Button } from "@/shared/ui/button";
import { useObjectUrl } from "../../lib/use-object-url";
import { DataImage } from "../../model/image-schema";

type SingleImageEditorDialogProps = {
  onClose: () => void;
  onConfirm: (image: DataImage) => void;
  draftImage: DataImage | null;
};

export const SingleImageEditorDialog = ({
  onClose,
  onConfirm,
  draftImage,
}: SingleImageEditorDialogProps) => {
  const imageUrl = useObjectUrl(
    draftImage && draftImage.type === "new" ? draftImage.file : null,
  );
  const [alt, setAlt] = useState("");

  useEffect(() => {
    setAlt(draftImage?.alt ?? "");
  }, [draftImage]);

  return (
    <Dialog
      open={draftImage !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Изображение категории</DialogTitle>
          <DialogDescription>
            Изображение, представляющее данную категорию товаров.
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          {draftImage ? (
            <div className="flex gap-4">
              {draftImage.type === "existing" ? (
                <Image
                  src={draftImage.src}
                  alt={draftImage.alt || ""}
                  className="bg-input size-25 rounded-[10px] object-contain p-1"
                  width={100}
                  height={100}
                />
              ) : (
                <img
                  src={imageUrl}
                  alt={draftImage.alt || ""}
                  className="bg-input size-25 rounded-[10px] object-contain p-1"
                />
              )}

              <Field className="mt-1.5 self-center">
                <Label>Alt-текст</Label>
                <Input
                  name="alt"
                  value={alt}
                  onChange={(e) => setAlt(e.currentTarget.value)}
                />
                <FieldDescription>
                  Опишите назначение изображения. Оно будет отображаться
                  пользователю, если фото не подгрузилось. Например,
                  «Изображение категории товаров “iPhone”»
                </FieldDescription>
              </Field>
            </div>
          ) : (
            "Не удалось загрузить данные об изображении"
          )}
        </FieldGroup>
        <DialogFooter>
          <DialogClose
            render={
              <Button variant="outline" type="button">
                Отменить
              </Button>
            }
          />
          <Button
            type="button"
            onClick={() => {
              if (!draftImage) return;
              onConfirm({ ...draftImage, alt: alt.trim() });
            }}
            disabled={!draftImage}
          >
            Добавить
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
