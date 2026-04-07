export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
};

export type Artwork = {
  title: string;
  year: string;
  image: string;
  description: string;
};

export const timelineEvents: TimelineEvent[] = [
  {
    year: "1853",
    title: "Nacimiento en Zundert",
    description:
      "Vincent Willem van Gogh nace en los Paises Bajos, en una familia profundamente ligada a la espiritualidad y la cultura.",
  },
  {
    year: "1880",
    title: "Decide ser artista a los 27",
    description:
      "Tras varios oficios y una intensa busqueda personal, toma la decision de dedicarse por completo a la pintura.",
  },
  {
    year: "1886",
    title: "Paris y el color",
    description:
      "En Paris convive con su hermano Theo y descubre nuevas corrientes artisticas que transforman su paleta y su mirada.",
  },
  {
    year: "1888",
    title: "Arles y la luz del sur",
    description:
      "En Arles produce algunas de sus obras mas luminosas, entre ellas la serie de Sunflowers.",
  },
  {
    year: "1889",
    title: "Saint-Remy y The Starry Night",
    description:
      "Durante su estancia en Saint-Remy crea The Starry Night, una vision nocturna vibrante y emocionalmente poderosa.",
  },
  {
    year: "1890",
    title: "Legado inmortal",
    description:
      "Muere a los 37 anos en Auvers-sur-Oise. Su obra se convierte en una de las mas influyentes de la historia del arte.",
  },
];

export const artworks: Artwork[] = [
  {
    title: "The Starry Night",
    year: "1889",
    image: "/images/starry-night.jpg",
    description:
      "Un cielo en movimiento que transforma la noche en una experiencia espiritual y emocional.",
  },
  {
    title: "Sunflowers",
    year: "1888",
    image: "/images/sunflowers.jpg",
    description:
      "Serie iconica que explora la energia del color y la calidez de la luz en objetos cotidianos.",
  },
  {
    title: "The Potato Eaters",
    year: "1885",
    image: "/images/potato-eaters.jpg",
    description:
      "Una mirada honesta sobre la vida campesina, marcada por la sobriedad y la humanidad.",
  },
  {
    title: "Starry Night over the Rhone",
    year: "1888",
    image: "/images/starry-night-rhone.jpg",
    description:
      "El reflejo de la noche sobre el agua anticipa el lenguaje visual que culminara en The Starry Night.",
  },
];
