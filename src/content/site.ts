// src/content/site.ts
// ============================================================
// ⭐ SINGLE SOURCE OF TRUTH — ALL SITE COPY
// Replace [PLACEHOLDER] values with real data before launch.
// ============================================================

export const BRAND = {
  name: "Génie Holding BTP SUARL",
  nameShort: "Génie Holding BTP",
  tagline: "Votre projet sur mesure",
  taglineEn: "Your project, tailored.",
  address: "ZAC Mbao, Dakar, Sénégal",
  phone: "+221 77 346 96 16",
  phoneRaw: "+221773469616",
  whatsapp: "https://wa.me/221773469616",
  whatsappMessage:
    "Bonjour, je souhaite obtenir un devis pour mon projet de construction. Pouvez-vous me contacter ?",
  email: "[PLACEHOLDER: contact@genie-holding-btp.sn]",
  domain: "genie-holding-btp.sn",
  facebook: "[PLACEHOLDER: https://facebook.com/genie-holding-btp]",
  instagram: "[PLACEHOLDER: https://instagram.com/genie-holding-btp]",
  mapEmbed:
    "[PLACEHOLDER: Google Maps embed URL for ZAC Mbao, Dakar]",
  mapLat: 14.7645,
  mapLng: -17.3503,
  rccm: "[PLACEHOLDER: Numéro RCCM]",
  ninea: "[PLACEHOLDER: NINEA]",
  founded: "[PLACEHOLDER: Année de création]",
} as const;

export const PHASES = [
  {
    id: "conception",
    number: "01",
    title: "Plan & Conception",
    titleEn: "Plan & Design",
    description:
      "Plans 2D et 3D précis, études techniques complètes et dimensionnement béton armé pour poser les bases solides de votre projet.",
    descriptionEn:
      "Precise 2D and 3D plans, complete technical studies and reinforced concrete dimensioning to lay the solid foundation of your project.",
    icon: "drafting-compass",
    image: "/images/blueprint.jpg",
  },
  {
    id: "realisation",
    number: "02",
    title: "Phase de Réalisation",
    titleEn: "Construction Phase",
    description:
      "Fondations, béton armé C40/50, gros œuvres et second œuvre réalisés selon les normes les plus exigeantes, sous suivi de chantier permanent.",
    descriptionEn:
      "Foundations, C40/50 reinforced concrete, structural and finishing works executed to the highest standards with permanent site supervision.",
    icon: "hard-hat",
    image: "/images/project-construction.jpg",
  },
  {
    id: "finitions",
    number: "03",
    title: "Phase Terminale & Finitions",
    titleEn: "Completion & Finishing",
    description:
      "Revêtements intérieurs et extérieurs, finitions de qualité supérieure pour livrer une villa moderne qui dépasse vos attentes.",
    descriptionEn:
      "Interior and exterior cladding, premium quality finishes to deliver a modern villa that exceeds your expectations.",
    icon: "sparkles",
    image: "/images/project-finitions.jpg",
  },
] as const;

export const SERVICES = [
  {
    id: "construire",
    title: "Construire",
    titleEn: "Build",
    description: "Construction complète de villas, immeubles et ouvrages civils.",
    descriptionEn: "Complete construction of villas, buildings and civil works.",
    icon: "building-2",
    featured: true,
  },
  {
    id: "renover",
    title: "Rénover",
    titleEn: "Renovate",
    description: "Rénovation totale ou partielle, mise aux normes et embellissement.",
    descriptionEn: "Full or partial renovation, code compliance and enhancement.",
    icon: "paintbrush-2",
    featured: false,
  },
  {
    id: "revetements",
    title: "Revêtements",
    titleEn: "Cladding",
    description: "Carrelage, faïence, pierre naturelle — sols et murs.",
    descriptionEn: "Tiles, ceramics, natural stone — floors and walls.",
    icon: "layers",
    featured: false,
  },
  {
    id: "gros-oeuvres",
    title: "Gros Œuvres · Second Œuvre",
    titleEn: "Structural & Secondary Works",
    description:
      "Structure porteuse, maçonnerie, menuiserie, plomberie, électricité.",
    descriptionEn:
      "Load-bearing structure, masonry, joinery, plumbing, electrical.",
    icon: "hammer",
    featured: false,
  },
  {
    id: "plans-2d-3d",
    title: "Plans 2D / 3D",
    titleEn: "2D / 3D Plans",
    description:
      "Conception architecturale précise en 2D et modélisation 3D photôréaliste.",
    descriptionEn: "Precise 2D architectural design and photorealistic 3D modeling.",
    icon: "cube",
    featured: false,
  },
  {
    id: "beton-arme",
    title: "Dimensions Béton Armé",
    titleEn: "Reinforced Concrete",
    description:
      "Calcul, dimensionnement et mise en œuvre du béton armé C40/50.",
    descriptionEn: "Calculation, dimensioning and implementation of C40/50 reinforced concrete.",
    icon: "grid-3x3",
    featured: false,
  },
  {
    id: "etudes-techniques",
    title: "Études Techniques",
    titleEn: "Technical Studies",
    description: "Étude de sol, étude structurelle, étude thermique et acoustique.",
    descriptionEn: "Soil study, structural study, thermal and acoustic study.",
    icon: "file-text",
    featured: false,
  },
  {
    id: "genie-civil",
    title: "Génie Civil Complet",
    titleEn: "Full Civil Engineering",
    description:
      "Routes, ouvrages d'art, VRD et aménagements urbains.",
    descriptionEn: "Roads, bridges, utilities and urban development.",
    icon: "milestone",
    featured: false,
  },
  {
    id: "suivi-chantier",
    title: "Suivi de Chantier",
    titleEn: "Site Supervision",
    description: "Direction et contrôle de travaux, rapports hebdomadaires, respect des délais.",
    descriptionEn: "Works management, weekly reports, schedule compliance.",
    icon: "clipboard-check",
    featured: false,
  },
] as const;

export const PROJECTS = [
  {
    id: "p1",
    title: "Villa Moderne Les Alizés",
    type: "Villa",
    location: "Saly Portudal, Sénégal",
    year: "2023",
    image: "/images/project-villa.jpg",
    imageBefore: "/images/blueprint.jpg",
    imageAfter: "/images/project-villa.jpg",
  },
  {
    id: "p2",
    title: "Complexe Résidentiel Baobab",
    type: "Gros Œuvres",
    location: "Almadies, Dakar",
    year: "2024",
    image: "/images/project-construction.jpg",
    imageBefore: null,
    imageAfter: null,
  },
  {
    id: "p3",
    title: "Rénovation Maison Coloniale",
    type: "Rénovation",
    location: "Île de Gorée, Dakar",
    year: "2022",
    image: "/images/project-renovation.jpg",
    imageBefore: null,
    imageAfter: null,
  },
] as const;


export const MISSION_POINTS = [
  {
    title: "Expertise Locale",
    titleEn: "Local Expertise",
    description: "Une connaissance approfondie du terrain dakarois et des matériaux disponibles en Afrique de l'Ouest.",
    icon: "map-pin",
  },
  {
    title: "Qualité Certifiée",
    titleEn: "Certified Quality",
    description: "Béton armé C40/50, matériaux sélectionnés, processus de contrôle rigoureux à chaque étape.",
    icon: "shield-check",
  },
  {
    title: "Suivi Transparent",
    titleEn: "Transparent Tracking",
    description: "Rapports de chantier réguliers, accès aux photos en temps réel et communication directe avec notre équipe.",
    icon: "eye",
  },
] as const;

export const DEVIS_PROJECT_TYPES = [
  { value: "villa", label: "Villa / Maison individuelle", labelEn: "Villa / Individual home" },
  { value: "immeuble", label: "Immeuble / Bâtiment", labelEn: "Building / Block" },
  { value: "renovation", label: "Rénovation", labelEn: "Renovation" },
  { value: "gros-oeuvre", label: "Gros Œuvre", labelEn: "Structural works" },
  { value: "autre", label: "Autre projet", labelEn: "Other project" },
] as const;
