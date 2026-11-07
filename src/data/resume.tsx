import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

const startDate = new Date('2022-10-01');
const currentDate = new Date();
const years = Math.floor((currentDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25));

export const DATA = {
  name: "Kathleen Jogno",
  initials: "KJ",
  url: "https://redkath.github.io/portfolio/",
  location: "Tanauan, Batangas, Philippines",
  locationLink: "https://maps.app.goo.gl/yGKsAUBBTd7cT2U67",
  description:
    "Full-Stack Software Developer, bookworm, and an astronomy nerd. When I'm not building apps, I'm hanging out with my cat and exploring the cosmos.",
  summary:
    `I've spent ${years}+ years building web apps as a Full-Stack Software Developer, using Python and JavaScript. With a background in Computer Engineering and a major in Data Science, I'm equally at home coding and crunching numbers.

I use Claude Code daily and treat AI-generated code as a draft, not a finished product. I built custom Claude Code skills (\`/map\`, \`/trace\`, \`/critique\`) that make me map the system, trace the logic, and critique generated code before I accept it. I verify by reading every diff, testing against real inputs and edge cases, and checking behavior in the running app.`,
  avatarUrl: "me.png",
  skills: [
    "Accessibility Testing (axe)",
    "AWS Lambda",
    "AWS EC2",
    "AWS DynamoDB",
    "Alpaca API",
    "Bitbucket",
    "C++",
    "Claude Code",
    "Django",
    "Docker",
    "End-to-End Testing",
    "Express.js",
    "FastAPI",
    "Flask",
    "FreeSWITCH",
    "Google Ads API",
    "Google Analytics API",
    "Git",
    "GitHub",
    "GitHub Actions (CI)",
    "jQuery",
    "Koa.js",
    "LibreChat",
    "Linux OS",
    "MCP",
    "MySQL",
    "MyPy",
    "Neo4j",
    "Next.js",
    "Nginx",
    "Node.js",
    "PHP",
    "Playwright",
    "Preact",
    "Python",
    "PostgreSQL",
    "Prisma",
    "React",
    "React Hook Form",
    "REST API",
    "Semantic HTML5",
    "SQL Server",
    "SSH",
    "Stripe API",
    "TypeScript",
    "Tailwind CSS",
    "TanStack Table",
    "Trello",
    "Vite",
    "WordPress",
    "Zod"
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    // { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "hello@example.com",
    tel: "+123456789",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/redKath",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/kathleen-jogno/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/redkathh",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:jognokath@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "ITAS Solutions",
      href: "https://itas-solutions.com/",
      badges: ['Full-time'],
      location: "Remote",
      title: "Full-Stack Software Developer",
      logoUrl: "ITAS-LOGO.png",
      start: "May 2026",
      end: "Present",
      description:
        "Build internal web tools and backend services, including a Python admin panel for live network status monitoring and PHP 8.5 call-control integrations with FreeSWITCH over the Event Socket Layer. Develop front-end features in TypeScript, React, and Vite, work with MySQL and SQL Server, and debug authentication, TLS, and connectivity issues across Linux and Windows Server.",
    },
    {
      company: "Inbound Found",
      href: "https://inboundfound.com/",
      badges: ['Full-time'],
      location: "United States - Remote",
      title: "AI Developer",
      logoUrl: "inbound-found-logo.png",
      start: "Feb 2026",
      end: "May 2026",
      description:
        "Delivered AI SaaS pilots for enterprise clients across engineering, evals, QA, and production support.",
    },
    {
      company: "Maptasy Sports",
      href: "https://maptasy.com/",
      badges: ['Full-time'],
      location: "United States - Remote",
      title: "Senior Software Engineer",
      logoUrl: "maptasy-favicon.png",
      start: "2024",
      end: "2026",
      description:
        "Owned most of the engineering for a map-based fantasy sports game, from development and testing to deployment and production support. Built the front end and back end with React.js, Node.js, Express.js, Socket.io, and AWS DynamoDB. Deployed on AWS EC2 with Nginx and configured DynamoDB tables to auto-scale with game traffic. Handled on-call triage and fixes for production bugs.",
    },
    {
      company: "Answerphone of America",
      href: "https://answerphoneofamerica.com/",
      badges: ['Project-based'],
      location: "Remote",
      title: "Full-Stack Software Developer",
      logoUrl: "APOA-LOGO.png",
      start: "2024",
      end: "2025",
      description:
        "Implemented data visualization pages for MVP using Next.js, TailwindCSS, Chakra-UI, Apex Charts and Google Ads + Google Analytics API. Deployed MVP using Digital Ocean, Nginx and Ubuntu server. Built landing page for MVP using Next.js, TailwindCSS, React Bootstrap, and HTML5.",
    },
    {
      company: "Gravitas Messaging Services (ITAS Solutions)",
      badges: ['Full-time'],
      href: "https://itas-solutions.com/",
      location: "Remote",
      title: "Full-Stack Software Developer",
      logoUrl: "ITAS-LOGO.png",
      start: "2023",
      end: "2024",
      description:
        "Implemented custom API endpoints using Python to fetch and display dynamic data on the website, ensuring seamless data integration and real-time updates. Developed custom reusable components using Preact, HTML, CSS, and jQuery, streamlining the creation of dynamic web pages and enhancing the overall user experience across the website. Gravitas was a product under ITAS Solutions and has since been discontinued.",
    },
    {
      company: "Dictel LLC",
      href: "",
      badges: ['Project-based'],
      location: "Remote",
      title: "Software Engineer",
      logoUrl: "",
      start: "2022",
      end: "2023",
      description:
        "Engineered a Python-based trading bot leveraging the Alpaca API for automated trading strategies. Developed a command-line accessible data visualization tool using Python, Pandas, Jupyter Notebook, and MATLAB to create pipeline task charts. Additionally, implemented web scraping solutions to extract, transform, and store structured data as JSON files for further processing. These projects were independently developed, showcasing my ability to execute full-cycle development—from conceptualization to deployment—across different domains like automation, data visualization, and web scraping.",
    },
    {
      company: "NeoDocto Inc.",
      href: "",
      badges: ['Internship'],
      location: "Remote",
      title: "Web Development Intern",
      logoUrl: "neodocto-logo.jpg",
      start: "2022",
      end: "2022",
      description:
        "Engaging in client consultations to analyze and identify their specific requirements for social media and chatbot implementations, while effectively communicating the features and benefits of services to underscore the value proposition of the proposed solutions. Additionally, responsible for maintaining and updating client information in CRM and project management software, as well as actively participating in virtual meetings with expert teams to ensure collaborative alignment on project objectives.",
    }
  ],
  education: [
    {
      school: "Technological Institute of the Philippines - Quezon City",
      href: "https://tip.edu.ph/",
      degree: "Bachelor of Science in Computer Engineering, Major in Data Science - Cum Laude",
      logoUrl: "TIP-LOGO.png",
      start: "2018",
      end: "2022",
    },
  ],
  projects: [
    {
      title: "PH Energy Rates: Open Electricity Price Data",
      href: "https://github.com/redKath/ph-energy-rates",
      dates: "November 2026 - current",
      active: true,
      description:
        "Prototype open dataset of Philippine electricity rates per kWh by utility and month, built as a proposal for the BetterGovPH Fellowship Energy challenge. Collects rates from three utilities in three source formats (a web table, a text PDF, and scanned PDFs read with OCR) and stores 134 monthly rates, each with its source URL, fetch time, and SHA-256. Cross-checks reject misread values: components must add up to the printed total, and a month-over-month jump above 30% is flagged for review. Served through a documented FastAPI REST API with CSV and JSON exports. Covered by 111 automated tests, with mypy, ruff, and GitHub Actions. Runs locally; not deployed. Built with Claude Code.",
      technologies: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "SQLAlchemy",
        "Alembic",
        "Docker",
        "pytest",
        "MyPy",
        "GitHub Actions",
        "Claude Code",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/redKath/ph-energy-rates",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "ph-energy-rates-website.png",
      video: ""
    },
    {
      title: "AeroTrack - Live Flight Tracking",
      href: "https://aerotrack-9z4c.vercel.app/",
      dates: "November 2025 - current",
      active: true,
      description:
        "Real-time flight tracking web app with interactive maps. Built with React, TypeScript, Socket.IO & OpenSky Network API. Features live aircraft positions, detailed flight info, and mobile-responsive design. Built with Claude Code. I reviewed every diff, tested against live OpenSky data and edge cases, and fixed issues the generated code missed, such as outdated OpenSky API endpoints and query parameters, which I checked against the current API docs and corrected. Live data depends on the OpenSky Network API, which may limit requests from cloud-hosted servers, so flights may not always appear on the live demo.",
      technologies: [
        "React.js",
        "Typescript",
        "Express.js",
        "Render",
        "Node.js",
        "Vercel",
        "Socket.io",
        "TailwindCSS",
        "OpenSky Network API",
        "Leaflet.js",
        "Claude Code",
      ],
      links: [
        {
          type: "Website",
          href: "https://aerotrack-9z4c.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/redKath/aerotrack",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "aerotrack-website.png",
      video: ""
    },
    {
      title: "Onboarding Form: Multi-Step Wizard",
      href: "https://onboarding-form-eight-chi.vercel.app/",
      dates: "October 2026",
      active: true,
      description:
        "Multi-step employee onboarding form built with Next.js (App Router), TypeScript, and Tailwind. Each step is validated with Zod and react-hook-form, with conditional fields, saved progress, and a review step. Covered by 78 Playwright end-to-end tests across desktop Chromium, WebKit, and a mobile viewport, including validation boundaries, persistence, keyboard-only navigation, and axe accessibility scans, run on every PR with GitHub Actions. The suite caught a real bug (hidden conditional fields keeping stale validation errors), which I fixed in a follow-up PR.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Zod",
        "React Hook Form",
        "Vercel",
        "Playwright",
        "axe-core",
        "GitHub Actions",
      ],
      links: [
        {
          type: "Website",
          href: "https://onboarding-form-eight-chi.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/redKath/onboarding-form",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Tests",
          href: "https://github.com/redKath/onboarding-form/tree/main/tests",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "onboarding-form-website.png",
      video: ""
    },
    {
      title: "Records Dashboard: Internal Data Table",
      href: "https://records-dashboard-phi.vercel.app/",
      dates: "October 2026",
      active: true,
      description:
        "Internal employee records dashboard with sortable, searchable, filterable data tables and pagination, built on TanStack Table and mock JSON. Includes a detail drawer, add/edit/delete with Zod validation, and a card layout on mobile. Built using a branch-and-PR workflow with Vercel previews.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "TanStack Table",
        "Zod",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://records-dashboard-phi.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/redKath/records-dashboard",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "records-dashboard-website.png",
      video: ""
    },
    {
      title: "Maptasy (Map-based Fantasy Sports Game)",
      href: "https://maptasy.com/",
      dates: "October 2024 - January 2026",
      active: true,
      description:
        "Maptasy is a brainchild of fantasy-sports enthusiasts who love geography. I handled most of the engineering, from development and testing to deployment and production support. Using Socket.io and Node.js, the players were able to play the game seamlessly. The game has a modern look and feel thanks to React.js and TailwindCSS. It was deployed using AWS EC2 and AWS DynamoDB. It was fun building this app as I also get to dive into the world of Fantasy Sports.",
      technologies: [
        "AWS DynamoDB",
        "AWS EC2",
        "Express.js",
        "Nginx",
        "Node.js",
        "React.js",
        "Socket.io",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://maptasy.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "maptasy-website.png",
      video: ""
    },
    // {
    //   title: "Clickbacks App",
    //   href: "https://app.clickbacks.co/",
    //   dates: "June 2024 - current",
    //   active: true,
    //   description:
    //     "Clickbacks allows users to track the performance of their ads and detect if there are bot/fraud activities. Users are also able to export reports and potentially contest those invalid clicks for monetary credit. It was built on top of Google Ads API, Google Analytics API and Next.js. Database interaction was performed using Prisma ORM for MySQL",
    //   technologies: [
    //     "Google Ads API",
    //     "Google Analytics API",
    //     "Stripe API",
    //     "Next.js",
    //     "Nginx",
    //     "Prisma",
    //     "MySQL",
    //     "React.js",
    //     "TailwindCSS",
    //   ],
    //   links: [
    //     {
    //       type: "Website",
    //       href: "https://app.clickbacks.co/",
    //       icon: <Icons.globe className="size-3" />,
    //     },
    //   ],
    //   image: "clickbacks.png",
    //   video: ""
    // },
    // {
    //   title: "Clickbacks Front-end App",
    //   href: "https://clickbacks.co/",
    //   dates: "June 2024 - current",
    //   active: true,
    //   description:
    //     "This is the marketing website for the Clickbacks App. This serves as the landing page that provides users with essential information to understand how the app works, how they can send inquiries or feedback, what are the features, how it can help them manage their ads better, etc. This is built using Next.js, React.js, and TailwindCSS.",
    //   technologies: [
    //     "Next.js",
    //     "Nginx",
    //     "React.js",
    //     "TailwindCSS",
    //   ],
    //   links: [
    //     {
    //       type: "Website",
    //       href: "https://clickbacks.co/",
    //       icon: <Icons.globe className="size-3" />,
    //     },
    //   ],
    //   image: "clickbacks-frontend.png",
    //   video: ""
    // },
    {
      title: "Plucky Words (Wordpress Blog Site)",
      href: "https://norasavir.com/",
      dates: "January 2023 - December 2023",
      active: true,
      description:
        "I created NoraSavir.com as a beautifully designed website to reflect my client's love for travel and poetry. Using WordPress, I crafted a modern aesthetic with a harmonious color palette and intuitive layout, ensuring a seamless user experience. The site features the **Astra Theme** for a responsive design and includes custom graphics made with **Canva**. Additionally, the **TranslatePress Plugin** allows for multilingual support, making the content accessible to a wider audience.",
      technologies: [
        "Wordpress",
        "Canva",
        "Astra Theme",
        "TranslatePress Plugin"
      ],
      links: [
        {
          type: "Website",
          href: "https://norasavir.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "plucky-words-wordpress-blog.png",
      video: ""
    },
    {
      title: "Hair Salon Website",
      href: "https://vigeandcosalon.netlify.app/",
      dates: "August 2022",
      active: true,
      description:
        "With the launch of Vige & Co Salon, I created a platform that offers a range of professional hair and beauty services. The salon is dedicated to providing exceptional customer experiences, featuring skilled stylists and a welcoming atmosphere. This site serves as a convenient hub for clients to explore services, book appointments, and stay updated on the latest trends in hair and beauty.",
      technologies: [
        "CSS3",
        "Semantic HTML5",
      ],
      links: [
        {
          type: "Website",
          href: "https://vigeandcosalon.netlify.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/redKath/hair-salon",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "Vige-Co.png",
      video: ""
    },
    {
      title: "Space Rocket with Speedometer",
      href: "https://codepen.io/redkath/full/zYWmvRK",
      dates: "August 2022",
      active: true,
      description:
        "I developed an interactive web experience using Semantic HTML5, CSS3, JavaScript, and Three.js, showcasing a visually engaging 3D environment. The site leverages modern web technologies to provide users with an immersive experience, featuring dynamic graphics and intuitive navigation. It highlights the capabilities of Three.js to create stunning visual effects and enhance user interaction.",
      technologies: [
        'Semantic HTML5', 'CSS3', 'JavaScript', 'Three.js'
        
      ],
      links: [
        {
          type: "Website",
          href: "https://codepen.io/redkath/full/zYWmvRK",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/redKath/speedy-space-rocket",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "Space Rocket with Speedometer.png",
      video: ""
    },
    {
      title: "Django CRUD App",
      href: "",
      dates: "April 2020",
      active: true,
      description:
        "I built a CRUD web application using Bootstrap, Django, Semantic HTML5, Python, and CSS3. This app provides a user-friendly interface for creating, reading, updating, and deleting records, demonstrating the efficiency of Django for backend development. The use of Bootstrap ensures responsive design, while Semantic HTML5 enhances accessibility and SEO. The project is hosted on GitHub for easy collaboration and version control.",
      technologies: [
        "Bootstrap",
        "CSS3",
        "Django",
        "Python",
        "Semantic HTML5",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/cpe-tipqc-community/django-crud-webapp-redKath",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "django-todo-crud.png",
      video: ""
    },
    // {
    //   title: "Django Blog App",
    //   href: "",
    //   dates: "August 2024",
    //   active: true,
    //   description:
    //     "I am currently developing a blog application using Django, which provides a platform for users to create, share, and manage blog posts. The app features user authentication, allowing for personalized experiences, and includes functionalities for creating, editing, and commenting on posts. This project showcases the capabilities of Django for building scalable web applications and is hosted on GitHub for version control and collaboration.",
    //   technologies: [        
    //     "CSS3",
    //     "Django",
    //     "Python",
    //     "Semantic HTML5",
    //   ],
    //   links: [
    //     {
    //       type: "Source",
    //       href: "https://github.com/redKath/django-blog-app",
    //       icon: <Icons.github className="size-3" />,
    //     },
    //   ],
    //   video: "",
    //   image: "",
    // },
  ],
  organizations: [
    {
      title: "PNP ITMS Hackathon (SulyApp)",
      dates: "October 2021",
      location: "3rd Place",
      description:
        "I participated in a hackathon where our team developed an app that can detect criminal activities through CCTV footage. Our innovative project was featured in an article on OneNews, highlighting our efforts to enhance public safety using technology.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-western.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [
        {
          title: "Featured Article",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://www.onenews.ph/articles/tip-students-develop-app-that-can-detect-criminal-activities-through-cctvs"
        }
      ],
    },
    {
      title: "Department Student Council - Computer Engineering",
      dates: "June 2020 - March 2021",
      location: "Secretary",
      description:
        "As a secretary, my responsibilities include maintaining accurate student body files, preparing detailed meeting agendas, representing the student body at school district and civic functions, producing materials for officers and committee chairpersons, and recording and distributing meeting minutes to ensure effective communication and organization.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-western.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "Institute of Computer Engineering - Student Edition",
      dates: "June 2019 - March 2020",
      location: "Secretary",
      description:
        "In my role as a secretary, I manage student body records, create meeting agendas, represent the student body at school district and civic events, prepare documents for officers and committee chairs, and document and distribute meeting minutes to facilitate clear communication and organization.",
      links: [],
      image:
      "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-western.png",
    },
    {
      title: "Math and Physics Department (ACE-Q Club)",
      dates: "June 2019 - March 2020",
      location: "Tutor",
      description:
        "In my role as a tutor, I assess gaps in students' knowledge and comprehension, offering tailored guidance to meet their individual needs. I focus on enhancing their foundational mathematical skills, identifying and addressing misconceptions, and clarifying mathematical concepts to promote a deeper understanding.",
      links: [],
      image:
      "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-western.png",
    },
  ],
} as const;
