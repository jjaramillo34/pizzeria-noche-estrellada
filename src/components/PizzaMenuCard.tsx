"use client";

import Image from "next/image";
import { useState } from "react";

type PizzaMenuCardProps = {
  name: string;
  palette: string;
  notes: string;
  image: string;
};

export function PizzaMenuCard({ name, palette, notes, image }: PizzaMenuCardProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - rect.left) / rect.width;
    const relativeY = (event.clientY - rect.top) / rect.height;
    const rotateY = (relativeX - 0.5) * 5;
    const rotateX = (0.5 - relativeY) * 5;
    setTilt({ x: rotateX, y: rotateY });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <article
      className="group overflow-hidden rounded-2xl border border-white/10 bg-black/20 transition duration-300 hover:-translate-y-1 hover:border-[#f8c44f]/40"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <div
        className="relative aspect-[16/10] overflow-hidden"
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 180ms ease-out",
        }}
      >
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/75 via-[#050914]/20 to-transparent opacity-80 transition group-hover:opacity-95" />
        <p className="absolute bottom-3 left-4 text-xs uppercase tracking-[0.16em] text-[#f8c44f]">
          Pizza de autor
        </p>
      </div>
      <div className="p-6">
        <h3 className="font-serif text-2xl text-[#f8c44f]">{name}</h3>
        <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#a9b9f8]">{palette}</p>
        <p className="mt-3 text-[#dbe3ff]">{notes}</p>
      </div>
    </article>
  );
}
