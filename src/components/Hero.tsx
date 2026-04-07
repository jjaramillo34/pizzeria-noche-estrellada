export function Hero() {
  return (
    <section className="relative isolate overflow-hidden starry-bg swirl-overlay">
      <div className="mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-center px-6 py-24 md:px-10">
        <p className="mb-6 text-sm uppercase tracking-[0.2em] text-[#f8c44f]">
          Biografia editorial inmersiva
        </p>
        <h1 className="max-w-4xl font-serif text-4xl leading-tight text-[#f5f0e6] md:text-6xl">
          Vincent van Gogh: la noche, el color y el pulso de una vida irrepetible
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#e2e8ff] md:text-xl">
          Un recorrido sensible por su historia, su obra y la inspiracion que da vida a la
          identidad de La Noche Estrellada.
        </p>
        <div className="mt-10">
          <a
            href="#biografia"
            className="inline-flex items-center rounded-full border border-[#f8c44f]/50 bg-[#f8c44f] px-7 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#0b142f] transition hover:bg-[#ffd46f]"
          >
            Explorar su historia
          </a>
        </div>
      </div>
    </section>
  );
}
