"use client";

import { useEffect, useState } from "react";

const events = [
  {
    title: "Congresos",
    background: "/images/events/congresos-bg.jpg",
    image: "/images/events/congresos.jpg",
  },
  {
    title: "Festivales",
    background: "/images/events/festivales-bg.jpg",
    image: "/images/events/festivales.jpg",
  },
  {
    title: "Eventos corporativos",
    background: "/images/events/corporativos-bg.jpg",
    image: "/images/events/corporativos.jpg",
  },
  {
    title: "Celebraciones privadas",
    background: "/images/events/celebraciones-bg.jpg",
    image: "/images/events/celebraciones.jpg",
  },
  {
    title: "Escuelas de baile",
    background: "/images/events/escuelas-bg.jpg",
    image: "/images/events/escuelas.jpg",
  },
  {
    title: "Proyectos artísticos",
    background: "/images/events/proyectos-bg.jpg",
    image: "/images/events/proyectos.jpg",
  },
];

export default function EventsSection() {
  const [selectedEvent, setSelectedEvent] = useState<
    (typeof events)[number] | null
  >(null);

  useEffect(() => {
    function closeWithEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedEvent(null);
      }
    }

    window.addEventListener("keydown", closeWithEscape);

    return () => {
      window.removeEventListener("keydown", closeWithEscape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedEvent ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedEvent]);

  return (
    <>
      <section
        id="eventos"
        className="relative overflow-hidden bg-[#0F0F10] px-6 py-24 lg:px-10"
      >
        {/* Оранжевые свечения */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_30%,rgba(230,126,34,0.30),transparent_32%),radial-gradient(circle_at_82%_75%,rgba(164,66,18,0.24),transparent_30%)]" />

        {/* Декоративные круги */}
        <div className="absolute -left-36 top-10 h-[28rem] w-[28rem] rounded-full border border-[#E67E22]/20" />

        <div className="absolute -left-16 top-32 h-[17rem] w-[17rem] rounded-full border border-[#D4AF37]/15" />

        <div className="absolute -right-40 bottom-[-10rem] h-[32rem] w-[32rem] rounded-full border border-[#A44212]/20" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            {/* Текст слева */}
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#E67E22]">
                Shows, eventos y festivales
              </p>

              <h2 className="max-w-xl text-4xl font-semibold leading-tight sm:text-5xl">
                Eventos, Shows y Talleres
              </h2>

              <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#F4F1E6]/70">
                Ofrecemos espectáculos, workshops y experiencias personalizadas
                para eventos nacionales e internacionales.
              </p>

              <p className="mt-5 max-w-xl leading-relaxed text-[#F4F1E6]/60">
                Cada propuesta se adapta a las necesidades específicas del
                organizador.
              </p>

              <div className="mt-9 h-px w-28 bg-gradient-to-r from-[#E67E22] to-transparent" />

              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#F4F1E6]/45">
                Descubre nuestros proyectos, colaboraciones y próximas
                experiencias.
              </p>
            </div>

            {/* Карточки справа */}
            <div className="grid gap-4 sm:grid-cols-2">
              {events.map((event) => (
                <button
                  key={event.title}
                  type="button"
                  onClick={() => setSelectedEvent(event)}
                  className="group relative min-h-40 overflow-hidden rounded-2xl border border-white/15 text-left shadow-xl shadow-black/30 transition duration-300 hover:border-[#E67E22]/80 focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                >
                  <img
                    src={event.background}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-black/20 transition duration-500 group-hover:bg-black/10" />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/20" />

                  <p className="relative flex min-h-40 items-end p-5 text-lg font-bold text-white drop-shadow-lg">
                    {event.title}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Открытая большая картинка */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="relative max-h-[92vh] max-w-5xl overflow-hidden rounded-2xl border border-white/20 bg-[#0F0F10] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Cerrar"
              onClick={() => setSelectedEvent(null)}
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-2xl text-white backdrop-blur-md transition hover:bg-[#E67E22]"
            >
              ×
            </button>

            <img
              src={selectedEvent.image}
              alt={selectedEvent.title}
              className="max-h-[92vh] w-auto max-w-full object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}