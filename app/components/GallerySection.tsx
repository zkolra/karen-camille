"use client";

import { useEffect, useState } from "react";

const galleryImages = [
  "/images/gallery/01.jpg",
  "/images/gallery/02.jpg",
  "/images/gallery/03.jpg",
  "/images/gallery/04.jpg",
  "/images/gallery/05.jpg",
  "/images/gallery/06.jpg",
  "/images/gallery/07.jpg",
  "/images/gallery/08.jpg",
  "/images/gallery/09.jpg",
  "/images/gallery/10.jpg",
];

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  function showPreviousImage() {
    setSelectedIndex((currentIndex) => {
      if (currentIndex === null) return null;

      return currentIndex === 0
        ? galleryImages.length - 1
        : currentIndex - 1;
    });
  }

  function showNextImage() {
    setSelectedIndex((currentIndex) => {
      if (currentIndex === null) return null;

      return currentIndex === galleryImages.length - 1
        ? 0
        : currentIndex + 1;
    });
  }

  useEffect(() => {
    function handleKeyboard(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }

      if (event.key === "ArrowLeft") {
        showPreviousImage();
      }

      if (event.key === "ArrowRight") {
        showNextImage();
      }
    }

    window.addEventListener("keydown", handleKeyboard);

    return () => {
      window.removeEventListener("keydown", handleKeyboard);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      selectedIndex !== null ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  return (
    <>
      <section
        id="galeria"
        className="relative overflow-hidden bg-[#0F0F10] px-6 py-16 text-white lg:px-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(230,126,34,0.35),transparent_38%),radial-gradient(circle_at_right,rgba(164,66,18,0.32),transparent_38%)]" />

        <div className="absolute inset-0 bg-gradient-to-r from-[#A44212]/20 via-[#0F0F10]/90 to-[#A44212]/20" />

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#E67E22]">
              Momentos sobre el escenario
            </p>

            <h2 className="text-4xl font-semibold sm:text-5xl">
              Galería
            </h2>
          </div>

          <div className="grid h-[520px] grid-cols-1 gap-4 md:grid-cols-2">
            <button
              type="button"
              onClick={() => setSelectedIndex(0)}
              className="group relative min-h-[320px] overflow-hidden rounded-2xl border border-white/15 bg-black shadow-xl shadow-black/30 transition hover:border-[#D4AF37]/70"
            >
              <img
                src={galleryImages[0]}
                alt="Galería 1"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                style={{ objectPosition: "center 25%" }}
              />

              <div className="absolute inset-0 bg-black/5 transition duration-500 group-hover:bg-black/15" />
            </button>

            <div className="grid grid-cols-2 grid-rows-2 gap-4">
              <button
                type="button"
                onClick={() => setSelectedIndex(1)}
                className="group relative col-span-2 overflow-hidden rounded-2xl border border-white/15 bg-black shadow-xl shadow-black/30 transition hover:border-[#D4AF37]/70"
              >
                <img
                  src={galleryImages[1]}
                  alt="Galería 2"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  style={{ objectPosition: "center 25%" }}
                />

                <div className="absolute inset-0 bg-black/5 transition duration-500 group-hover:bg-black/15" />
              </button>

              <button
                type="button"
                onClick={() => setSelectedIndex(2)}
                className="group relative overflow-hidden rounded-2xl border border-white/15 bg-black shadow-xl shadow-black/30 transition hover:border-[#D4AF37]/70"
              >
                <img
                  src={galleryImages[2]}
                  alt="Galería 3"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  style={{ objectPosition: "center 25%" }}
                />

                <div className="absolute inset-0 bg-black/5 transition duration-500 group-hover:bg-black/15" />
              </button>

              <button
                type="button"
                onClick={() => setSelectedIndex(3)}
                className="group relative overflow-hidden rounded-2xl border border-white/15 bg-black shadow-xl shadow-black/30 transition hover:border-[#D4AF37]/70"
              >
                <img
                  src={galleryImages[3]}
                  alt="Galería 4"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  style={{ objectPosition: "center 25%" }}
                />

                <div className="absolute inset-0 bg-black/5 transition duration-500 group-hover:bg-black/15" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex h-full w-full max-w-6xl items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Cerrar"
              onClick={() => setSelectedIndex(null)}
              className="absolute right-0 top-0 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-2xl text-white transition hover:bg-[#E67E22]"
            >
              ×
            </button>

            <button
              type="button"
              aria-label="Imagen anterior"
              onClick={showPreviousImage}
              className="absolute left-0 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/70 text-3xl text-white transition hover:bg-[#E67E22]"
            >
              ‹
            </button>

            <img
              src={galleryImages[selectedIndex]}
              alt={`Imagen ${selectedIndex + 1} de la galería`}
              className="max-h-[88vh] max-w-[88vw] rounded-2xl object-contain shadow-2xl"
            />

            <button
              type="button"
              aria-label="Imagen siguiente"
              onClick={showNextImage}
              className="absolute right-0 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/70 text-3xl text-white transition hover:bg-[#E67E22]"
            >
              ›
            </button>

            <p className="absolute bottom-0 rounded-full bg-black/70 px-4 py-2 text-sm text-white">
              {selectedIndex + 1} / {galleryImages.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}