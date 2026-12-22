// SPANISH
// Headlines, stats labels, reviews and the live payment feed are placeholder
// copy that hasn't been confirmed yet. Edit them here (and in en.jsx).

const spanishTranslations = {
  brand: "FinFast",

  nav: {
    features: "Funciones",
    toolkit: "Herramientas",
    platform: "Plataforma",
    faq: "Preguntas",
    login: "Iniciar sesión",
    cta: "Descargar la app",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },

  store: {
    appleSmall: "Descárgalo en el",
    apple: "App Store",
    googleSmall: "Disponible en",
    google: "Google Play",
  },

  hero: {
    badgeTag: "Nuevo",
    badge: "Ya llegaron las previsiones de caja con IA",
    title: "Gestiona las finanzas de tu negocio",
    titleMark: "con facilidad",
    sub: "Controla tus gastos, envía facturas y mira a dónde va tu dinero. Una app sencilla para autónomos y pequeñas empresas.",
    rating: "Valoración de 4,9 de más de 3.000 negocios",
    security: "Seguridad de nivel bancario",
    encryption: "Cifrado de 256 bits",
    phoneAlt: "La app FinFast en un teléfono",
    balance: "Saldo total",
    balanceDelta: "12,4 % este mes",
    budget: "Presupuesto mensual",
    budgetUsed: "62 % usado",
    paymentFrom: "Adom Studio",
    paymentReceived: "Pago recibido",
    invoice: "Factura #0482",
    invoiceDue: "Vence hoy",
    paid: "Pagada",
  },

  stats: {
    businesses: "Negocios usan FinFast",
    rating: "Valoración media en las tiendas",
    processed: "Procesados cada mes",
    currencies: "Divisas disponibles",
  },

  features: {
    label: "Funciones",
    title: "Tu vía rápida hacia el éxito financiero",
    sub: "FinFast sustituye la hoja de cálculo, la plantilla de facturas y las suposiciones por una vista clara de tu dinero.",
    steps: [
      {
        kicker: "Paso 01 · Gastos",
        title: "Cada gasto, ordenado automáticamente",
        body: "Cada gasto va a la categoría correcta en el momento en que ocurre, así tu contabilidad siempre está al día.",
        points: ["Control de gastos en tiempo real", "Recibos capturados con la cámara"],
        caption: "Gastos sincronizados al momento",
      },
      {
        kicker: "Paso 02 · Pagos",
        title: "Pagos simplificados en pocos clics",
        body: "Envía facturas que recuerdan a tus clientes por ti. Cobra con tarjeta, transferencia o enlace, y mira cómo cambia el estado al instante.",
        points: ["Facturación y recordatorios automáticos", "Avisos de pago al instante"],
        caption: "Factura pagada · ahora mismo",
      },
      {
        kicker: "Paso 03 · Análisis",
        title: "Gana más con análisis de IA",
        body: "FinFast estudia tu historial y prevé los próximos 90 días, así ves un mes flojo semanas antes de que llegue.",
        points: ["Previsión de caja a 90 días", "Alertas de gastos inusuales"],
        caption: "Previsión a 90 días lista",
      },
    ],
  },

  toolkit: {
    label: "Herramientas",
    title: "Tus finanzas, ahora más fáciles",
    sub: "Cuatro herramientas para el dinero que entra, el que sale y el que se mueve entre cuentas.",
    cards: {
      title: "Tarjetas",
      body: "Emite tarjetas internacionales para ti y tu equipo, con límites de gasto que tú controlas.",
    },
    insights: {
      title: "Análisis",
      body: "Tu historial, más una previsión de lo que viene.",
      may: "Mayo",
      today: "Hoy",
      forecast: "Previsión",
    },
    withdraw: {
      title: "Retiros",
      body: "Mueve dinero a cualquier banco o billetera con comisiones bajas.",
      amountLabel: "Retirando",
      from: "Billetera",
      fee: "Comisión del 0,5 % · llega en minutos",
      to: "Banco",
    },
    payments: {
      title: "Pagos",
      body: "Paga a proveedores y cobra a clientes desde la misma billetera.",
      rows: [
        { name: "Maya Rivera", note: "Iguala de diseño", amount: "+$1,200" },
        { name: "Northwind Supply", note: "Material de oficina", amount: "−$340" },
        { name: "Omar Haddad", note: "Factura #0479", amount: "+$860" },
      ],
    },
  },

  platform: {
    label: "Plataforma",
    title: "Una plataforma que facilita los pagos a todos",
    sub: "Pide dinero con un enlace seguro o conecta tu tienda online. Tus clientes tienen más formas de pagar y tú cobras antes.",
    steps: ["Crea el enlace", "El cliente paga", "Llega el dinero"],
    tabs: { link: "Enlace de pago", store: "Integración con tienda" },
    demo: {
      link: { url: "pay.finfast.com/r/adom-560", who: "Adom Studio" },
      store: { url: "tutienda.com/checkout · FinFast Pay", who: "Pedido online #2291" },
    },
    request: "Solicitud de pago · #PR-2291",
    amount: "Importe",
    methods: "Métodos",
    waiting: "Esperando el pago",
    paid: "Pagado · $560.00",
    secure: "Cifrado de extremo a extremo",
  },

  testimonials: {
    label: "Clientes",
    title: "La confianza de pequeños negocios",
    verified: "Verificado",
    items: [
      {
        quote: "Antes la contabilidad me llevaba un fin de semana entero cada mes. Ahora son diez minutos un viernes.",
        name: "Maya Rivera",
        role: "Dueña de un estudio",
      },
      {
        quote: "Los enlaces de pago cambiaron lo rápido que pagan mis clientes. Casi todas las facturas se cobran el mismo día.",
        name: "Daniel Kim",
        role: "Diseñador autónomo",
      },
      {
        quote: "La previsión me mostró un mes flojo con seis semanas de antelación. Tuve tiempo para planificarlo.",
        name: "Priya Shah",
        role: "Fundadora de una cafetería",
      },
    ],
  },

  faq: {
    label: "Preguntas",
    title: "Preguntas frecuentes",
    helpTitle: "¿Aún tienes preguntas?",
    helpBody: "Nuestro equipo responde en pocas horas, los siete días de la semana.",
    helpLink: "Contactar con soporte",
    items: [
      {
        q: "¿FinFast es gratis?",
        a: "Sí. La app principal es gratis y sin cuota mensual. Solo pagas una pequeña comisión cuando retiras a una cuenta externa.",
      },
      {
        q: "¿Qué tan seguros están mis datos?",
        a: "Tus datos se cifran en tránsito y en reposo, y cada inicio de sesión está protegido con biometría o verificación en dos pasos.",
      },
      {
        q: "¿Puedo conectar mi tienda online?",
        a: "Sí. FinFast se conecta con las plataformas de tienda más comunes, así los pedidos y los pagos se sincronizan solos.",
      },
      {
        q: "¿Qué divisas admite?",
        a: "Puedes guardar, enviar y recibir dinero en más de 40 divisas con tipos de cambio en tiempo real.",
      },
    ],
  },

  cta: {
    title: "¿Listo para empezar?",
    sub: "Descarga gratis la app FinFast. Disponible en iOS y Android.",
    qrLine1: "Escanea con la cámara",
    qrLine2: "de tu teléfono para descargarla",
  },

  footer: {
    label: "Global desde el primer día",
    title: "El dinero se mueve con FinFast, en todo el mundo",
    sub: "Envía y recibe en más de 40 divisas. Estos son pagos que ocurren en FinFast ahora mismo.",
    feedNote: "Pago entre empresas · ahora mismo",
    settled: "Liquidado",
    cities: {
      newYork: "Nueva York",
      london: "Londres",
      lagos: "Lagos",
      dubai: "Dubái",
      karachi: "Karachi",
      singapore: "Singapur",
      tokyo: "Tokio",
      saoPaulo: "São Paulo",
      sydney: "Sídney",
      berlin: "Berlín",
      mexicoCity: "Ciudad de México",
      nairobi: "Nairobi",
    },
    about: "Controla los gastos de tu negocio, sigue tus ingresos y mantén tus finanzas sanas.",
    product: "Producto",
    productLinks: { features: "Funciones", cards: "Tarjetas", links: "Enlaces de pago", insights: "Análisis con IA" },
    newTag: "Nuevo",
    company: "Empresa",
    companyLinks: { team: "Nuestro equipo", partners: "Programa de socios", careers: "Empleo", blog: "Blog" },
    resources: "Recursos",
    resourceLinks: { faq: "Preguntas", help: "Centro de ayuda", pricing: "Precios", security: "Seguridad" },
    updates: "Recibe novedades del producto",
    emailPlaceholder: "Tu correo",
    subscribe: "Suscribirme",
    subscribed: "Suscrito",
    address: "4140 Parker Rd, Allentown, NM 31143",
    phone: "(480) 555-0103",
    email: "support@finfast.com",
    copyright: "© 2026 FinFast. Desarrollado por",
    poweredBy: "DIJINX",
    privacy: "Privacidad",
    terms: "Términos",
    language: "Idioma",
  },
};

export default spanishTranslations;
