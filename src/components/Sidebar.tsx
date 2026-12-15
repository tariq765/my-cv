"use client";

import { cvData } from "@/data/cv-content";
import Image from "next/image";
import { 
  Mail, 
  MapPin, 
  Terminal as Github, 
  Briefcase as Linkedin, 
  Globe, 
  Phone,
  ExternalLink,
  Lightbulb,
  Users,
  MessageSquare,
  Clock,
  BookOpen,
  Search,
  Settings,
  Puzzle
} from "lucide-react";
import { motion } from "framer-motion";

const SoftSkillIcon = ({ skill }: { skill: string }) => {
  const s = skill.toLowerCase();
  if (s.includes("problem")) return <Puzzle className="w-3 h-3" />;
  if (s.includes("critical")) return <Search className="w-3 h-3" />;
  if (s.includes("collaboration") || s.includes("team")) return <Users className="w-3 h-3" />;
  if (s.includes("communication")) return <MessageSquare className="w-3 h-3" />;
  if (s.includes("time")) return <Clock className="w-3 h-3" />;
  if (s.includes("learning")) return <BookOpen className="w-3 h-3" />;
  if (s.includes("detail")) return <Settings className="w-3 h-3" />;
  return <Lightbulb className="w-3 h-3" />;
};

export const Sidebar = () => {
  return (
    <motion.aside 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full lg:w-96 bg-slate-900 text-white lg:min-h-screen p-8 flex flex-col gap-8 lg:fixed lg:left-0 lg:top-0 lg:overflow-y-auto custom-scrollbar"
    >
      {/* Profile Section */}
      <div className="flex flex-col items-center text-center gap-4">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="w-40 h-40 rounded-full border-4 border-indigo-500 overflow-hidden bg-slate-800 shadow-xl shadow-indigo-500/20"
        >
          <Image
            src={cvData.profileImage}
            alt={cvData.name}
            width={160}
            height={160}
            className="w-full h-full object-cover object-[40%_10%]"
            priority
          />
        </motion.div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{cvData.name}</h1>
          <p className="text-indigo-400 font-medium">Full-Stack & AI Developer</p>
        </div>
      </div>

      {/* Contact Info */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold border-b border-slate-700 pb-2">Contact</h2>
        <ul className="flex flex-col gap-3 text-sm text-slate-300">
          <li className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-indigo-400" />
            <span>{cvData.location}</span>
          </li>
          <li>
            <a href={`tel:${cvData.contact.whatsapp}`} className="flex items-center gap-3 hover:text-white transition-colors group">
              <Phone className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
              <span>{cvData.contact.whatsapp}</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${cvData.contact.email}`} className="flex items-center gap-3 hover:text-white transition-colors group">
              <Mail className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
              <span>{cvData.contact.email}</span>
            </a>
          </li>
          <li>
            <a href={cvData.contact.portfolio} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors group">
              <Globe className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
              <span>Portfolio</span>
              <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
            </a>
          </li>
          <li>
            <a href={cvData.contact.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors group">
              <Github className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
            </a>
          </li>
          <li>
            <a href={cvData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors group">
              <Linkedin className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
            </a>
          </li>
        </ul>
      </div>

      {/* Soft Skills */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold border-b border-slate-700 pb-2">Soft Skills</h2>
        <div className="flex flex-wrap gap-2">
          {cvData.softSkills.map((skill) => (
            <motion.span 
              key={skill} 
              whileHover={{ scale: 1.05, backgroundColor: "#312e81" }}
              className="px-3 py-1 bg-slate-800 text-xs rounded-full text-slate-300 flex items-center gap-2 border border-slate-700 transition-colors"
            >
              <SoftSkillIcon skill={skill} />
              {skill}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Languages */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold border-b border-slate-700 pb-2">Languages</h2>
        <ul className="text-sm text-slate-300 flex flex-col gap-2">
          {cvData.languages.map((lang) => (
            <li key={lang} className="flex justify-between items-center">
              <span>{lang.split(" ")[0]}</span>
              <span className="text-xs text-indigo-400">{lang.split(" ")[1] || ""}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.aside>
  );
};
