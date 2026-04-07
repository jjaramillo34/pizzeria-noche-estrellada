import Image from "next/image";

const pizzaConcepts = [
  {
    name: "Starry Night Truffle",
    inspiredBy: "The Starry Night",
    description: "Crema de trufa, mozzarella fior di latte, champinones y aceite de ajo asado.",
  },
  {
    name: "Sunflowers Gold",
    inspiredBy: "Sunflowers",
    description: "Salsa de tomate amarillo, burrata, tomates confitados y albahaca fresca.",
  },
  {
    name: "Rhone Midnight",
    inspiredBy: "Starry Night over the Rhone",
    description: "Salsa pomodoro, anchoas suaves, aceituna negra y ralladura de limon.",
  },
  {
    name: "Potato Eaters Rustica",
    inspiredBy: "The Potato Eaters",
    description: "Base de papa cremosa, cebolla caramelizada, panceta crocante y romero.",
  },
  {
    name: "Cafe de Nuit",
    inspiredBy: "The Night Cafe",
    description: "Mozzarella, salami picante, miel especiada y toque de chile ahumado.",
  },
  {
    name: "Almond Blossom Bianca",
    inspiredBy: "Almond Blossom",
    description: "Pizza blanca con ricotta, pera, gorgonzola y nuez tostada.",
  },
];

export function PizzeriaVisionSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10">
      <div className="grid gap-8 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm md:grid-cols-[1.05fr_1fr] md:p-8">
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-[0.22em] text-[#f8c44f]">
            Van Gogh x Sofy Jaramillo
          </p>
          <h2 className="font-serif text-3xl leading-tight text-[#f5f0e6] md:text-4xl">
            Una pizzeria imaginada como una galeria viva: La Noche Estrellada
          </h2>
          <p className="leading-relaxed text-[#d4d9ea]">
            Esta colaboracion conceptual une la fuerza emocional de Van Gogh con la vision creativa
            de Sofy Jaramillo para dar forma a una experiencia gastronomica artistica, calida y
            contemporanea. Cada pizza nace como una pieza curada, inspirada en una obra iconica.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {pizzaConcepts.map((pizza) => (
              <article key={pizza.name} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <h3 className="font-serif text-lg text-[#f8c44f]">{pizza.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#9fb2f5]">
                  Inspirada en {pizza.inspiredBy}
                </p>
                <p className="mt-2 text-sm text-[#e2e7f7]">{pizza.description}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-[#f8c44f]/25">
          <Image
            src="/images/sofy.jpeg"
            alt="Sofy Jaramillo, inspiracion para La Noche Estrellada"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 45vw"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/75 via-transparent to-transparent" />
          <p className="absolute bottom-4 left-4 right-4 text-sm text-[#f5f0e6]">
            Sofy Jaramillo como co-creadora del universo narrativo de La Noche Estrellada.
          </p>
        </div>
      </div>
    </section>
  );
}
