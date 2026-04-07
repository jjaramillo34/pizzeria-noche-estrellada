type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <header className="max-w-3xl space-y-4">
      <p className="text-sm uppercase tracking-[0.22em] text-[#f8c44f]">{eyebrow}</p>
      <h2 className="font-serif text-3xl leading-tight text-[#f5f0e6] md:text-4xl">{title}</h2>
      <p className="text-base leading-relaxed text-[#d4d9ea] md:text-lg">{description}</p>
    </header>
  );
}
