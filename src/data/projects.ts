export const projectFilters = {
  es: ["Todos", ".NET", "Java", "Flutter", "Angular"],
  en: ["All",   ".NET", "Java", "Flutter", "Angular"],
};

export const projects = [
  {
    slug:        "robot-facturacion-electronica",
    title:       { es: "Robot de Facturación Electrónica", en: "Electronic Invoicing Robot" },
    description: { es: "Integración con SIFEN para emisión de facturas electrónicas cumpliendo normativas fiscales.", en: "SIFEN integration for electronic invoice emission complying with tax regulations." },
    fullDescription: {
      es: "Solución de facturación electrónica integrada con SIFEN (Sistema Integrado de Facturación Electrónica Nacional) del Paraguay. Automatiza todo el ciclo del comprobante electrónico: validación según tipo de documento, generación y firma digital, envío a SIFEN, respaldo de XML y PDF, y consulta del estado de aprobación o rechazo, todo en cumplimiento con la normativa de la SET.",
      en: "Electronic invoicing solution integrated with SIFEN (National Integrated Electronic Invoicing System) of Paraguay. Automates the entire electronic receipt cycle: validation according to document type, generation and digital signing, sending to SIFEN, XML and PDF backup, and querying the approval or rejection status, all in compliance with SET regulations.",
    },
    features: {
      es: [
        "Generación y firma digital de comprobantes electrónicos",
        "Integración directa con el webservice de SIFEN",
        "Validaciones automáticas según el tipo de comprobante",
        "Respaldo automático de los archivos XML y PDF generados",
        "Registro y consulta del estado de aprobación o rechazo",
        "Gestión de timbrados y eventos fiscales",
        "Optimización de consultas mediante procedimientos almacenados y vistas",
      ],
      en: [
        "Generation and digital signing of electronic receipts",
        "Direct integration with SIFEN webservice",
        "Automatic validations according to document type",
        "Automatic backup of generated XML and PDF files",
        "Registration and query of approval or rejection status",
        "Stamp and fiscal event management",
        "Query optimization through stored procedures and views"
      ],
    },
    image:   "/images/projects/facturacion/portada.png",
    gallery: ["/images/projects/facturacion/facturacion-electronica.webp", "/images/projects/facturacion/stack.png", null],
    stack:   [".NET", "C#", "SQL Server"],
    tag:     ".NET",
    role:    { es: "Proyecto Empresarial", en: "Business Project" },
    year:    "2024",
    github:  "",
    demo:    "",
    private: true,
    company: { name: "Universidad Unida", logo: "/images/unida.webp" },
  }
];
