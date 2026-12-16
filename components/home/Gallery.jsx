"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import SectionHeading from "../shared/SectionHeading";

/* Galleri */
export default function Gallery({ gallery }) {
  /* Holder styr på det valgte billede */
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <section className="py-12 bg-[url(/assets/bg/pattern_small.jpg)]">
      {/* Overskrift + pink gradient */}
      <SectionHeading title="Night Club Gallery" />

      <p className="text-center text-sm mb-6 lg:hidden">
        Tap an image to view it in full size.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3">
        {/* Galleribilleder */}
        {gallery.slice(0, 7).map((image, index) => (
          <motion.button
            type="button"
            key={image.id}
            className="cursor-pointer overflow-hidden"
            onClick={() => setSelectedIndex(index)}
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
          >
            <Image
              className="lg:h-full lg:object-cover transition-transform duration-300 hover:scale-110 hover:brightness-50"
              src={`${process.env.NEXT_PUBLIC_API_URL}${image.asset.url}`}
              alt={image.asset.alt}
              width={image.asset.width}
              height={image.asset.height}
            />
          </motion.button>
        ))}
      </div>
      {/* Lightbox */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 bg-(--color-black)/90 flex items-center justify-center z-50">
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setSelectedIndex(null)}
            className="absolute top-6 right-6"
          >
            {/* Lukkeikon */}
            <Image
              src="/assets/icon/close.svg"
              alt=""
              width={24}
              height={24}
            />
          </button>

          {/* Lightboxbillede */}
          <Image
            src={`${process.env.NEXT_PUBLIC_API_URL}${gallery[selectedIndex].asset.url}`}
            alt={gallery[selectedIndex].asset.alt}
            width={gallery[selectedIndex].asset.width}
            height={gallery[selectedIndex].asset.height}
          />

          {/* Højre pil */}
          <button
            type="button"
            aria-label="Next image"
            onClick={() =>
              setSelectedIndex(
                selectedIndex === gallery.length - 1
                  ? 0
                  : selectedIndex + 1,
              )
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 border border-(--color-white) lg:right-40"
          >
            <Image
              src="/assets/icon/chevron-right.svg"
              alt=""
              width={24}
              height={24}
            />
          </button>

          {/* Venstre pil */}
          <button
            type="button"
            aria-label="Previous image"
            onClick={() =>
              setSelectedIndex(
                selectedIndex === 0
                  ? gallery.length - 1
                  : selectedIndex - 1,
              )
            }
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 lg:left-40 border border-(--color-white)"
          >
            <Image
              src="/assets/icon/chevron-left.svg"
              alt=""
              width={24}
              height={24}
            />
          </button>
        </div>
      )}
    </section>
  );
}
