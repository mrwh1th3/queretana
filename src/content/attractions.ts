export type AttractionCategory =
  | "Naturaleza"
  | "Deporte"
  | "Familia"
  | "Mascotas"
  | "Servicios";

export type Attraction = {
  slug: string;
  name: string;
  category: AttractionCategory;
  description: string;
};

export const attractions: readonly Attraction[] = [
  {
    slug: "senderos",
    name: "Senderos para caminar",
    category: "Naturaleza",
    description:
      "Recorridos accesibles que atraviesan jardines, lagos y zonas arboladas. Ideales para una caminata familiar.",
  },
  {
    slug: "ciclovia",
    name: "Ciclovía",
    category: "Deporte",
    description:
      "Carriles dedicados para rodar a tu ritmo, separados de los caminos peatonales y rodeados de naturaleza.",
  },
  {
    slug: "lagos",
    name: "Lagos artificiales",
    category: "Naturaleza",
    description:
      "14 estanques alimentados con agua tratada que también riegan las áreas verdes. Punto perfecto para tomarse fotos.",
  },
  {
    slug: "futgolf",
    name: "Canchas de futgolf",
    category: "Deporte",
    description:
      "Prueba este deporte que mezcla el futbol con el golf, en canchas pensadas para todos los niveles.",
  },
  {
    slug: "parque-perros",
    name: "Parque para perros",
    category: "Mascotas",
    description:
      "Área cercada y segura para que tu perro corra y socialice sin correa. Trae bolsitas y agua para tu compañero.",
  },
  {
    slug: "laberinto",
    name: "Laberinto",
    category: "Familia",
    description:
      "Un laberinto vegetal para que los más pequeños se diviertan encontrando el camino de salida.",
  },
  {
    slug: "hamacas",
    name: "Área de hamacas",
    category: "Familia",
    description:
      "Espacio con hamacas a la sombra para descansar después de la caminata. Lleva un libro y disfruta.",
  },
  {
    slug: "picnic",
    name: "Áreas de picnic",
    category: "Familia",
    description:
      "Mesas y zonas de pasto para organizar una comida al aire libre. Recuerda llevarte tu basura.",
  },
  {
    slug: "juegos-infantiles",
    name: "Juegos infantiles",
    category: "Familia",
    description:
      "Zonas de juegos seguras para que los más chicos se gasten toda la energía.",
  },
  {
    slug: "reloj-de-sol",
    name: "Reloj de sol",
    category: "Naturaleza",
    description:
      "Un reloj que marca la hora con la sombra del sol — método con más de 3 mil años de historia. Imperdible para enseñar a los niños.",
  },
  {
    slug: "jardin-nativo",
    name: "Jardín nativo y jardín espiral",
    category: "Naturaleza",
    description:
      "Plantas endémicas de la región queretana, dispuestas en un diseño que te invita a recorrer la historia botánica del estado.",
  },
  {
    slug: "vivero",
    name: "Vivero municipal",
    category: "Servicios",
    description:
      "Aquí se cultivan los árboles y plantas que se siembran en el parque y en otros espacios públicos de Querétaro.",
  },
  {
    slug: "cafeteria",
    name: "Cafetería y pérgolas",
    category: "Servicios",
    description:
      "Pausa para un café o un refresco bajo la sombra de las pérgolas. Punto de encuentro frecuente para grupos.",
  },
  {
    slug: "estacionamiento",
    name: "Estacionamiento y sanitarios",
    category: "Servicios",
    description:
      "Estacionamiento amplio y sanitarios limpios para que tu visita sea cómoda de principio a fin.",
  },
] as const;
