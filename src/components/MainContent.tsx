"use client";

import { cvData } from "@/data/cv-content";
import { 
  Briefcase, 
  GraduationCap, 
  Code, 
  Target,
  Terminal,
  Cpu,
  Database,
  Wrench,
  Brain
} from "lucide-react";
import { motion } from "framer-motion";

const SkillIcon = ({ category }: { category: string }) => {
  switch (category) {
    case "Frontend Development": return <Code className="w-5 h-5" />;
    case "Backend Development": return <Terminal className="w-5 h-5" />;
    case "Databases": return <Database className="w-5 h-5" />;
    case "Tools & Platforms": return <Wrench className="w-5 h-5" />;
    case "Artificial Intelligence": return <Brain className="w-5 h-5" />;
    default: return <Cpu className="w-5 h-5" />;
  }
};

export const MainContent = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <main className="flex-1 lg:ml-96 bg-slate-50 min-h-screen p-6 lg:p-12 text-slate-800 relative overflow-hidden bg-dot-pattern">
      {/* Decorative gradient blob */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
      
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto flex flex-col gap-12 relative z-10"
      >
        {/* Career Objective */}
        <motion.section variants={item} className="flex flex-col gap-4">
          <div className="flex items-center gap-3 text-indigo-600">
            <Target className="w-6 h-6" />
            <h2 className="text-2xl font-bold tracking-tight uppercase">Career Objective</h2>
          </div>
          <p className="text-slate-600 leading-relaxed italic border-l-4 border-indigo-200 pl-4 py-1">
            "{cvData.careerObjective}"
          </p>
        </motion.section>

        {/* Professional Summary */}
        <motion.section variants={item} className="flex flex-col gap-4">
          <div className="flex items-center gap-3 text-indigo-600">
            <Briefcase className="w-6 h-6" />
            <h2 className="text-2xl font-bold tracking-tight uppercase">Professional Summary</h2>
          </div>
          <p className="text-slate-600 leading-relaxed">
            {cvData.summary}
          </p>
        </motion.section>

        {/* Technical Skills */}
        <motion.section variants={item} className="flex flex-col gap-6">
          <div className="flex items-center gap-3 text-indigo-600">
            <Cpu className="w-6 h-6" />
            <h2 className="text-2xl font-bold tracking-tight uppercase">Technical Skills</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cvData.technicalSkills.map((cat) => (
              <motion.div 
                key={cat.category} 
                whileHover={{ y: -5, scale: 1.02 }}
                className={`p-5 rounded-xl shadow-sm border transition-all ${
                  cat.category === "Artificial Intelligence" 
                  ? "bg-indigo-900 border-indigo-400 text-white shadow-indigo-200/50" 
                  : "bg-white border-slate-100 hover:shadow-md text-slate-800"
                }`}
              >
                <div className={`flex items-center gap-2 mb-4 font-semibold ${
                  cat.category === "Artificial Intelligence" ? "text-indigo-200" : "text-indigo-500"
                }`}>
                  <SkillIcon category={cat.category} />
                  <h3>{cat.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className={`px-3 py-1 text-sm rounded-md font-medium transition-colors ${
                        cat.category === "Artificial Intelligence"
                        ? "bg-indigo-800/50 text-indigo-100 border border-indigo-700/50 hover:bg-indigo-700"
                        : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Projects */}
        <motion.section variants={item} className="flex flex-col gap-6">
          <div className="flex items-center gap-3 text-indigo-600">
            <Code className="w-6 h-6" />
            <h2 className="text-2xl font-bold tracking-tight uppercase">Key Projects</h2>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {cvData.projects.map((project) => (
              <motion.div 
                key={project.title} 
                whileHover={{ x: 10 }}
                className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-indigo-300 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
                <div className="relative">
                  <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                        {project.title}
                        <span aria-hidden="true" className="text-sm">↗</span>
                      </a>
                    ) : project.title}
                  </h3>
                  <ul className="list-disc list-inside text-slate-600 space-y-2 mb-4 text-sm leading-relaxed">
                    {project.description.map((desc, i) => (
                      <li key={i}>{desc}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-50">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-2 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider rounded border border-slate-100 group-hover:border-indigo-100 group-hover:text-indigo-500 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Education */}
        <motion.section variants={item} className="flex flex-col gap-6">
          <div className="flex items-center gap-3 text-indigo-600">
            <GraduationCap className="w-6 h-6" />
            <h2 className="text-2xl font-bold tracking-tight uppercase">Education</h2>
          </div>
          <div className="flex flex-col gap-6">
            {cvData.education.map((edu) => (
              <div key={edu.institution} className="relative pl-8 border-l-2 border-slate-200">
                <div className="absolute w-4 h-4 bg-indigo-500 rounded-full -left-[9px] top-1 border-4 border-white shadow-sm" />
                <h3 className="text-lg font-bold text-slate-800">{edu.institution}</h3>
                <p className="text-indigo-600 font-medium text-sm">{edu.degree}</p>
                <p className="text-slate-400 text-xs mt-1">{edu.period}</p>
              </div>
            ))}
          </div>
        </motion.section>
      </motion.div>
    </main>
  );
};
