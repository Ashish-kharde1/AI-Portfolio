"use client";

import { motion } from "framer-motion";
import { Briefcase, TrendingUp } from "lucide-react";

type Experience = {
    role: string;
    company: string;
    period: string;
    current?: boolean;
    note?: string;
    card: string; // card background + text color
    iconBg: string;
    tile: string; // highlight tile style, tuned per card color
    highlights: string[];
};

const experiences: Experience[] = [
    {
        role: "AI Engineer Intern",
        company: "Tickernaut · Pune",
        period: "Feb 2026 – Present",
        current: true,
        note: "Promoted from GenAI Engineer Intern · Sep 2026",
        card: "bg-orange-500 text-white",
        iconBg: "bg-white/20",
        tile: "bg-black/15",
        highlights: [
            "Built an MCP server and Claude-based agentic system with tool calling, SSE streaming, rolling memory & prompt caching.",
            "Two-phase tool router that loads only relevant tool schemas: ~34% fewer tokens, ~24% lower inference cost.",
            "LLM evaluation harness: 200+ query eval set, LLM-as-judge scoring and Langfuse tracing to catch regressions.",
            "RAG report studio over 12+ sources with hybrid search, reranking & Redis caching: ~60% faster repeat reports.",
            "Financial document ingestion end to end: OCR + LLM extraction, FastAPI, Cloud Run Jobs on GCP, Docker.",
            "Market-data-to-signals pipeline and multilingual voice search (Whisper, GPT-4o-mini) with sub-second retrieval."
        ]
    },
    {
        role: "Google Student Ambassador",
        company: "AISSMS IOIT",
        period: "Aug 2025 – Jan 2026",
        card: "bg-blue-600 text-white",
        iconBg: "bg-white/20",
        tile: "bg-black/15",
        highlights: [
            "Led Google developer programs on campus.",
            "Ran GenAI workshops for 300+ students."
        ]
    },
    {
        role: "Software Engineering Intern",
        company: "Noveracion Global Pvt. Ltd.",
        period: "Mar 2025 – May 2025",
        card: "bg-white text-black",
        iconBg: "bg-black/5",
        tile: "bg-black/5",
        highlights: [
            "Integrated LLM APIs into backend services with prompt design & structured JSON outputs.",
            "Optimized core algorithms to cut time complexity in critical workflows."
        ]
    },
    {
        role: "Core Member",
        company: "Google Developer Student Clubs",
        period: "Feb 2024 – Present",
        card: "bg-[#1a1a1a] text-gray-200 border border-white/10",
        iconBg: "bg-white/10",
        tile: "bg-white/5",
        highlights: [
            "Mentored 90+ students in Google Cloud Study Jams.",
            "Organized 10+ GenAI & cloud events with 300+ attendees."
        ]
    }
];

export const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-[#0a0a0a] relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <div className="inline-block px-4 py-1 rounded-full border border-white/20 bg-white/5 mb-4 backdrop-blur-md">
                        <span className="text-gray-400 text-sm font-medium uppercase tracking-widest">Career Path</span>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">
                        Work<br />Experience
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {experiences.map((exp, index) => (
                        <motion.article
                            key={exp.role}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`${exp.card} ${exp.current ? "md:col-span-2 lg:col-span-3" : ""} rounded-[2rem] p-8 shadow-2xl relative overflow-hidden flex flex-col gap-6 hover:-translate-y-1 transition-transform duration-300`}
                        >
                            {/* Header: same structure on every card */}
                            <header>
                                <div className="flex items-start justify-between gap-4 mb-5">
                                    <div className={`p-3 rounded-full shrink-0 ${exp.iconBg}`}>
                                        <Briefcase size={24} />
                                    </div>
                                    <span className="text-sm font-bold opacity-70 border border-current px-3 py-1 rounded-full whitespace-nowrap">
                                        {exp.period}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-black uppercase leading-tight">{exp.role}</h3>
                                <p className="font-bold opacity-80">{exp.company}</p>
                            </header>

                            {exp.note && (
                                <p className={`self-start inline-flex items-center gap-2 text-sm font-bold px-3 py-1.5 rounded-full ${exp.tile}`}>
                                    <TrendingUp size={16} /> {exp.note}
                                </p>
                            )}

                            <ul className={`grid grid-cols-1 gap-3 relative z-10 ${exp.current ? "md:grid-cols-2 lg:grid-cols-3" : ""}`}>
                                {exp.highlights.map((h) => (
                                    <li key={h} className={`${exp.tile} rounded-xl p-4 text-sm font-medium leading-relaxed`}>
                                        {h}
                                    </li>
                                ))}
                            </ul>

                            {/* Decorative Circle */}
                            <div className="absolute -bottom-12 -right-12 w-40 h-40 border-[20px] border-current opacity-10 rounded-full pointer-events-none"></div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};
