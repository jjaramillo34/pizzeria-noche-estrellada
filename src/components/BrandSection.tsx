import Link from "next/link";
import { SectionTitle } from "./SectionTitle";

export function BrandSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10">
      <div className="rounded-3xl border border-[#f8c44f]/25 bg-gradient-to-br from-[#10275f]/70 to-[#071126]/80 p-8 shadow-2xl shadow-[#000814]/40 md:p-12">
        <SectionTitle
          eyebrow="Inspiracion para la marca"
          title="De la obra maestra a una identidad para La Noche Estrellada"
          description="El universo visual de Van Gogh inspira una marca de pizzeria tematica calida, creativa y memorable."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <h3 className="font-serif text-xl text-[#f8c44f]">Cielo nocturno</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#e3e7f6]">
              Los azules profundos construyen un entorno elegante y envolvente para experiencias
              gastronomicas con personalidad.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <h3 className="font-serif text-xl text-[#f8c44f]">Calidez dorada</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#e3e7f6]">
              Amarillos y tonos crema evocan horno, encuentro y cercania: un puente entre arte y
              hospitalidad.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <h3 className="font-serif text-xl text-[#f8c44f]">Narrativa distintiva</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#e3e7f6]">
              La marca puede evolucionar hacia una landing comercial premium sin perder su raiz
              cultural ni su tono poetico.
            </p>
          </div>
        </div>
        <div className="mt-8">
          <Link
            href="/pizzeria"
            className="inline-flex items-center rounded-full border border-[#f8c44f]/60 bg-[#f8c44f] px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#0b1636] transition hover:bg-[#ffd46f]"
          >
            Ver pagina de la pizzeria
          </Link>
        </div>
      </div>
    </section>
  );
}
