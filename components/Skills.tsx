"use client";

import { motion } from "framer-motion";
import { Cpu, Cloud, Code2, Database, Gauge, Search, Users, BookOpen, Trophy } from "lucide-react";

type Category = {
    title: string;
    icon: React.ReactNode;
    color: string;
    textColor?: string;
    border?: string;
    chip: string; // chip style tuned to the card color
    span: string; // bento placement
    skills: string[];
};

// Desktop rows: [6 3 3] then [4 4 4], so tiles in a row have similar content height.
const skillCategories: Category[] = [
    {
        title: "LLMs & Agents",
        icon: <Cpu size={28} />,
        color: "bg-orange-500",
        chip: "bg-white/10 border-white/20 text-white",
        span: "md:col-span-2 lg:col-span-6",
        skills: ["Claude", "OpenAI", "Gemini", "MCP", "Tool Calling", "RAG", "LangChain", "LlamaIndex", "LangGraph", "Prompt Engineering"]
    },
    {
        title: "LLMOps & Eval",
        icon: <Gauge size={24} />,
        color: "bg-black",
        textColor: "text-white",
        border: "border-white/10",
        chip: "bg-white/10 border-white/20 text-white",
        span: "lg:col-span-3",
        skills: ["LLM-as-Judge", "Langfuse", "LangSmith", "Guardrails", "Structured Outputs", "Prompt Caching", "vLLM"]
    },
    {
        title: "ML & Fine-tuning",
        icon: <Database size={24} />,
        color: "bg-white",
        textColor: "text-black",
        border: "border-gray-200",
        chip: "bg-gray-100 border-gray-200 text-gray-800",
        span: "lg:col-span-3",
        skills: ["PyTorch", "Hugging Face Transformers", "LoRA / QLoRA", "Unsloth", "scikit-learn", "YOLOv8", "OpenCV"]
    },
    {
        title: "Data & Retrieval",
        icon: <Search size={24} />,
        color: "bg-[#ccfd50]",
        textColor: "text-black",
        chip: "bg-black/10 border-black/10 text-black",
        span: "lg:col-span-4",
        skills: ["FAISS", "ChromaDB", "PostgreSQL", "Redis", "Hybrid Search", "Rerankers", "OCR (Tesseract)"]
    },
    {
        title: "Backend & Cloud",
        icon: <Cloud size={24} />,
        color: "bg-blue-600",
        textColor: "text-white",
        chip: "bg-white/10 border-white/20 text-white",
        span: "lg:col-span-4",
        skills: ["FastAPI", "Flask", "Docker", "GCP Cloud Run", "Cloud Scheduler", "Streamlit", "Gradio"]
    },
    {
        title: "Languages & Tools",
        icon: <Code2 size={24} />,
        color: "bg-[#111]",
        textColor: "text-white",
        border: "border-white/10",
        chip: "bg-white/10 border-white/20 text-white",
        span: "md:col-span-2 lg:col-span-4",
        skills: ["Python", "Java", "C++", "JavaScript", "TypeScript", "Next.js", "React", "Git", "Jupyter"]
    },
];

const publications = [
    { title: "Application of RAG in AI-Driven Resume Analysis and Job Matching", doi: "10.48175/IJARSCT-25189" },
    { title: "Hand Gesture-Based Servo Motor Control Using Edge Computing", doi: "10.48175/IJARSCT-25576" },
];

const achievements = [
    "LinkedIn Top AI Voice 2024",
    "Google Student Ambassador 2025",
    "Top 10 · Navdhara National Project Competition",
    "Smart India Hackathon (Internal Round)",
    "Google Solution Challenge (India)",
    "Hacktoberfest 2024",
    "GirlScript Summer of Code 2024",
];

const fadeUp = (i: number) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { delay: i * 0.06 },
});

const Chip = ({ label, style }: { label: string; style: string }) => (
    <span className={`px-3 py-1.5 rounded-lg text-sm font-bold border-2 backdrop-blur-sm transition-transform hover:-translate-y-1 cursor-default ${style}`}>
        {label}
    </span>
);

export const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-[#0a0a0a]">
            <div className="container mx-auto px-6">
                <motion.div {...fadeUp(0)} className="mb-12 flex items-end gap-4">
                    <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-[0.8] shrink-0">
                        Stack &<br />Community
                    </h2>
                    <div className="w-full h-1 bg-white/20 mb-4 rounded-full grow"></div>
                </motion.div>

                {/* Bento grid: 12 cols on desktop, 2 on tablet, 1 on mobile. */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">

                    {/* Skill tiles */}
                    {skillCategories.map((category, index) => {
                        const big = index === 0;
                        return (
                            <motion.div
                                key={category.title}
                                {...fadeUp(index)}
                                className={`${category.span} ${category.color} ${category.border ? `border ${category.border}` : ""} rounded-[2rem] ${big ? "p-8" : "p-6"} flex flex-col gap-5 shadow-lg relative overflow-hidden group`}
                            >
                                <div className={category.textColor || "text-white"}>
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-white/20 rounded-full backdrop-blur-sm">{category.icon}</div>
                                        <h3 className={`${big ? "text-3xl md:text-4xl font-black" : "text-xl font-bold"} uppercase tracking-tight`}>{category.title}</h3>
                                    </div>
                                    {big && (
                                        <p className="text-orange-100 font-medium text-lg mt-3">
                                            My daily toolkit for building agents, MCP tooling and retrieval systems in production.
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-wrap gap-2 relative z-10">
                                    {category.skills.map((skill) => (
                                        <Chip key={skill} label={skill} style={category.chip} />
                                    ))}
                                </div>

                                {/* Decorative Abstract Shape */}
                                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                            </motion.div>
                        );
                    })}

                    {/* Google Student Ambassador */}
                    <motion.div
                        id="community"
                        {...fadeUp(6)}
                        className="md:col-span-2 lg:col-span-5 bg-white rounded-[2rem] p-8 flex flex-col justify-between gap-6 relative overflow-hidden shadow-2xl"
                    >
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-5">
                                {/* Google G Logo SVG */}
                                <svg viewBox="0 0 24 24" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.52H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                                <span className="text-lg font-bold text-gray-500 tracking-tight">Google Student Ambassador</span>
                            </div>

                            <h3 className="text-4xl font-black text-black leading-[0.9] tracking-tighter mb-4">
                                Building{" "}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#FBBC05]">Community</span><br />
                                Impact.
                            </h3>

                            <p className="text-gray-600 font-medium">
                                Led Google developer programs and GenAI workshops for 300+ students (Aug 2025 – Jan 2026).
                            </p>
                        </div>

                        <div className="relative z-10 flex gap-2">
                            <div className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-bold text-gray-700">Google Cloud</div>
                            <div className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-bold text-gray-700">GenAI</div>
                        </div>

                        {/* Decorative Google Colors Background */}
                        <div className="absolute top-0 right-0 w-56 h-56 bg-gradient-to-br from-[#4285F4]/10 to-[#34A853]/10 rounded-bl-full"></div>
                    </motion.div>

                    {/* GDSC with stats */}
                    <motion.div {...fadeUp(7)} className="lg:col-span-4 bg-[#1a1a1a] rounded-[2rem] p-8 border border-white/10 flex flex-col justify-between gap-6">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <Users size={20} className="text-[#4285F4]" />
                            Google Developer Student Clubs
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-4xl font-black text-white">+400</p>
                                <p className="text-gray-400 text-sm font-medium">Students Mentored</p>
                            </div>
                            <div>
                                <p className="text-4xl font-black text-white">10+</p>
                                <p className="text-gray-400 text-sm font-medium">Technical Events</p>
                            </div>
                        </div>
                        <p className="text-gray-400 leading-relaxed">
                            Core member since Feb 2024. Mentored 90+ students through Google Cloud Study Jams and ran events on <span className="text-white font-bold">GenAI, GCP and TensorFlow</span> with 300+ attendees.
                        </p>
                    </motion.div>

                    {/* Published Research */}
                    <motion.div {...fadeUp(8)} className="lg:col-span-3 bg-orange-500 text-white rounded-[2rem] p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <BookOpen size={20} />
                            Published Research
                        </h3>
                        <ul className="space-y-4 relative z-10">
                            {publications.map((p) => (
                                <li key={p.doi}>
                                    <a href={`https://doi.org/${p.doi}`} className="font-bold leading-snug hover:underline">
                                        {p.title}
                                    </a>
                                    <p className="text-orange-100 text-sm mt-1">IJARSCT</p>
                                </li>
                            ))}
                        </ul>
                        <div className="absolute -bottom-12 -right-12 w-40 h-40 border-[20px] border-white/10 rounded-full pointer-events-none"></div>
                    </motion.div>

                    {/* Achievements strip */}
                    <motion.div {...fadeUp(9)} className="md:col-span-2 lg:col-span-12 bg-[#1a1a1a] rounded-[2rem] p-8 border border-white/10 flex flex-col lg:flex-row lg:items-center gap-6">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2 shrink-0">
                            <Trophy size={20} className="text-[#34A853]" />
                            Achievements
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {achievements.map((a) => (
                                <span key={a} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm font-bold text-gray-300">
                                    {a}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
