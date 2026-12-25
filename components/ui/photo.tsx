import Image from "next/image";
import type { Photo as PhotoData } from "@/data/images";
import { cn } from "@/lib/utils";

/** Fills its box with a photo. Set the size of the box with `className`. */
export function Photo({
  photo,
  sizes,
  className,
  imageClassName,
  priority = false,
}: {
  photo: PhotoData;
  sizes: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-stone", className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority={priority}
        sizes={sizes}
        style={{ objectPosition: photo.position }}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}
