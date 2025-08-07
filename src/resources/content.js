import { Logo } from "@once-ui-system/core";

const person = {
  firstName: "Digital Data",
  lastName: "Service",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Solutions d'Automatisation des Processus Métier",
  avatar: "/images/dds-logo.png", // DDS Company logo
  email: "contact@digitaldataservice.ma",
  languages: ["French", "English", "Arabic"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter = {
  display: true,
  title: <>Restez Informé des Dernières Innovations</>,
  description: (
    <>
      Recevez nos insights sur l'automatisation des processus métier, les stratégies de transformation numérique, et 
      les solutions de workflow innovantes pour les entreprises modernes.
    </>
  ),
};

const social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/once-ui-system/nextjs-starter",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/company/once-ui/",
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@once_ui",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name} | Solutions d'Automatisation`,
  description: `Solutions spécialisées en automatisation des processus métier et transformation numérique`,
  headline: <>Booster votre carrière, digitaliser votre entreprise</>,
  featured: {
    display: true,
    title: <>#MarocDigital2030</>,
    href: "/work/automate-design-handovers-with-a-figma-to-code-pipeline",
  },
  subline: (
    <>
      Rejoignez l'élan #MarocDigital2030 avec un partenaire technologique de confiance pour automatiser vos
      <br /> processus métier et transformer votre entreprise.
    </>
  ),
};

const about = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Notre Histoire",
    description: (
      <>
        Digital Data Service est née de la vision d'entrepreneurs marocains passionnés par la technologie et déterminés à contribuer à la transformation numérique du pays.

Fondée en 2023, notre startup s'est rapidement imposée comme un acteur innovant dans l'écosystème numérique marocain, en proposant des solutions intégrées qui répondent aux défis spécifiques des entreprises locales.

Notre approche unique consiste à unifier plusieurs technologies et services en une solution cohérente et accessible, permettant ainsi aux organisations de toutes tailles de bénéficier des avantages de la transformation numérique.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Nos Valeurs",
    experiences: [
      {
        company: "Innovation",
        role: "Nous repoussons constamment les limites technologiques pour offrir des solutions avant-gardistes.",
        achievements: [
          <>
            Notre équipe de recherche et développement travaille en permanence sur les dernières technologies pour anticiper les besoins futurs de nos clients.
          </>,
        ],
      },
      {
        company: "Inclusion numérique",
        role: "Rendre le digital accessible à tous, sans distinction de taille d'entreprise ou de secteur.",
        achievements: [
          <>
    Nous croyons que chaque organisation, quelle que soit sa taille, mérite d'avoir accès aux meilleures technologies pour se développer.          </>,
        ],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Notre Mission",
    institutions: [
      {
        name: "Digital Data Service",
        description: <>est une startup marocaine innovante qui offre une solution intégrée de services numériques adaptés à l'écosystème local. Nous unifions plusieurs solutions en un seul service cohérent et accessible, permettant aux entreprises de toutes tailles de bénéficier d'une transformation numérique complète et personnalisée.</>,
      },
    ],
  },
  work: {
    display: true, // set to false to hide this section
    title: "Notre Culture d'Entreprise",
    experiences: [
      {
        company: "Un environnement de travail inspirant",
        role: "Collaboration et partage",
        achievements: [
          <>
            Nous favorisons un environnement où chacun peut partager ses idées et contribuer à l'innovation collective.
          </>,
        ],
        role: "Formation continue",
        achievements: [
          <>
            Nous investissons dans le développement professionnel de nos équipes pour rester à la pointe de la technologie.
          </>,
        ],
        role: "Équilibre vie professionnelle",
        achievements: [
          <>
            Nous croyons qu'un bon équilibre entre vie professionnelle et personnelle est essentiel à la créativité.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/cover-01.jpg",
            alt: "Business Automation Project",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Notre Mission",
    institutions: [
      {
        name: "Digital Data Service",
        description: <>est une startup marocaine innovante qui offre une solution intégrée de services numériques adaptés à l'écosystème local. Nous unifions plusieurs solutions en un seul service cohérent et accessible, permettant aux entreprises de toutes tailles de bénéficier d'une transformation numérique complète et personnalisée.</>,
      },
    ],
  },
};

const blog = {
  path: "/blog",
  label: "Vision",
  title: "Writing about automation and digital transformation...",
  description: `Read what ${person.name} has been up to recently - insights on business process automation, workflow optimization, and digital transformation strategies`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work = {
  path: "/work",
  label: "Projets",
  title: `Automation Projects – ${person.name}`,
  description: `Business process automation and digital transformation projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
