export const siteConfig = {
  name: "Total Assist",
  domain: "totalclaimassist.com",
  phone: "(667) 428 5055",
  phoneRaw: "526674285055",
  whatsappUrl: "https://wa.me/526674285055",
  hours: "Lunes a viernes de 9:00 a.m. a 7:00 p.m. (hora del centro de México)",
  email: "contacto@totalclaimassist.com",
  yearsExperience: 27,
  freeUntil: "diciembre 2026",
  appUrl: process.env.NEXT_PUBLIC_TOTALASSIST_APP_URL || "https://totalclaimassist.app",
  redesSociales: {
    instagram: "https://www.instagram.com/totalassistmx/",
    facebook: "https://www.facebook.com/profile.php?id=61588669220194&locale=es_LA",
    youtube: "https://www.youtube.com/@Totalclaimassist",
    linkedin: "https://www.linkedin.com/company/total-assist/",
  },
};

export const beneficiosHero = [
  "Integramos correctamente expedientes",
  "Damos seguimiento continuo con la aseguradora",
  "Mantenemos comunicación ordenada con el asegurado",
  "Acompañamos técnicamente durante el proceso",
  "Reducimos errores administrativos y agilizamos el reclamo",
];

export const extensionBeneficios = [
  {
    title: "Liberas tiempo operativo",
    body: "Dejas de invertir horas en llamadas, seguimientos y trámites repetitivos.",
  },
  {
    title: "Te enfocas en vender",
    body: "Tu cartera crece mientras nosotros sostenemos la operación de los siniestros.",
  },
  {
    title: "Atiendes mejor a tu cliente",
    body: "Respuestas rápidas, expedientes completos y comunicación clara con el asegurado.",
  },
  {
    title: "Te posicionas como asesor confiable",
    body: "Tu cliente percibe un servicio de respaldo profesional, no un agente apagando incendios.",
  },
];

export const consumoTiempo = [
  "Llamadas constantes con la aseguradora",
  "Seguimiento repetitivo de cada etapa",
  "Revisión documental e interpretación de pólizas",
  "Integración de expedientes",
  "Manejo emocional del asegurado",
  "Presión por resolver con urgencia",
];

export const riesgosMalaGestion = [
  "Retrasos innecesarios",
  "Expedientes incompletos",
  "Errores en la documentación",
  "Mala comunicación con el asegurado",
  "Incertidumbre durante el proceso",
  "Desgaste en la relación con tu cliente",
  "Pérdida de confianza y de cartera",
];

export const proceso = [
  {
    step: "01",
    title: "Primer aviso",
    body: "Recibimos el siniestro de tu parte y abrimos el expediente.",
  },
  {
    step: "02",
    title: "Integración del expediente",
    body: "Reunimos documentación, validamos pólizas y preparamos lo que la aseguradora requiere.",
  },
  {
    step: "03",
    title: "Gestión continua",
    body: "Damos seguimiento, gestionamos los tiempos y mantenemos a tu cliente informado.",
  },
  {
    step: "04",
    title: "Resolución",
    body: "Llegamos a la indemnización o cierre, y te entregamos el caso resuelto.",
  },
];

// Servicios de la plataforma (landing de agentes, nov-2026). Varios agentes
// registraban como caso lo que en realidad era una consulta: aquí se explica
// qué es cada sección de su cuenta y cuándo usarla.
export const landingServicios = [
  {
    id: "casos",
    seccion: "Casos",
    title: "Gestión de siniestros",
    cuando: "Tu asegurado ya tuvo un siniestro y hay que reclamarlo a la aseguradora.",
    body: "Registras el caso en unos minutos y nuestro equipo integra el expediente, da seguimiento con la aseguradora y acompaña a tu cliente hasta la resolución.",
  },
  {
    id: "consultas",
    seccion: "Consultas",
    title: "Consultas técnico-jurídicas",
    cuando: "Tienes una duda sobre una póliza, una cobertura o el criterio de una aseguradora, pero no hay un reclamo que tramitar.",
    body: "Escribe tu pregunta y nuestro equipo técnico y jurídico te responde directamente dentro de la plataforma, sin abrir un expediente de siniestro.",
  },
  {
    id: "conferencias",
    seccion: "Conferencias",
    title: "Conferencias y capacitaciones",
    cuando: "Quieres actualizarte y fortalecer tu práctica profesional.",
    body: "Conferencias, cursos y talleres para agentes de seguros. Consulta el calendario y entra a cada evento desde tu cuenta.",
  },
  {
    id: "defensa-legal",
    seccion: "Defensa Legal",
    title: "Defensa legal del agente",
    cuando: "Quieres respaldo legal para ejercer tu actividad con mayor seguridad.",
    body: "Respaldo ante reclamos de tus asegurados, faltas administrativas ante la CNSF y consultoría jurídica general para tu actividad.",
  },
];

export const landingCasoOConsulta = {
  title: "¿Caso o consulta?",
  body: "Un caso pone en marcha la gestión completa del siniestro: abrimos el expediente y empezamos a trabajar con tu asegurado y la aseguradora. Si solo tienes una duda técnica o jurídica, no registres un caso: haz una consulta y te responde directamente el equipo indicado, más rápido.",
};

export const faqs = [
  {
    q: "¿Total Assist sustituye al agente?",
    a: "No. Actuamos en tu nombre. Tú sigues siendo el punto de contacto y el asesor principal de tu cliente; nosotros operamos detrás como respaldo profesional.",
  },
  {
    q: "¿Cuánto cuesta el servicio?",
    a: "El servicio es gratuito hasta diciembre de 2026 para los agentes que se registren durante este periodo.",
    cta: { label: "Crea tu cuenta.", href: "/registro" },
  },
  {
    q: "¿Qué tipo de siniestros atienden?",
    a: "Atendemos siniestros de auto, vida y gastos médicos.",
  },
  {
    q: "¿El asegurado sabrá que ustedes están detrás?",
    a: "No. Operamos como una extensión transparente de tu servicio. Tu cliente percibe que tú resolviste.",
  },
  {
    q: "¿En qué momento intervienen?",
    a: "Desde el primer aviso del siniestro hasta la resolución final del expediente.",
  },
  {
    q: "¿Cuál es la diferencia entre registrar un caso y hacer una consulta?",
    a: "Un caso es un siniestro de tu asegurado que nosotros gestionamos ante la aseguradora hasta su resolución. Una consulta es una pregunta técnica o jurídica (sobre una póliza, una cobertura o el criterio de una aseguradora) que nuestro equipo técnico y jurídico te responde por escrito dentro de la plataforma. Si solo tienes una duda, usa Consultas: registrarla como caso abre un expediente de siniestro y tarda más en llegar al equipo que puede responderte.",
  },
  {
    q: "¿Cómo crear mi cuenta?",
    a: "Para crear tu cuenta solo necesitas entrar a la página de registro, completar tus datos y confirmar tu acceso; una vez dentro podrás acceder al panel y gestionar tus casos.",
    videoSrc:
      "https://sttcamediaprod.blob.core.windows.net/tutoriales/crear-cuenta.mp4",
  },
  {
    q: "¿Cómo dar de alta un caso?",
    a: "Entra a la sección Casos, haz clic en + Nuevo caso, elige el tipo de póliza y completa los datos solicitados del siniestro.",
    videoSrc:
      "https://sttcamediaprod.blob.core.windows.net/tutoriales/alta-de-caso.mp4",
  },
];

export const sedes = [
  {
    city: "Culiacán",
    label: "Corporativo",
    address:
      "Blvd. Enrique Sánchez Alonso 2249, Int. 1, Parque Alamedas, CP 80030",
  },
  {
    city: "Ciudad de México",
    label: "CDMX",
    address:
      "Prolongación Paseo de la Reforma #1015, Torre A, Piso 1, Santa Fe, CP 01376",
  },
  {
    city: "Monterrey",
    label: "MTY",
    address:
      "Av. Batallón de San Patricio #111, Torre ING, Piso 26, CP 66269",
  },
];

export const servicios = [
  "Gestión de siniestros",
  "Consultoría en seguros",
  "Conferencias y capacitaciones",
  "Defensa legal del agente de seguros",
];

// ─────────────────────────────────────────────────────────────────────────────
//  Home corporativo (/)
// ─────────────────────────────────────────────────────────────────────────────

export const homeHero = {
  eyebrow: "Aliado estratégico para agentes de seguros",
  titlePrimary: "Somos el aliado estratégico que te respalda cuando tu cliente",
  titleAccent: "presenta un siniestro",
  subtitle:
    "Total Assist gestiona las reclamaciones de seguro de tus clientes en tu nombre, para que tú sigas enfocado en hacer crecer tu cartera.",
  bullets: [
    "Reduce tu carga operativa",
    "Ofrece respaldo sólido a tus clientes en sus reclamaciones",
    "Concéntrate en hacer crecer tu cartera",
  ],
  ctaPrimary: { label: "Conoce nuestros servicios", href: "#servicios" },
  ctaSecondary: { label: "Habla con un asesor", href: "#contacto" },
};

export const homeMomento = {
  eyebrow: "Tu servicio se pone a prueba",
  title: "El momento del siniestro define la percepción de tu servicio",
  body: "Cuando ocurre un siniestro, tu cliente espera claridad, acompañamiento y resultados. Total Assist interviene desde el inicio del proceso de reclamación para integrar correctamente el expediente, dar seguimiento profesional y mantener una comunicación ordenada durante todo el trámite.",
  highlight:
    "Tú siempre mantienes la relación con tu asegurado. Nosotros gestionamos el proceso de reclamación.",
  credential:
    "Más de 27 años de experiencia en la gestión de reclamaciones de seguros respaldan a nuestro equipo.",
};

export const homeFuncionamiento = {
  eyebrow: "¿Cómo funciona Total Assist?",
  title: "Respaldo profesional en la gestión del reclamo",
  intro:
    "Cuando tu cliente sufre un siniestro, te contacta a ti. Tú registras el caso en unos minutos y, a partir de ese momento, nosotros nos hacemos cargo.",
  agentTitle: "Lo que haces tú",
  agentSteps: [
    "Ingresas a nuestra plataforma",
    "Capturas la información de la póliza",
    "Registras el siniestro",
  ],
  agentClosing: "¡Listo! El caso queda en nuestras manos.",
  teamTitle: "De lo que se encarga Total Assist",
  steps: [
    {
      title: "Integrar correctamente el expediente",
      body: "Reunimos documentación, validamos pólizas y preparamos lo que la aseguradora requiere para no detener el trámite.",
    },
    {
      title: "Dar seguimiento técnico y mantener al cliente informado",
      body: "Damos seguimiento a los tiempos con la aseguradora y mantenemos comunicación ordenada con el asegurado en cada etapa.",
    },
    {
      title: "Acompañar hasta la resolución del caso",
      body: "Cerramos el expediente con la indemnización o resolución correspondiente y te entregamos el caso resuelto.",
    },
  ],
  closing:
    "Total Assist actúa siempre en tu nombre, brindando un seguimiento profesional del reclamo y procurando que tu cliente esté respaldado en todo momento.",
};

export const homeServicios = [
  {
    id: "gestion",
    title: "Gestión de siniestros",
    body: "Acompañamos el proceso de reclamación desde el primer aviso hasta el cierre, integrando expedientes y dando seguimiento profesional con la aseguradora.",
    bullets: [
      "Operación técnica detrás del agente",
      "Comunicación estructurada con el asegurado",
      "Reducción de errores administrativos",
    ],
  },
  {
    id: "consultoria",
    title: "Consultoría en seguros",
    body: "Asesoría especializada para agentes que enfrentan casos complejos, condiciones de póliza atípicas o situaciones que requieren una segunda opinión técnica.",
    bullets: [
      "Análisis de coberturas",
      "Segunda opinión técnica",
      "Apoyo en decisiones estratégicas",
    ],
  },
  {
    id: "conferencias",
    title: "Conferencias y capacitaciones",
    body: "Llevamos conferencias especializadas a empresas y grupos de trabajo: innovación, tendencias del sector y mejores prácticas profesionales.",
    bullets: [
      "Programas a medida",
      "Innovación y tendencias del sector",
      "Mejores prácticas para equipos",
    ],
  },
  {
    id: "defensa-legal",
    title: "Defensa legal del agente de seguros",
    body: "Respaldo legal especializado para que ejerzas tu actividad como agente de seguros con mayor seguridad y confianza, protegiendo tu labor profesional ante riesgos legales, administrativos y regulatorios.",
    bullets: [
      "Responsabilidad civil frente al asegurado",
      "Responsabilidad por faltas administrativas ante la CNSF",
      "Consultoría jurídica general bajo la figura de coordinador",
    ],
  },
];

export const homeNosotros = {
  eyebrow: "Quiénes somos",
  title: "Un equipo especializado en gestión de siniestros",
  body: "Total Assist nace para fortalecer al agente de seguros, aportando soporte operativo y técnico para que las reclamaciones se gestionen de forma correcta, ordenada y profesional. Nuestro equipo cuenta con más de 27 años de experiencia atendiendo siniestros complejos.",
  founders: [
    {
      name: "Itzel Paulina Gallardo Cabrera",
      role: "Cofundadora",
    },
    {
      name: "Valeria Lacarra Martínez",
      role: "Cofundadora",
    },
  ],
  mision: {
    title: "Misión",
    body: "Brindar soluciones profesionales de asistencia en la gestión de siniestros que se adapten a las necesidades de agentes de seguros de cualquier tamaño, facilitando sus procesos, optimizando tiempos y mejorando la experiencia del asegurado.",
  },
  vision: {
    title: "Visión",
    body: "Ser la solución de referencia en México para agentes que buscan escalar su operación sin aumentar su carga operativa.",
  },
};

export const homeValores = [
  {
    title: "Profesionalismo",
    body: "Cada caso lo maneja un equipo con experiencia técnica en seguros, con orden y criterio.",
  },
  {
    title: "Transparencia",
    body: "Sabes en qué etapa está tu reclamación en todo momento, sin tener que perseguirnos.",
  },
  {
    title: "Empatía",
    body: "Tratamos a tu asegurado como tú lo harías: con claridad y sin tecnicismos innecesarios.",
  },
  {
    title: "Confianza",
    body: "Operamos siempre a tu nombre; tu relación con el cliente es tuya y así se queda.",
  },
  {
    title: "Servicio humano",
    body: "Hablas con personas que dan la cara, no con formularios ni respuestas automáticas.",
  },
  {
    title: "Excelencia operativa",
    body: "Procesos definidos que evitan errores, papeles incompletos y retrabajos con la aseguradora.",
  },
];

export const homeExperiencia = {
  eyebrow: "El momento decisivo",
  title: "Fortalece la confianza de tu cliente en el momento más importante",
  body: "El siniestro es donde realmente se define la percepción del servicio del agente. Cuando tu cliente recibe acompañamiento estructurado durante su reclamación, tu valor como asesor se confirma.",
  bullets: [
    "Tu cliente percibe orden, claridad y respuesta inmediata",
    "Tú entregas un servicio que se siente profesional desde el primer aviso",
    "Reduces tu exposición a errores administrativos y reclamos mal gestionados",
    "Tu reputación como agente se fortalece con cada caso resuelto",
  ],
};

export const homeFaqs = [
  {
    q: "¿Total Assist sustituye al agente de seguros?",
    a: "No. Actuamos en tu nombre y tú sigues siendo el punto de contacto comercial con tu cliente.",
  },
  {
    q: "¿Qué tipos de siniestros atienden?",
    a: "Atendemos siniestros de auto, vida y gastos médicos.",
  },
  {
    q: "¿Mi cliente sabrá que no soy yo quien gestiona el reclamo?",
    a: "No. Total Assist opera como una extensión transparente de tu servicio. El asegurado percibe que tú resolviste.",
  },
  {
    q: "¿En qué momento intervienen?",
    a: "Desde el primer aviso del siniestro hasta su resolución final.",
  },
  {
    q: "¿Cómo se integra Total Assist a mi operación?",
    a: "Te damos acceso a una plataforma donde registras al asegurado y al siniestro; a partir de ahí nuestro equipo toma el caso y te mantiene informado en cada etapa.",
  },
  {
    q: "¿Cómo crear mi cuenta?",
    a: "Para crear tu cuenta solo necesitas entrar a la página de registro, completar tus datos y confirmar tu acceso; una vez dentro podrás acceder al panel y gestionar tus casos.",
    videoSrc:
      "https://sttcamediaprod.blob.core.windows.net/tutoriales/crear-cuenta.mp4",
  },
  {
    q: "¿Cómo dar de alta un caso?",
    a: "Entra a la sección Casos, haz clic en + Nuevo caso, elige el tipo de póliza y completa los datos solicitados del siniestro.",
    videoSrc:
      "https://sttcamediaprod.blob.core.windows.net/tutoriales/alta-de-caso.mp4",
  },
];

export const homeTagline =
  "Un respaldo que trabaja contigo, no en tu lugar.";

export const homeImages = {
  hero: {
    src: "/img/home-hero.webp",
    alt: "Dos profesionales cerrando un acuerdo con un apretón de manos",
  },
  momento: {
    src: "/img/home-momento.webp",
    alt: "Profesional revisando documentación de una reclamación",
  },
};

export const landingImages = {
  hero: {
    src: "/img/agentes-hero.webp",
    alt: "Apretón de manos profesional entre dos agentes de seguros",
  },
  extension: {
    src: "/img/agentes-extension.webp",
    alt: "Equipo profesional analizando un expediente",
  },
  problema: {
    src: "/img/agentes-problema.webp",
    alt: "Escritorio con documentos y reloj — la presión del tiempo en cada reclamación",
  },
};
