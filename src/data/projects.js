// src/data/projects.js
// `images` may be omitted: the card then shows a text placeholder.
// `demo` is the live site, `demoLabel` its button text, `github` the public repo.
import ProspectAIImg from "../Images/ProspectAI.jpg";
import NutriAIImg from "../Images/NutriAI.jpg";
import ContenvraImg from "../Images/Contenvra.png";
import LittleGeniusImg from "../Images/LittleGenius.png";
import EstateImg from "../Images/Estate.jpg";

const projects = [
  {
    id: 1,
    title: "ProspectAI",
    description:
      "Website audit tool for client prospecting: audits a prospect's website, scores the sales opportunity with transparent rules and drafts a pitch from the evidence.",
    images: [ProspectAIImg],
    tags: ["Web app", "AI", "Website audit"],
    demo: "https://prospectai-umber.vercel.app/",
    demoLabel: "Live",
    github: "https://github.com/Web864/prospectai",
  },
  {
    id: 2,
    title: "NutriAI",
    description:
      "AI meal planner, calorie tracker and fitness coach built around the food people actually eat, with meal analysis from text or a photo.",
    images: [NutriAIImg],
    tags: ["React", "TypeScript", "Supabase"],
    demo: "https://nutriai-cyan.vercel.app/",
    demoLabel: "Live",
    github: "https://github.com/Web864/Nuterai",
  },
  {
    id: 3,
    title: "Contenvra",
    description:
      "AI content workspace with a five-step Content Studio, video storyboards and structured visuals. The image shows the approved Creative Studio design; video production and publishing are simulated.",
    images: [ContenvraImg],
    tags: ["Next.js", "PostgreSQL", "Better Auth"],
  },
  {
    id: 4,
    title: "Little Genius Adventure",
    description:
      "Preschool learning app for young children and schools, with a friendly guide character, parent area and a PostgreSQL-backed API.",
    images: [LittleGeniusImg],
    tags: ["Vite", "Node.js", "PostgreSQL"],
    github: "https://github.com/Web864/Little-genius",
  },
  {
    id: 5,
    title: "Small Business Command Center",
    description:
      "Application for managing small-business operations: orders, products, customers, expenses and pricing.",
    tags: ["React", "Laravel", "PostgreSQL"],
    github: "https://github.com/Web864/Small-Business-Command-Center",
  },
  {
    id: 6,
    title: "CoParent Expense Manager",
    description:
      "Shared expense manager for two co-parents, with workspaces, invitations and account security features.",
    tags: ["Node.js", "PostgreSQL"],
    github: "https://github.com/Web864/Co-Parent-Expense-Manager",
  },
  {
    id: 7,
    title: "WeatherNow",
    description: "Weather web app built with React, Vite and Tailwind CSS.",
    tags: ["React", "Vite", "Tailwind CSS"],
    github: "https://github.com/Web864/weathernow-app",
  },
  {
    id: 8,
    title: "Remote Ready",
    description: "Web app built with React, Vite and Tailwind CSS.",
    tags: ["React", "Vite", "Tailwind CSS"],
    github: "https://github.com/Web864/remote-ready",
  },
  {
    id: 9,
    title: "E-commerce with React",
    description: "E-commerce project built in React, including an admin panel.",
    tags: ["React"],
    github: "https://github.com/Web864/Ecommerce-with-React-js",
  },
  {
    id: 10,
    title: "Estate",
    description: "Real estate business landing page built with HTML and CSS.",
    images: [EstateImg],
    tags: ["HTML", "CSS"],
    github: "https://github.com/Web864/Estate",
  },
];

export default projects;
