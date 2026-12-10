// src/data/projects.js
// `images` may be omitted: the card then shows a text placeholder.
// `demo` is the live site, `demoLabel` its button text, `github` the public repo,
// `status` an optional badge such as "In development".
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
      "AI nutrition and fitness app: meal analysis, barcode scanning, recipes, workouts and coaching, built around the food people actually eat.",
    images: [NutriAIImg],
    tags: ["TanStack Start", "React 19", "TypeScript", "Supabase", "Gemini API", "PWA", "Capacitor"],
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
    status: "In development",
  },
  {
    id: 11,
    title: "Signalroom",
    description:
      "An AI-assisted personal frontend demonstration for a fictional client review product. The responsive landing page pairs original design frames with a Next.js implementation and an illustrative review board.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive frontend"],
    status: "Personal demonstration",
    demo: "https://web864.github.io/Portfolio-Website/signalroom.html",
    demoLabel: "View demo",
  },
  {
    id: 4,
    title: "Little Genius Adventure",
    description:
      "Interactive learning platform for kids with engaging content and activities, focused on usability and performance.",
    images: [LittleGeniusImg],
    tags: ["Vite", "Node.js", "PostgreSQL"],
    status: "In development",
    demo: "https://little-genius-adventure-2213to.v2.appdeploy.ai",
    demoLabel: "Live",
    github: "https://github.com/Web864/Little-genius",
  },
  {
    id: 5,
    title: "Small Business Command Center",
    description:
      "Web app for managing products, orders, customers, expenses and pricing, with a simple business dashboard.",
    tags: ["React", "Laravel", "PostgreSQL"],
    status: "In development",
    demo: "https://small-businessCommand-center-1enijh.v2.appdeploy.ai/#Customers",
    demoLabel: "Live",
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
