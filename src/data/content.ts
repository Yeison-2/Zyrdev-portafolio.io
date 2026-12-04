export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  type: string;
  status: string;
  stack: string[];
  summary: string;
  role: string[];
  links: ProjectLink[];
  plate: "coffee" | "server" | "tutor" | "platform";
};

export const site = {
  name: "Yeison Stiven Romero Salinas",
  alias: "Zyrdev",
  role: "Desarrollador de software junior",
  focus: "Backend Java / Spring Boot · Android · Linux",
  location: "Tunja, Boyacá, Colombia",
  availability: "Remoto o presencial en Tunja",
  status: "Abierto a primer empleo junior",
  email: "yeisonstivenromero@gmail.com",
  github: "https://github.com/Yeison-2",
  linkedin: "https://www.linkedin.com/in/zyrdev",
  english: "Inglés básico",
  photo: "/yeison.png",
  mascot: "/mi_avatar.webp",
  intro:
    "Mi experiencia se concentra en backend: Java, Spring Boot, PostgreSQL y Thymeleaf. En proyectos de aula he construido una plataforma de solicitudes con roles, auditoría y pruebas, y un servicio de pagos distribuido con el patrón Saga. También desarrollo Android con Kotlin, Compose, MVVM y Room (SAFC, fincas cafeteras) y monté el servidor Linux del SIEPS en la universidad. Busco un puesto junior en backend, Android o infraestructura.",
};

export const projects: Project[] = [
  {
    id: "safc",
    index: "01",
    title: "SAFC",
    subtitle: "Sistema de Administración de Fincas Cafeteras",
    year: "2025 — 2026",
    type: "Android · Gestión de fincas",
    status: "Validado con caficultores",
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Room"],
    summary:
      "Una app para que los caficultores registren la recolección, administren a los empleados y calculen los pagos. Funciona sin conexión en las veredas y nació de entrevistas y pruebas con caficultores de Zetaquira, Boyacá.",
    role: [
      "Levantamiento de requisitos y validación de prototipos con caficultores de Zetaquira.",
      "App Android en Kotlin, Jetpack Compose, MVVM y Room; funciona sin conexión en las veredas.",
      "Modelo de datos para producción, empleados y liquidación de pagos.",
    ],
    links: [
      { label: "Repositorio", href: "https://github.com/Yeison-2/SAFC" },
    ],
    plate: "coffee",
  },
  {
    id: "sieps",
    index: "02",
    title: "SIEPS",
    subtitle: "Servidor e infraestructura institucional",
    year: "2026",
    type: "Linux · Infraestructura",
    status: "Infraestructura institucional",
    stack: ["Ubuntu Server", "Nginx", "PostgreSQL", "UFW", "fail2ban"],
    summary:
      "El SIEPS es el Sistema de Información de Extensión y Proyección Social de la FUJC. Mi trabajo fue el servidor: instalación, endurecimiento, publicación, respaldos cifrados y una ISO que deja todo funcionando sin preguntas.",
    role: [
      "Montaje y endurecimiento de Ubuntu Server: SSH con llave, UFW y fail2ban.",
      "Nginx como proxy, PostgreSQL, systemd y respaldos cifrados con restauración.",
      "ISO de instalación automática probada en una máquina virtual limpia y manual de operación.",
    ],
    links: [],
    plate: "server",
  },
  {
    id: "tutorjdc",
    index: "03",
    title: "TutorJDC",
    subtitle: "Registro de tutorías y asesorías",
    year: "2026",
    type: "Android · API REST",
    status: "Proyecto académico",
    stack: ["Java", "XML", "PHP", "MySQL", "SQLite"],
    summary:
      "Una app Android para registrar los encuentros de tutoría y asesoría de trabajos de grado, con firma, consulta y seguimiento desde el celular. La app se conecta a una API REST en PHP y MySQL para guardar y consultar los registros.",
    role: [
      "App Android en Java y XML con formularios, login y firma digital.",
      "Consumo de una API REST en PHP y MySQL.",
      "Persistencia local y pruebas del flujo completo en el emulador.",
    ],
    links: [],
    plate: "tutor",
  },
  {
    id: "solicitudes",
    index: "04",
    title: "Solicitudes",
    subtitle: "Plataforma de soporte interno",
    year: "2026",
    type: "Backend · Spring Boot",
    status: "Proyecto de aula",
    stack: ["Java 25", "Spring Boot 4", "Thymeleaf", "PostgreSQL"],
    summary:
      "Una plataforma para registrar, priorizar, asignar y auditar solicitudes de soporte interno. Tiene roles, historial de cambios, indicadores y reporte CSV; el proyecto de aula de Ingeniería de Software II se construyó en equipo.",
    role: [
      "Backend con Spring Boot 4, Spring Data JPA y PostgreSQL.",
      "Roles, permisos, auditoría, priorización y transiciones de estado.",
      "12 pruebas de aceptación y reporte CSV con filtros.",
    ],
    links: [
      {
        label: "Repositorio",
        href: "https://github.com/Yeison-2/solicitudes-de-soporte-interno",
      },
    ],
    plate: "platform",
  },
];

export const experience = [
  {
    period: "ago 2026 — hoy",
    role: "Pasantía en TI · Infraestructura y servidores",
    org: "Fundación Universitaria Juan de Castellanos",
    detail:
      "Instalación, endurecimiento y puesta en marcha del servidor del SIEPS: Ubuntu Server, Nginx, PostgreSQL, UFW, fail2ban, llaves SSH, respaldos cifrados e ISO de instalación automática.",
  },
  {
    period: "feb 2025 — hoy",
    role: "Desarrollador Android · Semillero TECSI",
    org: "Fundación Universitaria Juan de Castellanos",
    detail:
      "SAFC: app para registrar la recolección, los pagos y los empleados de una finca cafetera. Kotlin y Jetpack Compose; Room para funcionar sin internet en las veredas. Requisitos y prototipos validados con caficultores.",
  },
  {
    period: "ago — nov 2025",
    role: "Tutor de tecnología",
    org: "Fundación Universitaria Juan de Castellanos",
    detail:
      "Curso de TIC y ofimática básica, 40 horas, con grupos de personas mayores. Preparé las clases, llevé asistencia y evalué el avance.",
  },
];

export const education = [
  {
    period: "2022 — 2027",
    title: "Ingeniería de Sistemas",
    org: "Fundación Universitaria Juan de Castellanos",
    detail:
      "En curso: octavo semestre completado; noveno (último) en 2027-1. Opción de grado: semillero de investigación. Cursos destacados: bases de datos, sistemas distribuidos, seguridad informática y BI.",
  },
  {
    period: "2020",
    title: "Técnico en Agroindustria Alimentaria",
    org: "SENA",
    detail: "Formación técnica antes de sistemas.",
  },
  {
    period: "2020",
    title: "Bachiller Técnico Empresarial en Agroindustria",
    org: "IE San José de la Florida",
    detail: "",
  },
];

export const certifications = [
  {
    year: "2021",
    title: "Diplomado en Desarrollo de Aplicaciones Móviles",
    org: "Misión TIC 2022 · 800 horas",
  },
  {
    year: "2026",
    title: "Enterprise Full Stack with Spring Boot 4 and Angular 21",
    org: "DevSeniorCode",
  },
  {
    year: "2025",
    title: "Scrum Fundamentals Certified",
    org: "ScrumStudy",
  },
  {
    year: "2025",
    title: "Iniciación al Desarrollo con IA",
    org: "BIG school",
  },
  {
    year: "2025",
    title: "Ponente en el V Encuentro de Semilleros de Investigación",
    org: "FUJC",
  },
  {
    year: "2025",
    title: "Certificado de Tutor Tecnológico para Adultos Mayores",
    org: "FUJC · 40 horas",
  },
  {
    year: "2026",
    title: "Tutor Tecnológico Nivel 2 · Montaje de Servidor Linux",
    org: "FUJC · en trámite",
  },
];

export const skills = [
  {
    label: "Android",
    items: ["Kotlin", "Jetpack Compose", "MVVM", "Room", "XML", "SQLite", "Maps"],
  },
  {
    label: "Backend",
    items: ["Java 17 / 25", "Spring Boot 4", "Spring Data JPA", "JWT", "PostgreSQL", "MySQL", "Flyway", "REST", "Maven"],
  },
  {
    label: "Infraestructura",
    items: ["Ubuntu Server", "Nginx", "systemd", "UFW", "fail2ban", "SSH", "Respaldos cifrados", "pg_dump / rsync", "VirtualBox", "ISO autoinstall"],
  },
  {
    label: "Datos",
    items: ["Power BI", "DAX", "Excel avanzado", "BSC", "Python básico"],
  },
  {
    label: "Seguridad",
    items: ["Nmap", "WHOIS", "DNS", "Shodan", "WhatWeb", "Alcance y reglas"],
  },
  {
    label: "Método",
    items: ["Scrum", "Kanban", "UML", "IEEE 830", "Planificación", "Git", "GitHub"],
  },
];

export const principles = [
  {
    n: "01",
    title: "Primero el problema",
    text: "Antes de programar, entiendo cómo se hace el trabajo hoy: cuadernos, WhatsApp, Excel. El software tiene que quitar ese peso, no agregar otro.",
  },
  {
    n: "02",
    title: "Que funcione sin excusas",
    text: "Con datos claros, permisos bien puestos y una herramienta que el equipo entiende. La solución tiene que aguantar la operación real, no solo la demo.",
  },
  {
    n: "03",
    title: "Dejar el mapa",
    text: "Un manual, un README o una migración. Si otra persona no puede continuar el trabajo, el trabajo no está terminado.",
  },
];
