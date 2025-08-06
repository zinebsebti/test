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
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my expertise in business process automation and digital transformation`,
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
    title: "Introduction",
    description: (
      <>
        Zineb is a Casablanca-based business process automation specialist with expertise in transforming traditional business workflows into intelligent, automated solutions. Her work focuses on digital transformation, OCR technology, and workflow optimization across various industries including banking, healthcare, and legal sectors.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Digital Data Service",
        timeframe: "2022 - Present",
        role: "Senior Business Process Automation Specialist",
        achievements: [
          <>
            Implemented intelligent OCR solutions across banking sector, reducing document processing time by 95% and achieving 99.9% accuracy rates for KYC and contract processing.
          </>,
          <>
            Developed automated workflow systems for healthcare institutions, enabling 24/7 medical document processing and seamless HIS integration with complete patient portal access.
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
      {
        company: "MarocDigital Initiative",
        timeframe: "2020 - 2022",
        role: "Digital Transformation Consultant",
        achievements: [
          <>
            Led digital transformation projects for legal sector, implementing automated contract analysis and compliance verification systems that streamlined case management processes.
          </>,
          <>
            Designed and deployed multi-sector workflow solutions serving education, finance, and healthcare industries, contributing to Morocco's digital transformation goals.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "École Nationale des Sciences Appliquées (ENSA)",
        description: <>Studied business intelligence and data analytics with specialization in process automation.</>,
      },
      {
        name: "Morocco Digital Transformation Institute",
        description: <>Advanced certification in OCR technology, workflow automation, and multi-sector digital solutions.</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Intelligent OCR & Document Processing",
        description: <>Expert in multi-language OCR systems with 99.9% precision for banking, healthcare, and legal document automation.</>,
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-02.jpg",
            alt: "OCR Processing System",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Document Automation",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Workflow Automation & AI Integration",
        description: <>Building intelligent workflow systems with seamless integration across Core Banking, HIS, and Case Management platforms.</>,
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Workflow Automation System",
            width: 16,
            height: 9,
          },
        ],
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
