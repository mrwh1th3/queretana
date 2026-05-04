export const park = {
  name: "Parque La Queretana",
  shortDescription:
    "Un pulmón verde de 95.5 hectáreas en Querétaro, abierto y gratuito para todas las familias.",
  longDescription:
    "El Parque Intraurbano La Queretana se encuentra al norponiente de Querétaro, en la delegación Félix Osores, dentro del Área Natural Protegida Jurica Poniente. Es un espacio gratuito pensado para que niños, adultos y mascotas disfruten del aire libre: senderos, ciclovía, lagos, juegos, áreas de picnic y mucho más.",
  area: "95.5 hectáreas",
  location: {
    delegation: "Félix Osores",
    city: "Santiago de Querétaro",
    state: "Querétaro",
    region: "Norponiente, dentro del ANP Jurica Poniente",
    access: "Carretera 57 a San Luis Potosí · desviación Jurica",
  },
  coords: {
    lat: 20.6687,
    lng: -100.4606,
  },
  hours: {
    label: "Lunes a domingo · 6:00 a 19:00",
    opens: 6,
    closes: 19,
    days: "Lunes a domingo",
  },
  admission: "Entrada libre",
  features: [
    "14 estanques alimentados con agua tratada",
    "3 bordos reguladores para captación pluvial",
    "Vivero municipal y jardín nativo",
    "Estacionamiento, sanitarios y cafetería",
  ],
  contacts: [
    {
      label: "Administración del parque",
      phone: "442 238 7700",
      tel: "+524422387700",
    },
    {
      label: "Atención ciudadana Municipio",
      phone: "070",
      tel: "070",
    },
  ],
  emergency: [
    { label: "Emergencias", phone: "911", tel: "911" },
    { label: "Cruz Roja Querétaro", phone: "065", tel: "065" },
    {
      label: "Bomberos Querétaro",
      phone: "442 212 3939",
      tel: "+524422123939",
    },
    {
      label: "Protección Civil Municipal",
      phone: "442 309 0660",
      tel: "+524423090660",
    },
    {
      label: "Vigilancia del parque",
      phone: "442 238 7777",
      tel: "+524422387777",
    },
  ],
} as const;
