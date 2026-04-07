import { timelineEvents } from "@/lib/content";
import { SectionTitle } from "./SectionTitle";
import { Timeline } from "./Timeline";

export function BiographySection() {
  return (
    <section id="biografia" className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-6">
          <SectionTitle
            eyebrow="Biografia"
            title="Una vida breve, intensa y transformadora"
            description="Desde su nacimiento en 1853 en Zundert hasta su muerte en 1890, Van Gogh convirtio cada etapa en una busqueda artistica radical."
          />
          <p className="leading-relaxed text-[#d6dcef]">
            A los 27 anos decidio convertirse en artista y encontro en Theo, su hermano, un apoyo
            esencial. Paris amplio su horizonte cromatico; Arles lo llevo hacia una pintura
            luminosa y apasionada; Saint-Remy marco un periodo de gran profundidad emocional.
            Aunque en vida recibio reconocimiento limitado, su legado redefine la historia del arte
            moderno.
          </p>
        </div>
        <Timeline events={timelineEvents} />
      </div>
    </section>
  );
}
