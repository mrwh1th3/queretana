export type PoiCategory =
  | "Acceso"
  | "Naturaleza"
  | "Familia"
  | "Deporte"
  | "Servicios"
  | "Mascotas";

export type Poi = {
  id: string;
  name: string;
  category: PoiCategory;
  description: string;
};

// Listado oficial de áreas según el Municipio de Querétaro.
// Coordenadas exactas internas pendientes; las búsquedas usan el nombre del POI dentro del parque.
export const pois: readonly Poi[] = [
  {
    id: "acceso-principal",
    name: "Acceso principal y plaza",
    category: "Acceso",
    description: "Entrada peatonal y plaza de bienvenida con módulos de información.",
  },
  {
    id: "estacionamiento",
    name: "Estacionamiento",
    category: "Servicios",
    description: "Cajones gratuitos junto al acceso. Llega temprano los fines de semana.",
  },
  {
    id: "lagos",
    name: "14 lagos artificiales",
    category: "Naturaleza",
    description: "Estanques alimentados con agua tratada que riegan las áreas verdes.",
  },
  {
    id: "ciclovia",
    name: "Ciclovía",
    category: "Deporte",
    description: "Carriles dedicados separados de los caminos peatonales.",
  },
  {
    id: "senderos",
    name: "Senderos para caminata",
    category: "Naturaleza",
    description: "Recorridos accesibles entre jardines, lagos y zonas arboladas.",
  },
  {
    id: "parque-perros",
    name: "Parque para perros",
    category: "Mascotas",
    description: "Área cercada para que tu perro corra y socialice sin correa.",
  },
  {
    id: "laberinto",
    name: "Laberinto",
    category: "Familia",
    description: "Laberinto vegetal para que los niños encuentren la salida.",
  },
  {
    id: "hamacas",
    name: "Área de hamacas",
    category: "Familia",
    description: "Espacio con hamacas a la sombra para descansar.",
  },
  {
    id: "picnic",
    name: "Áreas de picnic",
    category: "Familia",
    description: "Mesas y zonas de pasto para comer al aire libre.",
  },
  {
    id: "juegos-infantiles",
    name: "Juegos infantiles",
    category: "Familia",
    description: "Zonas de juegos seguras para los más pequeños.",
  },
  {
    id: "futgolf",
    name: "Canchas de futgolf",
    category: "Deporte",
    description: "Mezcla de futbol y golf para todos los niveles.",
  },
  {
    id: "prado-deportivo",
    name: "Prado deportivo y multiusos",
    category: "Deporte",
    description: "Cancha y prado abierto para deportes y eventos.",
  },
  {
    id: "reloj-de-sol",
    name: "Reloj de sol",
    category: "Naturaleza",
    description: "Reloj que marca la hora con la sombra del sol — método milenario.",
  },
  {
    id: "jardin-nativo",
    name: "Jardín nativo y jardín espiral",
    category: "Naturaleza",
    description: "Plantas endémicas dispuestas en un recorrido botánico.",
  },
  {
    id: "bosque-musical",
    name: "Bosque musical",
    category: "Naturaleza",
    description: "Espacio sensorial con elementos sonoros entre los árboles.",
  },
  {
    id: "pradera-cultural",
    name: "Pradera cultural y ágora",
    category: "Familia",
    description: "Ágora natural para eventos culturales al aire libre.",
  },
  {
    id: "mirador",
    name: "Península mirador",
    category: "Naturaleza",
    description: "Punto alto con vista panorámica del parque y los lagos.",
  },
  {
    id: "vivero",
    name: "Vivero municipal",
    category: "Servicios",
    description: "Aquí se cultivan las plantas que se siembran en espacios públicos.",
  },
  {
    id: "cafeteria",
    name: "Cafetería y pérgolas",
    category: "Servicios",
    description: "Pausa para café o refresco bajo la sombra de las pérgolas.",
  },
  {
    id: "sanitarios",
    name: "Sanitarios",
    category: "Servicios",
    description: "Sanitarios distribuidos en zonas de mayor afluencia.",
  },
] as const;

export const poiCategoryColor: Record<PoiCategory, { bg: string; fg: string }> = {
  Acceso: { bg: "bg-primary", fg: "text-primary-foreground" },
  Naturaleza: { bg: "bg-secondary", fg: "text-secondary-foreground" },
  Familia: { bg: "bg-secondary-container", fg: "text-on-secondary-container" },
  Deporte: { bg: "bg-primary-container", fg: "text-on-primary-container" },
  Servicios: { bg: "bg-surface-container-highest", fg: "text-on-surface" },
  Mascotas: { bg: "bg-primary-fixed", fg: "text-on-primary-fixed" },
};
