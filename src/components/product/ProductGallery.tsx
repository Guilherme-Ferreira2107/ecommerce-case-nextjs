"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  productTitle: string;
}

export function ProductGallery({ images, productTitle }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-surface-muted relative aspect-square overflow-hidden rounded-md">
        {activeImage && (
          <Image
            src={activeImage}
            alt={`${productTitle} — imagem ${activeIndex + 1} de ${images.length}`}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover"
          />
        )}
      </div>
      {images.length > 1 && (
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          role="group"
          aria-label="Galeria de imagens"
        >
          {images.map((image, index) => (
            <button
              key={image + index}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-current={index === activeIndex}
              aria-label={`Ver imagem ${index + 1} de ${images.length} de ${productTitle}`}
              className={`relative size-16 shrink-0 cursor-pointer overflow-hidden rounded-sm border-2 ${
                index === activeIndex ? "border-brand" : "border-transparent"
              }`}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
