"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { type GalleryImage } from "@/data/projects";

/**
 * Landscape shots run full width; portrait (phone) shots sit side by side
 * so a mobile game page isn't a wall of tall screenshots.
 */
export function Gallery({ images }: { images?: GalleryImage[] }) {
  if (!images || images.length === 0) {
    return <GalleryPlaceholder />;
  }

  const portrait = images.filter((img) => img.height > img.width);
  const landscape = images.filter((img) => img.height <= img.width);

  return (
    <div className="space-y-4">
      {portrait.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {portrait.map((image) => (
            <GalleryTile
              key={image.src}
              image={image}
              sizes="(min-width: 1024px) 170px, (min-width: 640px) 33vw, 50vw"
            />
          ))}
        </div>
      )}
      {landscape.map((image) => (
        <GalleryTile
          key={image.src}
          image={image}
          sizes="(min-width: 768px) 768px, 100vw"
        />
      ))}
    </div>
  );
}

function GalleryTile({ image, sizes }: { image: GalleryImage; sizes: string }) {
  return (
    <motion.a
      href={image.src}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ duration: 0.2 }}
      className="block rounded-xl border border-white/[0.06] bg-[#0f0f12] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/50"
    >
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        className="w-full h-auto"
        sizes={sizes}
      />
    </motion.a>
  );
}

function GalleryPlaceholder() {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.02 }}
          className="aspect-video rounded-xl border border-white/[0.06] bg-gradient-to-br from-[#18181B] to-[#0f0f12] flex items-center justify-center group cursor-default"
        >
          <div className="text-center">
            <ExternalLink className="w-6 h-6 text-white/20 mx-auto mb-2 group-hover:text-white/40 transition-colors" />
            <p className="text-xs text-white/30">Screenshot {i}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
