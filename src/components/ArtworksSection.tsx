import Image from "next/image";
import { artworks } from "@/lib/content";
import { SectionTitle } from "./SectionTitle";

export function ArtworksSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10">
      <SectionTitle
        eyebrow="Obras destacadas"
        title="Pinturas que expandieron el lenguaje de la emocion"
        description="Una seleccion esencial para entender su evolucion artistica, su manejo del color y su sensibilidad ante la noche."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {artworks.map((artwork) => (
          <article
            key={artwork.title}
            className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm transition hover:-translate-y-1 hover:border-[#f8c44f]/40"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={artwork.image}
                alt={`${artwork.title}, ${artwork.year}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="space-y-3 p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[#f8c44f]">{artwork.year}</p>
              <h3 className="font-serif text-2xl text-[#f5f0e6]">{artwork.title}</h3>
              <p className="text-[#d3daee]">{artwork.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
