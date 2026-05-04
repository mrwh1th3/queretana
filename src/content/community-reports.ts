export type CommunityReport = {
  id: string;
  author: string;
  category: "rota" | "mantenimiento" | "limpieza" | "seguridad";
  title: string;
  location: string;
  timeAgo: string;
  reactions: {
    like: number;
    dislike: number;
    arreglado: number;
    faltante: number;
  };
};

export const communityReports: readonly CommunityReport[] = [
  {
    id: "r-1",
    author: "Mariana G.",
    category: "rota",
    title: "Banca rota en sendero principal",
    location: "Cerca del lago norte",
    timeAgo: "hace 2 h",
    reactions: { like: 18, dislike: 1, arreglado: 0, faltante: 4 },
  },
  {
    id: "r-2",
    author: "Carlos H.",
    category: "limpieza",
    title: "Bote de basura desbordado",
    location: "Área de picnic",
    timeAgo: "hace 5 h",
    reactions: { like: 9, dislike: 0, arreglado: 6, faltante: 1 },
  },
  {
    id: "r-3",
    author: "Valeria R.",
    category: "mantenimiento",
    title: "Lámpara de la ciclovía no enciende",
    location: "Tramo sur",
    timeAgo: "ayer",
    reactions: { like: 25, dislike: 0, arreglado: 0, faltante: 8 },
  },
  {
    id: "r-4",
    author: "Diego M.",
    category: "seguridad",
    title: "Reja del parque para perros suelta",
    location: "Acceso este",
    timeAgo: "hace 2 días",
    reactions: { like: 12, dislike: 1, arreglado: 14, faltante: 0 },
  },
] as const;
