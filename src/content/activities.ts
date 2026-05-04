export type Activity = {
  title: string;
  description: string;
  tip?: string;
  poiId?: string;
};

export const activities: readonly Activity[] = [
  {
    title: "Caminar por los senderos",
    description:
      "Recorre los caminos que conectan los lagos, jardines y zonas de descanso. Hay tramos accesibles para carriolas.",
    tip: "Usa calzado cómodo y lleva agua. En verano evita el mediodía.",
    poiId: "senderos",
  },
  {
    title: "Andar en bici",
    description:
      "La ciclovía está separada de la zona peatonal, así que puedes rodar tranquilo aunque haya mucha gente.",
    tip: "Casco recomendado para los más chicos.",
    poiId: "ciclovia",
  },
  {
    title: "Hacer un picnic",
    description:
      "Lleva tu manta, comida y juegos. Hay zonas de pasto y mesas para grupos grandes.",
    tip: "Trae una bolsa para llevarte la basura — el parque depende de todos.",
    poiId: "picnic",
  },
  {
    title: "Visitar con tu perro",
    description:
      "Hay un parque para perros cercado y seguro. En el resto del parque tu mascota debe ir con correa.",
    tip: "Lleva agua y bolsitas. No olvides recoger.",
    poiId: "parque-perros",
  },
  {
    title: "Probar futgolf",
    description:
      "Un deporte fácil de aprender que combina lo mejor del futbol y del golf. Bueno para grupos.",
    poiId: "futgolf",
  },
  {
    title: "Tomar fotos",
    description:
      "Los lagos, el reloj de sol y el jardín espiral son los puntos más fotografiables. Atardecer es la hora dorada.",
    poiId: "mirador",
  },
  {
    title: "Descansar en hamacas",
    description:
      "Después de caminar, no hay nada como tirarte en una hamaca a la sombra. Llega temprano si vas en fin de semana.",
    poiId: "hamacas",
  },
] as const;
