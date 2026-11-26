import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    git,
    docker,
    typescript,
    vite,
    vitest,
    python,
    sqlite,
    scorm,
    upwork,
    mql,
    EC,
    SP,
    IMS,
    PW,
    threejs,
    express,
    mui,
    mudirr,
    DI
  } from "../assets";
  
  export const navLinks = [
    {
      id: "about",
      title: "About",
    },
    {
      id: "work",
      title: "Work",
    },
    {
      id: "contact",
      title: "Contact",
    },
  ];
  
  const services = [
    {
      title: "E-Learning Engineer",
      description: "15+ interactive SCORM modules in React & TypeScript for global tech companies",
      icon: creator,
    },
    {
      title: "AI Product Developer",
      description: "LLM chat, learning-analytics dashboards and AI-assisted data import, end to end",
      icon: backend,
    },
    {
      title: "Accessibility Specialist",
      description: "WCAG audits and accessible UIs for a global technology company and German public-sector clients",
      icon: mobile,
    },
    {
      title: "Full-Stack Developer",
      description: "React, Node.js & Docker apps, shared component libraries, CI/CD and automated testing",
      icon: web,
    },
  ];
  
  const technologies = [
    {
      name: "HTML 5",
      icon: html,
    },
    {
      name: "CSS 3",
      icon: css,
    },
    {
      name: "JavaScript",
      icon: javascript,
    },
    {
      name: "MongoDB",
      icon: mongodb,
    },
    {
      name: "Express JS",
      icon: express,
    },
    {
      name: "React JS",
      icon: reactjs,
    },
    {
      name: "Node JS",
      icon: nodejs,
    },
    {
      name: "Material UI",
      icon: mui,
    },
    {
      name: "Redux Toolkit",
      icon: redux,
    },
    {
      name: "Tailwind CSS",
      icon: tailwind,
    },
    {
      name: "Three JS",
      icon: threejs,
    },
    {
      name: "git",
      icon: git,
    },
    {
      name: "docker",
      icon: docker,
    },
    {
      name: "typescript",
      icon: typescript,
    },
    {
      name: "python",
      icon: python,
    },
    {
      name: "Vite",
      icon: vite
    },
    {
      name: "Vitest",
      icon: vitest
    },
    {
      name: "SQLite",
      icon: sqlite
    },
    {
      name: "SCORM",
      icon: scorm
    }
  ];
  
  const experiences = [
    {
      title: "Article Writer",
      company_name: "UpWork",
      icon: upwork,
      iconBg: "#E6DEDD",
      date: "2020 - 2023",
      points: [
        "Writing well-researched articles on various topics including technology, business, and finance.",
        "Worked under tight deadlines and delivered high-quality work.",
        "Communicating with clients to understand their needs and following their guidelines.",
        "Editing and proofreading articles to ensure they are free of errors.",
      ],
    },
    {
      title: "SEO/Wordpress Manager",
      company_name: "UpWork",
      icon: upwork,
      iconBg: "#E6DEDD",
      date: "2022 - 2023",
      points: [
        "Optimizing websites to increase organic traffic and improve search engine rankings.",
        "Conducting keyword research and developing content strategies to increase rankings on all major search networks.",
        "Uploading content to WordPress and other content management systems.",
        "Monitoring and analyzing website performance metrics and taking steps to improve them.",
      ],
    },
    {
      title: "Associate Software Engineer",
      company_name: "MQL Development",
      icon: mql,
      iconBg: "#E6DEDD",
      date: "2023 - 2024",
      points: [
        "Developing and maintaining web applications using MERN stack and other related technologies.",
        "Developing and maintaining desktop applications using C# (.NET) and other related technologies.",
        "Integrating MT4 and MT5 with external APIs and desktop applications to perform automated trading.",
        "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      ],
    },
    {
      title: "Full-Stack Developer",
      company_name: "Mudirr",
      icon: mudirr,
      iconBg: "#E6DEDD",
      date: "2024 - 2024",
      points: [
        "Developing and maintaining various startups using MERN stack and other related technologies.",
        "Deploying and maintaining web applications on AWS and other cloud platforms.",
        "Creating containerized applications using Docker.",
      ],
    },
        {
      title: "Software Engineer",
      company_name: "Didactic Innovations",
      icon: DI,
      iconBg: "#E6DEDD",
      date: "2024 - present",
      points: [
        "Developed interactive e-learning applications with React and TypeScript for corporate clients including multiple global technology companies. The work covers more than 15 modules, packaged as SCORM for delivery through a Learning Management System (LMS).",
        "Built AI-powered products end to end, including the frontend of a learning-analytics platform (LAS) with LLM chat, interactive dashboards (Vega-Lite, ECharts) and an AI-assisted data-import wizard, working alongside a Python/FastAPI and LangChain backend.",
        "Delivered accessible (WCAG) interfaces for corporate clients and German public-sector clients. This included accessibility audits and stakeholder reports for the a global technology company modules, keyboard and screen-reader support, and automated accessibility testing with axe-core and Playwright.",
        "Extended and maintained a shared React/MUI component library used across the company's COLORS learning apps, adding configurable component variants, accessibility fixes and test coverage, and resolving SonarQube and CI issues.",
        "Contributed to full-stack internal tools such as an intern management hub (React frontend, Node.js backend, Docker deployment). I also wrote API contracts and technical documentation for the frontend–backend boundary.",
        "Worked in Agile, ticket-driven teams using GitLab CI/CD, code review, automated testing (Vitest, React Testing Library, Playwright) and AI-assisted development tools, collaborating with designers, project managers and backend developers.",
      ],
    },
  ];
  
  const testimonials = [
    {
      testimonial:
        "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
      name: "Sara Lee",
      designation: "CFO",
      company: "Acme Co",
      image: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
      testimonial:
        "I've never met a web developer who truly cares about their clients' success like Rick does.",
      name: "Chris Brown",
      designation: "COO",
      company: "DEF Corp",
      image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
      testimonial:
        "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
      name: "Lisa Wang",
      designation: "CTO",
      company: "456 Enterprises",
      image: "https://randomuser.me/api/portraits/women/6.jpg",
    },
  ];
  
  const projects = [
    {
      name: "Express Charity",
      description:
        "My bachelor's final year project (FYP): an online charity management platform for a UK-based NGO organization (Global Reach). Highly focused on data visualization (graphs, data grids, custom cards, etc.), with modules on user management, beneficiary verification, real-time-chat, and donation trails.",
      tags: [
        {
          name: "MERN",
          color: "green-text-gradient",
        },
        {
          name: "MUI",
          color: "blue-text-gradient",
        },
        {
          name: "Nivo Rocks",
          color: "pink-text-gradient",
        },
      ],
      image: EC,
      source_code_link: "https://github.com/Aownichan/Express-Charity",
      live_link: "https://express-charity.vercel.app",
    },
    {
      name: "SteamPunk",
      description:
        "My first web development project during my bachelor's: a frontend focused digital game store. Contains pages with moving backgrounds, animated buttons, and imbedded video trailers. Backend focuses on user management (login/signup), and an admin portal to manage registered users.",
      tags: [
        {
          name: "HTML 5",
          color: "orange-text-gradient",
        },
        {
          name: "CSS",
          color: "blue-text-gradient",
        },
        {
          name: "Laravel",
          color: "red-text-gradient",
        },
      ],
      image: SP,
      source_code_link: "https://github.com/Aownichan/SteamPunk-project",
      live_link: "https://steampunk-project.onrender.com",
    },
    {
      name: "IMS (Inventory Management System)",
      description:
        "A course project during my bachelor's: a beautiful desktop application for managing inventory and performing CRUD operations. Contains modules for managing products and product details (quantity, price), generating sales receipt, and a buyers portal.",
      tags: [
        {
          name: "C#",
          color: "tertiary-text-gradient",
        },
        {
          name: ".NET",
          color: "purple-text-gradient",
        },
        {
          name: "MySQL",
          color: "blue-text-gradient",
        },
      ],
      image: IMS,
      source_code_link: "https://github.com/Aownichan/InventoryManagementSystem",
    },
    {
      name: "3D Portfolio Website",
      description:
        "Do I really need to explain this one? 😝",
      tags: [
        {
          name: "ReactJS",
          color: "blue-text-gradient",
        },
        {
          name: "ThreeJS",
          color: "black-text-gradient",
        },
        {
          name: "TailwindCSS",
          color: "green-text-gradient",
        },
      ],
      image: PW,
      source_code_link: "https://github.com/Aownichan/3D-Portfolio-Website",
      // Add `live_link: "https://..."` to any project to show a "View live demo" button
      // (e.g. once it's deployed on Vercel). Projects without one just show the GitHub button.
    },
  ];
  
  export { services, technologies, experiences, testimonials, projects };