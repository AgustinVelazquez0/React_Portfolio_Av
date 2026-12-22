/**
 * Local CV knowledge — fallback para AskMyCV cuando no hay endpoint AI.
 * El backend en server/src/index.js puede usar este mismo objeto como context.
 *
 * IMPORTANTE: este es el "system prompt" del agente cuando se conecta
 * a una LLM real. Mantener actualizado.
 */

export const CV_FACTS = {
  identity: {
    name: "Agustin Velazquez",
    role: "Full-Stack Engineer",
    location: "Montevideo, Uruguay",
    email: "agubolso2@gmail.com",
    availability: "Disponible / Open to opportunities",
    languages: ["Español (nativo)", "Inglés profesional B2"],
  },
  currentWork: {
    company: "Mental",
    since: "06/2025",
    role: "Full-Stack Developer",
    deliverables: [
      "App mobile React Native/Expo publicada en App Store y Google Play",
      "Plataforma web React Native Web/Next.js",
      "Integración de RevenueCat (suscripciones), OneSignal (push), Sentry (errors), i18next",
      "Estado: Zustand + TanStack Query",
    ],
  },
  signatureProjects: [
    {
      name: "WhatsApp AI SaaS",
      what: "SaaS multi-tenant con agente IA con tool use real (no workflow): 12 herramientas, 5 de escritura, con las reglas de negocio validadas en la capa de tools y no en el prompt. Ruteo de tools por intención, failover entre Groq, Gemini y OpenAI, webhook HMAC-SHA256 con idempotencia en Upstash Redis, pagos Stripe + MercadoPago + Paddle + PayPal. 11 casos de eval con 26 asserts y 223 tests con Vitest.",
      stack: "Next.js 16 · React 19 · tRPC v11 · NextAuth v5 · Prisma · PostgreSQL · Groq / Gemini / OpenAI · Stripe · MercadoPago · Paddle · PayPal · Upstash Redis · QStash · Resend · Zod · Vitest · Vercel",
      url: "https://turniagenda.com",
    },
    {
      name: "Arbix",
      what: "Plataforma de arbitraje multi-marketplace (Amazon, Walmart, Alibaba) con dominio propio. Radar con notificaciones deep-link, motor de scoring de oportunidad, histórico de precios propio, calculadora multi-marketplace (9 países) con fees reales de FBA, cache multi-capa con Redis, cron pipelines, Listing Studio con generación de imágenes IA, i18n EN/ES, planes Free/Pro 99/Elite 199.",
      stack: "Next.js 16 · React 19 · Supabase + RLS · shadcn/ui v4 · base-ui/react · Upstash Redis · Cheerio · Recharts · Google Trends · Resend · driver.js · Vercel Cron",
      url: "https://getarbix.com",
    },
    {
      name: "Mental",
      what: "App cross-platform de bienestar y meditación con reproductor de audio avanzado, descargas offline, suscripciones y publicación en App Store y Google Play.",
      stack: "React Native · Expo · TypeScript · ElevenLabs · RevenueCat · OneSignal · Sentry",
      url: "https://mental-web-three.vercel.app",
    },
  ],
  stack: {
    frontend: ["React 19", "Next.js 16", "React Native", "TypeScript", "Tailwind v4", "shadcn/ui v4", "base-ui/react"],
    backend: ["Node.js", "Express", "tRPC v11", "Prisma ORM", "NextAuth v5", "PostgreSQL", "MongoDB", "Supabase + RLS"],
    ai: ["OpenAI tool use", "Agentic loops", "ElevenLabs", "prompt engineering", "Vercel AI SDK", "Evals propios"],
    payments: ["Stripe", "MercadoPago", "RevenueCat"],
    infra: ["Upstash Redis", "Upstash QStash", "Resend", "Vercel Cron", "Webhooks HMAC"],
    mobile: ["Expo", "EAS", "App Store Connect", "Google Play Console", "TestFlight"],
    ops: [
      "Vercel",
      "Sentry",
      "Render",
      "Docker",
      "Git/GitHub",
      "Vitest",
      "Playwright",
    ],
  },
  education: [
    "Instituto BIOS — Diplomado Full-Stack MERN (2024-2025)",
    "FreeCodeCamp — Multiple certifications (2023-2024)",
    "Santander Open Academy — varias certificaciones",
  ],
  philosophy:
    "Construyo productos full-stack que llegan a producción: web, mobile y SaaS. Uso IA agéntica con tool use real cuando el problema lo pide, no como marketing. Me obsesiona la diferencia entre algo que funciona y algo que se siente correcto.",
};

export const SUGGESTIONS = {
  es: [
    "¿Qué hizo en Mental?",
    "¿Qué experiencia tiene con agentes IA?",
    "¿Stack favorito en mobile?",
    "¿Cómo contacto?",
  ],
  en: [
    "What did he do at Mental?",
    "What experience does he have with AI agents?",
    "Favorite mobile stack?",
    "How to contact?",
  ],
};

/**
 * Local matching de keywords → bullet de respuesta.
 * Es un fallback intencionalmente simple. La versión real usa LLM.
 */
export function localAnswer(question, lang = "es") {
  const q = question.toLowerCase();
  const isEs = lang === "es";

  const sayContact = isEs
    ? `Email: ${CV_FACTS.identity.email}. LinkedIn: https://www.linkedin.com/in/agustin-velazquez-dev/. También podés copiar el email con ⌘K.`
    : `Email: ${CV_FACTS.identity.email}. LinkedIn: https://www.linkedin.com/in/agustin-velazquez-dev/. You can also copy the email via ⌘K.`;

  if (/(contact|email|reach|escrib|comunic|hablar)/i.test(q)) return sayContact;

  if (/(mental)/i.test(q)) {
    const w = CV_FACTS.currentWork;
    return isEs
      ? `De ${w.since} a 12/2026 fue ${w.role} en Mental: app React Native publicada en stores, plataforma web React Native Web/Next.js, integración de RevenueCat (subs), OneSignal (push), Sentry (errors) y i18next. Estado con Zustand + TanStack Query.`
      : `From ${w.since} to 12/2026 he was a ${w.role} at Mental: React Native app published in stores, React Native Web/Next.js web platform, integration of RevenueCat (subs), OneSignal (push), Sentry (errors) and i18next. State with Zustand + TanStack Query.`;
  }

  if (/(agent|agente|ia|ai|llm|openai|tool)/i.test(q)) {
    const p = CV_FACTS.signatureProjects[0];
    return isEs
      ? `Construyó ${p.name}: ${p.what} Stack: ${p.stack}. La diferencia clave es que la LLM decide qué tool llamar y en qué orden — no es un workflow fijo. Demo: ${p.url}`
      : `Built ${p.name}: ${p.what} Stack: ${p.stack}. The key difference is the LLM decides which tool to call and in what order — not a fixed workflow. Demo: ${p.url}`;
  }

  if (/(mobile|react.?native|expo|android|ios|store)/i.test(q)) {
    return isEs
      ? `Stack mobile: React Native + Expo + TypeScript, EAS para builds, publicación en App Store Connect y Google Play Console (TestFlight para beta). Apps en producción: Mental (iOS + Android). Subs con RevenueCat, push con OneSignal, errors con Sentry.`
      : `Mobile stack: React Native + Expo + TypeScript, EAS for builds, publishing via App Store Connect and Google Play Console (TestFlight for beta). Production apps: Mental (iOS + Android). Subs via RevenueCat, push via OneSignal, errors via Sentry.`;
  }

  if (/(arbix|arbitra|amazon|alibaba|scrap)/i.test(q)) {
    const p = CV_FACTS.signatureProjects[1];
    return isEs
      ? `${p.name}: ${p.what} Stack: ${p.stack}. Demo: ${p.url}`
      : `${p.name}: ${p.what} Stack: ${p.stack}. Demo: ${p.url}`;
  }

  if (/(stack|tech|tecnolog)/i.test(q)) {
    const s = CV_FACTS.stack;
    return isEs
      ? `Frontend: ${s.frontend.join(", ")}. Backend: ${s.backend.join(", ")}. AI: ${s.ai.join(", ")}. Pagos: ${s.payments.join(", ")}. Infra: ${s.infra.join(", ")}. Mobile: ${s.mobile.join(", ")}.`
      : `Frontend: ${s.frontend.join(", ")}. Backend: ${s.backend.join(", ")}. AI: ${s.ai.join(", ")}. Payments: ${s.payments.join(", ")}. Infra: ${s.infra.join(", ")}. Mobile: ${s.mobile.join(", ")}.`;
  }

  if (/(philosoph|filosof|enfoque|principi)/i.test(q)) {
    return CV_FACTS.philosophy;
  }

  // Default
  return isEs
    ? `Soy un agente local sobre el CV de Agustin. Probá preguntarme sobre Mental, agentes IA, stack mobile, Arbix, o cómo contactarlo. (${CV_FACTS.identity.email})`
    : `I'm a local agent over Agustin's CV. Try asking about Mental, AI agents, mobile stack, Arbix, or how to reach him. (${CV_FACTS.identity.email})`;
}
