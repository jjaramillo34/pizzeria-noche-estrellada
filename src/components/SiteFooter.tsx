import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#04070f]/80">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        <div>
          <p className="font-serif text-xl text-[#f5f0e6]">La Noche Estrellada</p>
          <p className="mt-1 text-sm text-[#b7bfdc]">
            Inspirado en Vincent van Gogh y en la belleza nocturna de The Starry Night.
          </p>
        </div>
        <nav className="flex flex-wrap items-center gap-4 text-sm text-[#dbe2fa]">
          <a href="#biografia" className="transition hover:text-[#f8c44f]">
            Biografia
          </a>
          <Link href="/pizzeria" className="transition hover:text-[#f8c44f]">
            Pizzeria
          </Link>
          <a href="#" className="transition hover:text-[#f8c44f]">
            Instagram
          </a>
          <a href="#" className="transition hover:text-[#f8c44f]">
            Behance
          </a>
        </nav>
      </div>
    </footer>
  );
}
