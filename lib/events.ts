export type Event = {
  title: string
  description: string
  date: string
  location: string
  attendees: string
  category: string
  image: string
  href: string
}

export const EVENTS: Event[] = [
  {
    title: "Foro Nacional por la Transparencia Judicial",
    description:
      "Encuentro con magistrados, abogados y sociedad civil para debatir reformas al sistema de justicia.",
    date: "15 mayo, 2026",
    location: "Palacio de Justicia, Santo Domingo",
    attendees: "+120 participantes",
    category: "Foro",
    image: "/news/justicia.png",
    href: "#",
  },
  {
    title: "Jornada Ciudadana contra la Corrupción",
    description:
      "Marcha y actividades formativas en plazas públicas para visibilizar casos de impunidad.",
    date: "22 marzo, 2026",
    location: "Parque Independencia, Santo Domingo",
    attendees: "+350 asistentes",
    category: "Actividad pública",
    image: "/news/transparencia.png",
    href: "#",
  },
  {
    title: "Taller de Acceso a la Información Pública",
    description:
      "Capacitación gratuita sobre mecanismos legales para solicitar datos a instituciones del Estado.",
    date: "8 febrero, 2026",
    location: "Universidad Autónoma de Santo Domingo",
    attendees: "+80 capacitados",
    category: "Taller",
    image: "/news/salud.png",
    href: "#",
  },
  {
    title: "Conversatorio: Economía y Rendición de Cuentas",
    description:
      "Panel con expertos sobre el impacto de la corrupción en las finanzas públicas dominicanas.",
    date: "18 enero, 2026",
    location: "Centro León, Santiago",
    attendees: "+200 asistentes",
    category: "Conversatorio",
    image: "/news/economia.png",
    href: "#",
  },
]
