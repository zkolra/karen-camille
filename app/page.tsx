import ShowreelVideo from "./components/ShowreelVideo";
import EventsSection from "./components/EventsSection";
import GallerySection from "./components/GallerySection";

const privateClassBenefits = [
  "Técnica",
  "Musicalidad",
  "Styling",
  "Conexión",
  "Expresión corporal",
  "Preparación para competiciones",
  "Preparación para shows",
  "Desarrollo artístico",
];

const choreographyFormats = [
  "Solista",
  "Dúo",
  "Pareja",
  "Grupo",
  "Competición",
  "Exhibiciones",
  "Eventos especiales",
];

const coachingBenefits = [
  "Creación artística",
  "Entrenamiento eficiente",
  "Interpretación",
  "Presencia escénica",
  "Proyección artística",
  "Comunicación con el público",
];

const experienceIncludes = [
  "Clases privadas personalizadas",
  "Alojamiento",
  "Tour privado por Barcelona",
  "Plan adaptado a medida",
  "Acompañamiento personalizado",
];

const eventTypes = [
  "Congresos",
  "Festivales",
  "Eventos corporativos",
  "Celebraciones privadas",
  "Escuelas de baile",
  "Proyectos artísticos",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0F0F10] text-[#F4F1E6]">
      {/* Navegación */}
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#0F0F10]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a
            href="#inicio"
            className="text-lg font-semibold tracking-[0.12em] text-[#D4AF37]"
          >
            KAREN & CAMILLE
          </a>

          <nav className="hidden items-center gap-7 text-sm text-[#F4F1E6]/70 lg:flex">
            <a href="#showreel" className="transition hover:text-[#E67E22]">
              Showreel
            </a>
            <a href="#servicios" className="transition hover:text-[#E67E22]">
              Servicios
            </a>
            <a href="#experience" className="transition hover:text-[#E67E22]">
              Experience
            </a>
            <a href="#eventos" className="transition hover:text-[#E67E22]">
              Eventos
            </a>
          </nav>

          <a
  href="https://wa.me/34640901447"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full bg-[#E67E22] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#A44212]"
>
  Contactar
</a>
        </div>
      </header>

      {/* Portada */}
      <section
        id="inicio"
        className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32 lg:px-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(230,126,34,0.24),transparent_32%),radial-gradient(circle_at_20%_80%,rgba(164,66,18,0.18),transparent_28%)]" />

        <div className="absolute right-[-12rem] top-28 h-[32rem] w-[32rem] rounded-full border border-[#D4AF37]/20" />
        <div className="absolute right-[-5rem] top-48 h-[20rem] w-[20rem] rounded-full border border-[#E67E22]/20" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
              Dúo femenino de Salsa On2
            </p>

            <h1 className="max-w-4xl text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
  <span className="font-accent block text-[#D4AF37] text-7xl sm:text-8xl lg:text-9xl">
    Karen & Camille
  </span>
</h1>

            <p className="mt-8 max-w-xl text-xl leading-relaxed text-[#F4F1E6]/75">
              Bailarinas, profesoras, coreógrafas y mentoras.
            </p>

            <p className="mt-5 max-w-xl text-2xl font-medium leading-relaxed">
              “Llevamos tu baile al siguiente nivel”
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
  href="https://wa.me/34640901447"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full bg-[#E67E22] px-8 py-4 text-center font-semibold text-white transition hover:bg-[#A44212]"
>
  Reservar una clase
</a>

              <a
  href="https://wa.me/34640901447"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full border border-[#D4AF37]/60 px-8 py-4 text-center font-semibold text-[#F4F1E6] transition hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
>
  Contactar por WhatsApp
</a>
            </div>
          </div>

          <div className="relative">
  <div className="aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/50">
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      className="h-full w-full object-cover"
    >
      <source src="/videos/hero.mp4" type="video/mp4" />
    </video>

</div>

            <div className="absolute -bottom-5 -left-5 rounded-2xl border border-[#D4AF37]/30 bg-[#1E1A14] px-6 py-4 shadow-xl">
              <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
                Barcelona
              </p>
              <p className="mt-1 font-medium">Salsa On2</p>
            </div>
          </div>
        </div>
      </section>

      {/* Showreel */}
      <section id="showreel" className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#E67E22]">
              Nuestra identidad artística
            </p>

            <h2 className="text-4xl font-semibold sm:text-5xl">Showreel</h2>

            <p className="mt-5 leading-relaxed text-[#F4F1E6]/65">
              Shows, competiciones, congresos, talleres, entrenamiento y
              trabajos artísticos.
            </p>
          </div>

          <ShowreelVideo />
        </div>
      </section>
      {/* Servicios */}
      <section id="servicios" className="bg-[#151413] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
              Formación personalizada
            </p>
            <h2 className="text-4xl font-semibold sm:text-5xl">
              Servicios para transformar tu baile
            </h2>
          </div>

          <div className="grid gap-7 lg:grid-cols-2">
            <article className="rounded-[2rem] border border-white/10 bg-[#0F0F10] p-8 sm:p-10">
              <p className="text-sm uppercase tracking-[0.25em] text-[#E67E22]">
                01
              </p>
              <h3 className="mt-5 text-3xl font-semibold">
                Clases Particulares Personalizadas
              </h3>
              <p className="mt-5 leading-relaxed text-[#F4F1E6]/65">
                Diseñamos un plan estratégico adaptado a tu nivel, necesidades
                y objetivos.
              </p>
              <p className="mt-4 leading-relaxed text-[#F4F1E6]/65">
                Te acompañamos durante todo tu proceso de aprendizaje para
                acelerar tu evolución técnica, artística y personal.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {privateClassBenefits.map((benefit) => (
                  <span
                    key={benefit}
                    className="rounded-full border border-[#D4AF37]/25 px-4 py-2 text-sm text-[#F4F1E6]/75"
                  >
                    {benefit}
                  </span>
                ))}
              </div>
            </article>

            <article className="rounded-[2rem] border border-[#E67E22]/30 bg-gradient-to-br from-[#A44212]/45 to-[#1E1A14] p-8 sm:p-10">
              <p className="text-sm uppercase tracking-[0.25em] text-[#D4AF37]">
                Barcelona
              </p>
              <h3 className="mt-5 text-3xl font-semibold">
                Masterclass Salsa On2
              </h3>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-black/20 p-5">
                  <p className="text-sm text-[#F4F1E6]/55">Lugar</p>
                  <p className="mt-2 font-semibold">Barcelona</p>
                </div>
                <div className="rounded-2xl bg-black/20 p-5">
                  <p className="text-sm text-[#F4F1E6]/55">Día</p>
                  <p className="mt-2 font-semibold">Lunes</p>
                </div>
                <div className="rounded-2xl bg-black/20 p-5">
                  <p className="text-sm text-[#F4F1E6]/55">Hora</p>
                  <p className="mt-2 font-semibold">21:15 h</p>
                </div>
              </div>

              <p className="mt-8 leading-relaxed text-[#F4F1E6]/70">
                Entrenamiento regular enfocado en técnica, musicalidad,
                interpretación, conexión y desarrollo artístico dentro de la
                Salsa On2.
              </p>
            </article>

            <article className="rounded-[2rem] border border-white/10 bg-[#0F0F10] p-8 sm:p-10">
              <p className="text-sm uppercase tracking-[0.25em] text-[#E67E22]">
                03
              </p>
              <h3 className="mt-5 text-3xl font-semibold">
                Coreografías a Medida
              </h3>
              <p className="mt-5 leading-relaxed text-[#F4F1E6]/65">
                Creamos coreografías totalmente personalizadas adaptadas a tu
                nivel y objetivos.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {choreographyFormats.map((format) => (
                  <div
                    key={format}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#F4F1E6]/75"
                  >
                    {format}
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[2rem] border border-white/10 bg-[#0F0F10] p-8 sm:p-10">
              <p className="text-sm uppercase tracking-[0.25em] text-[#E67E22]">
                04
              </p>
              <h3 className="mt-5 text-3xl font-semibold">
                Coaching de Coreografía
              </h3>
              <p className="mt-5 leading-relaxed text-[#F4F1E6]/65">
                Impulsamos tu coreografía para llevarla a un nivel superior.
              </p>

              <ul className="mt-8 space-y-4">
                {coachingBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-4 border-b border-white/10 pb-4 text-[#F4F1E6]/75"
                  >
                    <span className="text-[#D4AF37]">✦</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Barcelona Dance Experience */}
<section id="experience" className="px-6 py-24 lg:px-10">
  <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">

    {/* Левая колонка */}
    <div className="rounded-[2rem] bg-gradient-to-br from-[#E67E22] via-[#A44212] to-[#1E1A14] p-3 shadow-2xl shadow-black/40">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/15">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        >
          <source src="/videos/experience.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/25" />

        <div className="absolute left-6 top-6 rounded-full border border-white/20 bg-black/45 px-4 py-2 backdrop-blur-md">
          <p className="text-sm uppercase tracking-[0.24em] text-[#D4AF37]">
            Premium Experience
          </p>
        </div>
      </div>
    </div>

    {/* Правая колонка */}
    <div>
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
        Barcelona Dance Experience
      </p>

      <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
        Entrena, baila y descubre Barcelona con nosotras.
      </h2>

      <p className="mt-7 leading-relaxed text-[#F4F1E6]/65">
        Experiencia exclusiva dirigida a bailarines internacionales que
        desean combinar formación personalizada de alto nivel con una
        experiencia única en Barcelona.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {experienceIncludes.map((item) => (
          <div
            key={item}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-[#F4F1E6]/75"
          >
            <span className="mr-3 text-[#E67E22]">✦</span>
            {item}
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#D4AF37]/25 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-[#D4AF37]">
            Pack 2 días
          </p>

          <p className="mt-3 text-lg font-semibold">
            Mínimo 4 h de clase
          </p>
        </div>

        <div className="rounded-2xl border border-[#E67E22]/30 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-[#E67E22]">
            Pack 4 días
          </p>

          <p className="mt-3 text-lg font-semibold">
            Hasta 6 h de clase
          </p>
        </div>
      </div>

      <p className="mt-6 text-sm leading-relaxed text-[#F4F1E6]/50">
        El precio se diseña a medida según el número de personas y las
        horas de clase.
      </p>
    </div>

  </div>
</section>

      <EventsSection />
      <GallerySection />

      {/* Contacto */}
<section
  id="contacto"
  className="relative overflow-hidden px-6 py-28 lg:px-10"
>
  <video
    autoPlay
    muted
    loop
    playsInline
    className="absolute inset-0 h-full w-full object-cover"
  >
    <source src="/videos/footer-background.mp4" type="video/mp4" />
  </video>

  <div className="absolute inset-0 bg-black/65" />

  <div className="absolute inset-0 bg-gradient-to-br from-[#A44212]/35 via-[#0F0F10]/55 to-[#0F0F10]/85" />

  <div className="relative mx-auto max-w-5xl rounded-[2.5rem] border border-[#D4AF37]/30 bg-black/35 px-7 py-16 text-center shadow-2xl shadow-black/40 backdrop-blur-sm sm:px-12">
    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
      Empieza tu próxima etapa
    </p>

    <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-6xl">
      Llevamos tu baile al siguiente nivel.
    </h2>

    <p className="mx-auto mt-6 max-w-xl leading-relaxed text-[#F4F1E6]/75">
      Escríbenos para clases particulares, formación, coreografías, eventos o
      Barcelona Dance Experience.
    </p>

    <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
  <a
    href="https://wa.me/34640901447"
    target="_blank"
    rel="noopener noreferrer"
    className="rounded-full bg-[#E67E22] px-8 py-4 font-semibold text-white transition hover:bg-[#A44212]"
  >
    Contactar por WhatsApp
  </a>

  <a
    href="https://www.instagram.com/karenycamille.duo/"
    target="_blank"
    rel="noopener noreferrer"
    className="rounded-full border border-[#D4AF37]/60 bg-black/20 px-8 py-4 font-semibold text-white transition hover:bg-[#D4AF37]/15"
  >
    Instagram
  </a>
</div>
  </div>
</section>
      <footer className="border-t border-white/10 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-[#F4F1E6]/45 sm:flex-row sm:items-center sm:justify-between">
          <p>Karen & Camille · Salsa On2 · Barcelona</p>
          <p>© 2026 Karen & Camille</p>
        </div>
      </footer>
    </main>
  );
}