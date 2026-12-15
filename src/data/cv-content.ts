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
  summary:
    "Full-Stack & AI Developer building web applications and AI-powered tools with TypeScript, Next.js, Python, and FastAPI. Hands-on project experience includes REST API development, PostgreSQL and vector database integration, authentication, RAG chatbots, LLM integrations, and responsive user interfaces. Comfortable working across frontend and backend layers, connecting services, and deploying applications. Interested in remote opportunities involving business automation, AI assistants, customer-facing tools, and practical software integrations.",
  technicalSkills: [
    {
      category: "Frontend Development",
      skills: ["TypeScript", "Next.js", "React", "HTML5", "CSS3", "Tailwind CSS", "Responsive Web Design"],
    },
    {
      category: "Backend Development",
      skills: ["Python", "FastAPI", "REST API Development", "Authentication & Authorization", "SQLModel"],
    },
    {
      category: "Databases & CMS",
      skills: ["PostgreSQL", "Neon", "MongoDB", "Qdrant Vector Database", "Sanity CMS"],
    },
    {
      category: "AI & Automation",
      skills: ["RAG Chatbots", "LLM API Integration", "AI Assistants", "AI Agents", "Prompt Engineering", "Workflow Automation"],
    },
    {
      category: "Tools & Platforms",
      skills: ["Git & GitHub", "Docker", "Postman", "VS Code", "Vercel", "Hugging Face", "Render"],
    },
  ],
  projects: [
    {
      title: "AI Career Copilot",
      description: [
        "Built an AI-powered career application with resume-to-job matching and a weighted relevance score.",
        "Implemented skill-gap analysis, recruiter-focused resume bullet suggestions, and multi-tone cover letter generation.",
        "Developed an interactive mock interview flow with feedback and a final readiness report.",
        "Designed a full-stack architecture with a pluggable LLM provider layer and structured response validation.",
      ],
      technologies: ["Next.js", "TypeScript", "Python", "FastAPI", "Neon PostgreSQL", "LLM Integrations"],
      link: "https://ai-career-copilot-five-sigma.vercel.app",
    },
    {
      title: "Physical AI RAG Chatbot",
      description: [
        "Built a retrieval-augmented chatbot for a Physical AI and humanoid robotics learning resource.",
        "Developed a FastAPI backend using Qdrant vector search and FastEmbed embeddings.",
        "Integrated a Groq-hosted language model to generate responses grounded in retrieved content.",
        "Connected the chatbot backend with a Docusaurus-based educational frontend.",
      ],
      technologies: ["Python", "FastAPI", "Qdrant", "FastEmbed", "Groq", "Docusaurus"],
      link: "https://huggingface.co/spaces/Tariq761/physical-ai-rag-chatbot",
    },
    {
      title: "AI Lead Qualifier",
      description: [
        "Developed an AI-powered lead qualification and receptionist-style application.",
        "Focused on helping businesses handle initial enquiries and organize prospective customer information.",
        "Built the application interface with a modern TypeScript and Next.js stack.",
      ],
      technologies: ["Next.js", "TypeScript", "AI Integration"],
      link: "https://ai-lead-qualifier-liart.vercel.app",
    },
    {
      title: "Full-Stack E-Commerce Website",
      description: [
        "Developed a responsive e-commerce application using Next.js and TypeScript.",
        "Integrated Sanity CMS for structured product content and management.",
        "Connected application features with backend APIs, authentication, and PostgreSQL data storage.",
      ],
      technologies: ["Next.js", "TypeScript", "FastAPI", "Sanity CMS", "Neon PostgreSQL"],
      link: "https://duppyapi-ecommerce-website.vercel.app",
    },
  ],
  education: [
    {
      institution: "Governor Sindh IT Initiative",
      degree: "Web Development, Artificial Intelligence & Metaverse",
      period: "In Progress",
    },
    {
      institution: "Intermediate",
      degree: "Completed",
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
  careerObjective:
    "Seeking a remote Full-Stack Developer or AI Application Developer opportunity where I can build reliable web products, integrate APIs and AI services, and deliver practical automation solutions for businesses.",
};
