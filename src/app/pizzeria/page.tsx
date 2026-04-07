import type { Metadata } from "next";
import Link from "next/link";
import { PizzaMenuCard } from "@/components/PizzaMenuCard";
import { SiteFooter } from "@/components/SiteFooter";

const featuredPizzas = [
  {
    name: "Starry Night Truffle",
    palette: "Azul profundo + oro",
    notes: "Trufa negra, mozzarella fior di latte, hongos rostizados y aceite de ajo.",
    image: "/images/pizza1.png",
  },
  {
    name: "Sunflowers Gold",
    palette: "Dorado + crema",
    notes: "Base de tomate amarillo, burrata fresca, tomates confitados y albahaca.",
    image: "/images/pizza2.png",
  },
  {
    name: "Rhone Midnight",
    palette: "Azul cobalto + luz lunar",
    notes: "Pomodoro artesanal, anchoa suave, aceituna negra y ralladura de limon.",
    image: "/images/pizza3.png",
  },
  {
    name: "Almond Blossom Bianca",
    palette: "Marfil + azul suave",
    notes: "Ricotta, pera, gorgonzola y nuez tostada sobre masa de larga fermentacion.",
    image: "/images/pizza4.png",
  },
];

export const metadata: Metadata = {
  title: "La Noche Estrellada | Pizzeria tematica",
  description:
    "Concepto creativo de pizzeria inspirada en Van Gogh y en The Starry Night: menu de autor, atmosfera nocturna y storytelling artistico.",
};

export default function PizzeriaPage() {
  return (
    <div className="relative overflow-x-hidden">
      <main>
        <section className="relative isolate overflow-hidden starry-bg swirl-overlay">
          <div className="mx-auto flex min-h-[70vh] w-full max-w-6xl flex-col justify-center px-6 py-24 md:px-10">
            <p className="mb-5 text-sm uppercase tracking-[0.2em] text-[#f8c44f]">
              Concept page - La Noche Estrellada
            </p>
            <h1 className="max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
              Pizzeria tematica inspirada en la noche de Van Gogh
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#dbe3ff]">
              Un espacio donde el arte y la cocina se encuentran: luces calidas, tonos nocturnos y
              un menu curado como una coleccion de obras.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/"
                className="rounded-full border border-[#f8c44f]/60 bg-[#f8c44f] px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#0a1535] transition hover:bg-[#ffd46f]"
              >
                Volver a biografia
              </Link>
              <a
                href="#menu"
                className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#f2f5ff] transition hover:border-[#f8c44f]/60"
              >
                Ver menu conceptual
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10">
          <div className="grid gap-8 md:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="font-serif text-2xl text-[#f8c44f]">Atmósfera</h2>
              <p className="mt-3 text-[#d5ddf5]">
                Una experiencia inmersiva con textura nocturna, detalles dorados y ritmo visual
                inspirado en los remolinos de The Starry Night.
              </p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="font-serif text-2xl text-[#f8c44f]">Branding</h2>
              <p className="mt-3 text-[#d5ddf5]">
                Identidad premium y cercana, con naming artistico para cada pizza y un tono
                narrativo que convierte cada visita en recuerdo.
              </p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="font-serif text-2xl text-[#f8c44f]">Experiencia</h2>
              <p className="mt-3 text-[#d5ddf5]">
                Servicio calido, menu de autor y una propuesta ideal para evolucionar a una landing
                comercial con reservas y pedidos online.
              </p>
            </article>
          </div>
        </section>

        <section id="menu" className="mx-auto w-full max-w-6xl px-6 pb-24 md:px-10">
          <div className="mb-8 space-y-3">
            <p className="text-sm uppercase tracking-[0.2em] text-[#f8c44f]">Menu conceptual</p>
            <h2 className="font-serif text-3xl md:text-4xl">Pizzas inspiradas en obras de Van Gogh</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {featuredPizzas.map((pizza) => (
              <PizzaMenuCard
                key={pizza.name}
                name={pizza.name}
                palette={pizza.palette}
                notes={pizza.notes}
                image={pizza.image}
              />
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
