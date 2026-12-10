"use client";
import Image from "next/image";
import { useState } from "react";
import { CameraIcon, SquarePenIcon } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/shared/ui/button";
import { useObjectUrl } from "../../lib/use-object-url";
import { DataImage } from "../../model/image-schema";
import { SingleImageEditorDialog } from "./single-image-editor-dialog";

type SingleImageUploader = {
  className?: string;
  name: string;
  image: DataImage | undefined;
  onChange: (image: DataImage) => void;
  isInvalid?: boolean;
};

export const SingleImageUploader = ({
  className,
  name,
  image,
  onChange,
  isInvalid = false,
}: SingleImageUploader) => {
  const imageUrl = useObjectUrl(
    image && image.type === "new" ? image.file : null,
  );
  const [draftImage, setDraftImage] = useState<DataImage | null>(null);

  return (
    <>
      <div className={cn("relative size-55!", className)}>
        <label
          aria-invalid={isInvalid}
          className={cn(
            "group border-border has-focus-visible:border-ring has-focus-visible:ring-ring/50 hover:text-ring hover:border-ring bg-input relative inline-block size-full cursor-pointer overflow-hidden rounded-[20px] border transition-colors has-focus-visible:ring-[3px]",
            "aria-invalid:border-destructive aria-invalid:ring-destructive/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 aria-invalid:hover:text-destructive aria-invalid:ring-3",
          )}
        >
          <input
            className="sr-only"
            name={name}
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0] ?? null;

              if (!file) return;
              if (!file.type.startsWith("image/")) return;

              setDraftImage({ type: "new", file, alt: image?.alt || "" });
              e.target.value = "";
            }}
          />
          {image ? (
            image.type === "existing" ? (
              <Image
                src={image.src}
                alt={image.alt || ""}
                className="absolute inset-0 size-full object-contain"
                fill
              />
            ) : imageUrl ? (
              <img
                src={imageUrl}
                alt={image.alt || "Изображение категории"}
                className="absolute inset-0 size-full object-contain"
              />
            ) : (
              <p className="no-scrollbar pointer-events-none absolute top-1/2 left-1/2 max-h-full w-full -translate-1/2 overflow-auto text-center text-sm">
                <CameraIcon className="mx-auto mb-1 size-8" strokeWidth="1px" />
                <span className="inline-block">
                  Загрузить фото
                  <br />
                  категории
                </span>
              </p>
            )
          ) : (
            <p className="no-scrollbar pointer-events-none absolute top-1/2 left-1/2 max-h-full w-full -translate-1/2 overflow-auto text-center text-sm">
              <CameraIcon className="mx-auto mb-1 size-8" strokeWidth="1px" />
              <span className="inline-block">
                Загрузить фото
                <br />
                категории
              </span>
            </p>
          )}
        </label>

        {image && (image.type === "existing" ? image.src : image.file) && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="absolute top-3 right-3 z-2"
            onClick={() => setDraftImage(image)}
          >
            <SquarePenIcon />
          </Button>
        )}
      </div>
      <SingleImageEditorDialog
        draftImage={draftImage}
        onClose={() => setDraftImage(null)}
        onConfirm={(image) => {
          onChange(image);
          setDraftImage(null);
        }}
      />
    </>
  );
};
