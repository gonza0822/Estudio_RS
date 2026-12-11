import type { Metadata } from "next";

export const SITE_URL = "https://estudiocg.com.ar";

export const firmContent = {
  name: "Estudio Ceballos & González",
  nameShort: "Ceballos & González",
  slogan: "Seguridad, comunicación, confianza y soluciones.",
  shortDescription:
    "Te asesoramos en asuntos laborales, previsionales, civiles e impositivos.",
  longDescription:
    "Te asesoramos en asuntos laborales, previsionales y civiles. Solucionamos tus problemas.",
  phone: "",
  email: "",
  address: "Jerónimo Salguero 2310, Piso 9°, Dpto. 35, CABA",
  visitNote: "Agendá una cita antes de asistir al estudio.",
  mapsEmbedSrc:
    "https://maps.google.com/maps?q=Jeronimo+Salguero+2310,+CABA&hl=es&z=16&output=embed",
  dataConsentLabel:
    "Acepto que mis datos sean utilizados únicamente para responder esta consulta y contactarme sobre mi caso.",
};

export const aboutContent = {
  intro:
    "Somos un estudio jurídico dedicado al derecho laboral, previsional y civil, comprometido en acompañar a cada persona con seriedad, cercanía y sentido práctico en momentos que suelen ser difíciles de atravesar solos.",
  values: [
    {
      title: "Seguridad",
      description:
        "Analizamos cada caso con el rigor necesario para que tomes decisiones informadas, sabiendo con claridad qué podés esperar en cada etapa del proceso.",
      imageSrc: "/images/about/seguridad.jpg",
      imageAlt: "Documentos legales y asesoramiento que transmiten seguridad",
    },
    {
      title: "Comunicación",
      description:
        "Te explicamos tu situación en términos claros, sin palabras difíciles, y te mantenemos al tanto de cada avance sin que tengas que reclamarlo.",
      imageSrc: "/images/about/comunicacion.jpg",
      imageAlt: "Consulta entre abogado y cliente, enfocada en una comunicación clara",
    },
    {
      title: "Confianza",
      description:
        "Construimos una relación honesta y de largo plazo, donde sabés que tu caso está en manos de quien te lo va a explicar sin rodeos, aciertos y límites incluidos.",
      imageSrc: "/images/about/confianza.jpg",
      imageAlt: "Apretón de manos que representa confianza profesional",
    },
    {
      title: "Solución de problemas",
      description:
        "Buscamos la vía más efectiva para resolver tu situación, priorizando resultados concretos sobre procesos innecesarios.",
      imageSrc: "/images/about/solucion-de-problemas.jpg",
      imageAlt: "Equipo trabajando en la solución de un caso",
    },
  ],
} as const;

export const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/nuestro-equipo", label: "Nuestro equipo" },
  { href: "/areas-de-practica", label: "Áreas de práctica" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const practiceAreasContent = {
  intro:
    "Ofrecemos asesoramiento integral en derecho laboral, previsional, civil y de familia, e impositivo. Desde el asesoramiento preventivo hasta conflictos laborales, jubilaciones, sucesiones, divorcios, alimentos, amparos, desalojos y casos internacionales.",
  areas: [
    {
      title: "Derecho laboral",
      showOnHome: true,
      summary:
        "Despidos, trabajo no registrado, accidentes de trabajo y reclamos a ART. Te acompañamos desde el telegrama hasta el juicio, ante el SECLO, las comisiones médicas o en tribunales, en CABA y PBA.",
      imageSrc: "/images/practice/laboral.jpg",
      imageAlt: "Contexto laboral y trabajo cotidiano",
      paragraphs: [
        "Asesoramos en todas las instancias de un conflicto laboral, desde la etapa prejudicial hasta el litigio ante los tribunales de CABA y PBA. Ya sea un despido con o sin causa, una relación laboral no registrada o la necesidad de enviar o responder un telegrama, te explicamos con claridad qué derechos y obligaciones hay en juego y cuál es el mejor camino.",
        "Intervenimos ante el SECLO en la instancia de conciliación laboral obligatoria, y evaluamos junto a cada cliente si conviene cerrar un acuerdo o avanzar hacia el reclamo judicial por diferencias salariales o indemnizaciones.",
        "También nos ocupamos de los accidentes de trabajo y las enfermedades profesionales, incluidos los reclamos ante la ART y las comisiones médicas, y la determinación de incapacidades laborales cuando la cobertura resulta insuficiente.",
        "Además, brindamos asesoramiento preventivo para evitar conflictos: registración, liquidaciones, sanciones y desvinculaciones.",
      ],
    },
    {
      title: "Derecho previsional",
      showOnHome: true,
      summary:
        "Te acompañamos en jubilaciones, pensiones, retiros y reajuste de haberes, tanto en la vía administrativa como en la judicial, con un seguimiento cercano en cada paso del trámite.",
      imageSrc: "/images/practice/previsional.jpg",
      imageAlt: "Consulta previsional con una persona jubilada",
      paragraphs: [
        "Acompañamos a nuestros clientes en todo el proceso de jubilación, pensión, retiro y reajuste de haberes, tanto en la vía administrativa (sede administrativa, cajas provinciales y profesionales) como en la vía judicial cuando es necesario. Te asesoramos en cada paso, con un seguimiento cercano y personalizado, en situaciones como estas:",
        "Trabajamos también los reajustes de haberes para quienes ya están jubilados y consideran que su beneficio no refleja correctamente los aportes realizados a lo largo de su vida laboral.",
      ],
      bullets: [
        "Estás por jubilarte y querés saber con anticipación cómo te conviene hacerlo.",
        "Tu jubilación fue mal liquidada o te la rechazaron.",
        "Necesitás iniciar el trámite y no sabés por dónde empezar.",
      ],
    },
    {
      title: "Derecho civil y de familia",
      showOnHome: true,
      summary:
        "Sucesiones, divorcios, alimentos, amparos y más, incluidos casos internacionales. Te explicamos tus opciones con claridad y te acompañamos en cada etapa.",
      imageSrc: "/images/practice/civil.jpg",
      imageAlt: "Asesoramiento en un asunto de derecho civil",
      paragraphs: [
        "Nos encargamos de sucesiones, divorcios, alimentos, amparos y desalojos, entre otros asuntos civiles. Son procesos que suelen ser difíciles de atravesar, y los acompañamos con un trato cercano y un asesoramiento claro en cada etapa. Analizamos cada situación de manera estratégica, para que sepas qué opciones tenés y cuál es el camino más conveniente para tu caso.",
        "Intervenimos también en casos con componente internacional: sucesiones con bienes en el exterior, divorcios y alimentos entre personas que viven en distintos países, restitución internacional de niños y reconocimiento de sentencias extranjeras.",
      ],
    },
    {
      title: "Asesoramiento impositivo",
      showOnHome: false,
      summary:
        "Asesoramos a personas y empresas en sus obligaciones impositivas, con la ventaja de contar con una mirada legal y contable integrada.",
      imageSrc: "/images/about/solucion-de-problemas.jpg",
      imageAlt: "Asesoramiento impositivo con mirada legal y contable",
      paragraphs: [
        "Asesoramos a personas y empresas en sus obligaciones impositivas, con la ventaja de contar con una mirada legal y contable integrada.",
      ],
    },
  ],
} as const;

export const practiceAreas = practiceAreasContent.areas;

export const teamMembers = [
  {
    id: "silvana-gonzalez",
    name: "Dra. Silvana Mariel González",
    role: "Abogada",
    bio: "Abogada y Contadora Pública (UBA), con más de 30 años de experiencia en el sector privado.",
    highlights: [
      "Abogada y Contadora Pública (UBA). Diploma de honor en derecho.",
      "Más de 30 años de experiencia en el sector privado.",
      "Especialista en derecho laboral, previsional, civil y registral, además de contabilidad e impuestos.",
      "Perito oficial en distintos fueros judiciales desde hace más de 20 años.",
    ],
    imageSrc: "/images/team/silvana-gonzalez-20260811.png",
    imageAlt: "Retrato profesional de la Dra. Silvana Mariel González",
    imageOnLeft: true,
  },
  {
    id: "rodrigo-ceballos",
    name: "Dr. Rodrigo Daniel Ceballos",
    role: "Abogado",
    bio: "Abogado (UBA) y docente, con experiencia en derecho laboral, previsional y civil.",
    highlights: [
      "Abogado egresado de la Universidad de Buenos Aires y docente, desempeñándose como Ayudante de cátedra en Derecho Internacional Privado en la misma casa de estudios.",
      "Formación internacional, con pasantías en la Comisión Interamericana de Derechos Humanos (OEA, Washington DC) y en la Conferencia de La Haya de Derecho Internacional Privado.",
      "Experiencia en derecho laboral, previsional y civil.",
    ],
    imageSrc: "/images/team/rodrigo-ceballos-20260811.png",
    imageAlt: "Retrato profesional del Dr. Rodrigo Daniel Ceballos",
    imageOnLeft: false,
  },
] as const;

export const heroImage = {
  src: "/images/hero/steven-cordes-columnas.webp",
  alt: "Columnas de un edificio institucional, fondo del estudio jurídico",
} as const;

export const contactBackgroundImage = {
  src: "/images/contacto/uba-derecho.jpg",
  alt: "Fachada de la Facultad de Derecho de la Universidad de Buenos Aires",
} as const;

/** Builds default metadata objects for page-level SEO. */
export function buildPageMetadata(
  title: string,
  description: string,
  path = "/",
): Metadata {
  const canonicalUrl = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: firmContent.name,
      locale: "es_AR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
