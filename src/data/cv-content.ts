export interface Project {
  title: string;
  description: string[];
  technologies: string[];
  link?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface CVData {
  name: string;
  profileImage: string;
  location: string;
  contact: {
    whatsapp: string;
    email: string;
    github: string;
    portfolio: string;
    linkedin: string;
  };
  summary: string;
  technicalSkills: SkillCategory[];
  projects: Project[];
  education: {
    institution: string;
    degree: string;
    period: string;
  }[];
  softSkills: string[];
  languages: string[];
  careerObjective: string;
}

export const cvData: CVData = {
  name: "MUHAMMAD TARIQ ASGHAR",
  profileImage: "/profile.jpg",
  location: "Karachi, Pakistan",
  contact: {
    whatsapp: "0340-2053859",
    email: "tariqasghar761@gmail.com",
    github: "https://github.com/tariq765",
    portfolio: "https://my-portfolio-iuvl.vercel.app",
    linkedin: "https://www.linkedin.com/in/tariq-asghar-229331364/",
  },
  summary: "Passionate and motivated Full Stack Web Developer with hands-on experience in building modern web applications using Next.js, TypeScript, Tailwind CSS, Python, FastAPI, PostgreSQL, Neon, Qdrant, MongoDB, and AI technologies. Currently pursuing advanced studies in Web Development, Artificial Intelligence, and Metaverse through the Governor Sindh IT Initiative. Skilled in developing responsive user interfaces, REST APIs, database integration, authentication systems, cloud deployment, and AI-powered applications. Seeking an opportunity to contribute to innovative software development projects while continuously expanding technical expertise.",
  technicalSkills: [
    {
      category: "Frontend Development",
      skills: ["HTML5", "CSS3", "Tailwind CSS", "TypeScript", "Next.js", "Responsive Web Design"],
    },
    {
      category: "Backend Development",
      skills: ["Python", "FastAPI", "REST API Development", "Authentication & Authorization", "Server-Side Development"],
    },
    {
      category: "Databases",
      skills: ["PostgreSQL", "Neon (Serverless PostgreSQL)", "MongoDB", "Qdrant (Vector Database)", "Sanity CMS"],
    },
    {
      category: "Tools & Platforms",
      skills: ["Git & GitHub", "Docker", "Postman", "VS Code", "Vercel", "Railway", "Render", "Hugging Face"],
    },
    {
      category: "Artificial Intelligence",
      skills: ["OpenAI API Integration", "Agentic AI SDK", "AI Application Development", "AI-Powered Assistants", "Prompt Engineering"],
    },
  ],
  projects: [
    {
      title: "Full Stack E-Commerce Website",
      description: [
        "Developed a complete e-commerce platform using Next.js, TypeScript, and Tailwind CSS.",
        "Integrated product management through Sanity CMS.",
        "Connected frontend with backend APIs and database systems.",
        "Implemented user authentication and cloud deployment.",
        "Optimized performance and responsive user experience.",
      ],
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS"],
    },
    {
      title: "Smart AI Task Assistant",
      description: [
        "Built an AI-powered task assistant using Next.js and FastAPI.",
        "Integrated AI SDK and OpenAI technologies.",
        "Developed frontend and backend architecture.",
        "Implemented intelligent task processing and automation features.",
      ],
      technologies: ["Next.js", "FastAPI", "OpenAI SDK", "Tailwind CSS"],
    },
    {
      title: "Personal Portfolio Website",
      description: [
        "Designed and developed a professional portfolio website.",
        "Showcased projects, technical skills, and achievements.",
        "Built using Next.js, TypeScript, and Tailwind CSS.",
        "Deployed on Vercel for global accessibility.",
      ],
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    },
  ],
  education: [
    {
      institution: "Governor Sindh IT Initiative",
      degree: "Web Development, Artificial Intelligence & Metaverse",
      period: "(Currently Enrolled)",
    },
    {
      institution: "Intermediate",
      degree: "Completed in 2007",
      period: "2007",
    },
  ],
  softSkills: [
    "Problem Solving",
    "Critical Thinking",
    "Team Collaboration",
    "Communication Skills",
    "Time Management",
    "Continuous Learning",
    "Attention to Detail",
    "Adaptability",
  ],
  languages: ["Urdu (Native)", "English (Intermediate)"],
  careerObjective: "To secure a position as a Frontend Developer, Full Stack Developer, or Software Developer where I can apply my web development and AI skills to build innovative digital solutions, contribute to organizational success, and continue growing as a technology professional.",
};
