"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import g1 from '@/assets/g1.jpeg'
import g2 from '@/assets/g2.jpeg'
import g3 from '@/assets/g3.jpeg'
import g4 from '@/assets/g4.jpeg'
import g5 from '@/assets/g5.jpeg'
import g6 from '@/assets/g6.jpeg'
import g7 from '@/assets/g7.jpeg'
import g8 from '@/assets/g8.jpeg'
import g9 from '@/assets/g9.jpeg'
import g10 from '@/assets/g10.jpeg'





const galleryImages = [g1,g2,g3,g4,g5,g6,g7,g8,g9,g10];

export default function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(
    null
  );

  const openImage = (index: number) => {
    setSelectedIndex(index);
  };

  const closeImage = () => {
    setSelectedIndex(null);
  };

  const nextImage = () => {
    if (selectedIndex === null) return;

    setSelectedIndex(
      (selectedIndex + 1) % galleryImages.length
    );
  };

  const prevImage = () => {
    if (selectedIndex === null) return;

    setSelectedIndex(
      (selectedIndex - 1 + galleryImages.length) %
        galleryImages.length
    );
  };

  return (
    <main className="overflow-hidden bg-[#f8f9f7]">
      {/* HERO */}
      <section className="bg-[#0f5b45] py-12 text-white">
        <div className="container-custom text-center">
          {/* Badge */}
          <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-5 py-2">
            <span className="text-sm font-semibold uppercase tracking-wide">
              Gallery
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-7 font-heading text-5xl font-bold leading-tight lg:text-6xl">
            Hospital Gallery
          </h1>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-9 text-white/75">
            Explore our hospital environment, medical facilities,
            pathology lab, pharmacy, events, healthcare camps,
            and modern diagnostic equipment.
          </p>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {galleryImages.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.04,
                }}
                viewport={{ once: true }}
                onClick={() => openImage(index)}
                className="group cursor-pointer overflow-hidden rounded-[28px] border border-[#dbe7df] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* IMAGE */}
                <div className="relative h-[280px] overflow-hidden">
                  <Image
                    src={item}
                    alt="satya-clinic"
                    fill
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FULLSCREEN MODAL */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/95 p-5"
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={closeImage}
              className="absolute right-6 top-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-xl text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <FaTimes />
            </button>

            {/* PREVIOUS */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 z-50 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white backdrop-blur-md transition hover:bg-white/20 lg:left-8"
            >
              <FaChevronLeft />
            </button>

            {/* NEXT */}
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 z-50 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white backdrop-blur-md transition hover:bg-white/20 lg:right-8"
            >
              <FaChevronRight />
            </button>

            {/* IMAGE */}
            <motion.div
              key={selectedIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-6xl"
            >
              <div className="relative h-[75vh] overflow-hidden rounded-[30px]">
                <Image
                  src={galleryImages[selectedIndex]}
                  alt="gallery"
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}