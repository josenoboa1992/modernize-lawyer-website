export type LegislationDocument = {
  id: string
  title: string
  summary: string
  category: string
  year: string
  file: string
  pages: number
  size: string
}

export const LEGISLATION_CATEGORIES = [
  "Todas",
  "Contrataciones",
  "Anticorrupción",
  "Administración pública",
  "Transparencia",
  "Normativa especial",
] as const

export const LEGISLATION_DOCUMENTS: LegislationDocument[] = [
  {
    id: "ley-47-25",
    title: "Ley 47-25 de Contrataciones Públicas",
    summary: "Marco legal actualizado para las compras y contrataciones del Estado dominicano.",
    category: "Contrataciones",
    year: "2025",
    file: "/legislacion/ley-47-25.pdf",
    pages: 48,
    size: "1.2 MB",
  },
  {
    id: "convencion-interamericana",
    title: "Convención Interamericana contra la Corrupción",
    summary: "Instrumento regional de la OEA para prevenir, detectar y sancionar actos de corrupción.",
    category: "Anticorrupción",
    year: "1996",
    file: "/legislacion/convencion-interamericana.pdf",
    pages: 22,
    size: "680 KB",
  },
  {
    id: "ley-247-12",
    title: "Ley 247-12 sobre Administración Pública",
    summary: "Regula la organización y funcionamiento de la administración pública dominicana.",
    category: "Administración pública",
    year: "2012",
    file: "/legislacion/ley-247-12.pdf",
    pages: 36,
    size: "940 KB",
  },
  {
    id: "ley-423-06",
    title: "Ley 423-06 Orgánica de Presupuesto para el Sector Público",
    summary: "Establece el régimen de formulación, aprobación y ejecución del presupuesto estatal.",
    category: "Administración pública",
    year: "2006",
    file: "/legislacion/ley-423-06.pdf",
    pages: 31,
    size: "820 KB",
  },
  {
    id: "ley-340-06",
    title: "Ley 340-06 sobre Compras y Contrataciones de Bienes, Servicios, Obras y Concesiones",
    summary: "Norma anterior de contrataciones públicas, referencia histórica y comparativa.",
    category: "Contrataciones",
    year: "2006",
    file: "/legislacion/ley-340-06.pdf",
    pages: 40,
    size: "1.1 MB",
  },
  {
    id: "ley-311-14",
    title: "Ley 311-14 de Régimen de Intervención y Control de Entidades Públicas",
    summary: "Define mecanismos de intervención estatal en entidades con irregularidades graves.",
    category: "Administración pública",
    year: "2014",
    file: "/legislacion/ley-311-14.pdf",
    pages: 18,
    size: "520 KB",
  },
  {
    id: "ley-19-00",
    title: "Ley 19-00 de Libre Acceso a la Información Pública",
    summary: "Garantiza el derecho de toda persona a solicitar y recibir información del Estado.",
    category: "Transparencia",
    year: "2000",
    file: "/legislacion/ley-19-00.pdf",
    pages: 14,
    size: "410 KB",
  },
  {
    id: "ley-132-19",
    title: "Ley 132-19 de Comercio Electrónico, Documentos y Firmas Digitales",
    summary: "Regula documentos digitales y firmas electrónicas en procedimientos administrativos.",
    category: "Normativa especial",
    year: "2019",
    file: "/legislacion/ley-132-19.pdf",
    pages: 26,
    size: "710 KB",
  },
  {
    id: "ley-107-13",
    title: "Ley 107-13 sobre Derechos de las Personas en sus Relaciones con la Administración",
    summary: "Protege los derechos de los ciudadanos frente a la actuación administrativa.",
    category: "Administración pública",
    year: "2013",
    file: "/legislacion/ley-107-13.pdf",
    pages: 20,
    size: "560 KB",
  },
  {
    id: "ley-10-08",
    title: "Ley 10-08 sobre Tráfico y Consumo de Estupefacientes",
    summary: "Marco penal y procedimental vinculado a delitos de corrupción y crimen organizado.",
    category: "Normativa especial",
    year: "2008",
    file: "/legislacion/ley-10-08.pdf",
    pages: 34,
    size: "890 KB",
  },
  {
    id: "decreto-573-08",
    title: "Decreto 573-08 de Designación y Funciones Institucionales",
    summary: "Disposiciones administrativas relacionadas con la coordinación gubernamental.",
    category: "Administración pública",
    year: "2008",
    file: "/legislacion/decreto-573-08.pdf",
    pages: 6,
    size: "240 KB",
  },
  {
    id: "ley-189-11",
    title: "Ley 189-11 para el Desarrollo del Mercado Hipotecario y el Fideicomiso",
    summary: "Regula fideicomisos y operaciones vinculadas a la gestión de activos públicos.",
    category: "Normativa especial",
    year: "2011",
    file: "/legislacion/ley-189-11.pdf",
    pages: 28,
    size: "750 KB",
  },
]
