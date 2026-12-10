"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code, Briefcase, GraduationCap, Sparkles, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Staggered entrance shared by every bento tile.
const tile = (i: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: i * 0.08 },
});

const stats = [
    { value: "+1", label: <>Years of<br />Experience</> },
    { value: "+10", label: <>Projects<br />Completed</> },
    { value: "+400", label: <>Students<br />Mentored</> },
];

// Tickernaut results, from the resume.
const impact = [
    { value: "~34%", label: "fewer tokens via tool routing" },
    { value: "~24%", label: "lower inference cost" },
    { value: "~60%", label: "faster repeat RAG reports" },
    { value: "200+", label: "query LLM eval harness" },
];

const featuredProjects = ["Qwen3 Micro-Reasoner", "JobMatchr", "Book Recommender"];

export const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden bg-[#0a0a0a]">
            {/* Background Noise & Gradient */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Bento grid: 12 cols on desktop, 2 on tablet, 1 on mobile. grid-flow-dense fills gaps on tablet. */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 md:grid-flow-dense gap-6">

                    {/* Profile Card (tall) */}
                    <motion.div {...tile(0)} className="md:row-span-2 lg:col-span-4">
                        <div className="h-full bg-white rounded-[2rem] p-6 pb-8 text-black relative shadow-2xl overflow-hidden">
                            {/* Decorative Circles */}
                            <div className="absolute -top-10 -left-10 w-40 h-40 border-[2px] border-dashed border-orange-400 rounded-full opacity-60"></div>
                            <div className="absolute top-20 right-[-20px] w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
                                <span className="animate-flame">🔥</span>
                            </div>

                            <div className="relative w-full aspect-[4/5] lg:aspect-[8/7] bg-gray-100 rounded-[1.5rem] mb-6 overflow-hidden border-4 border-white shadow-inner">
                                <Image src="/profile.png" alt="Ashish Kharde" fill priority sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_80%]" />
                            </div>

                            <h2 className="text-3xl font-extrabold uppercase leading-tight tracking-tight mb-1">
                                Ashish Kharde
                            </h2>

                            {/* Decorative Dotted Line */}
                            <svg className="w-full h-8 mb-2 opacity-50" viewBox="0 0 300 30">
                                <path d="M0 15 Q 150 15 300 15" stroke="orange" strokeWidth="2" strokeDasharray="8 8" fill="none" />
                            </svg>

                            <p className="text-gray-600 font-medium text-sm leading-relaxed mb-6">
                                AI Engineer at Tickernaut, building <span className="text-black font-bold">LLM Agents</span>, <span className="text-black font-bold">MCP Servers</span> and <span className="text-black font-bold">RAG Systems</span> that run in production.
                            </p>

                            <div className="flex gap-4">
                                <Link href="https://www.linkedin.com/in/ashish-kharde1/" aria-label="LinkedIn" className="p-3 bg-gray-100 rounded-xl hover:bg-blue-100 hover:text-blue-600 transition-colors">
                                    <Linkedin size={20} />
                                </Link>
                                <Link href="https://github.com/Ashish-kharde1" aria-label="GitHub" className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 hover:text-black transition-colors">
                                    <Github size={20} />
                                </Link>
                                <Link href="#contact" aria-label="Contact" className="p-3 bg-gray-100 rounded-xl hover:bg-orange-100 hover:text-orange-600 transition-colors">
                                    <Mail size={20} />
                                </Link>
                            </div>
                        </div>
                    </motion.div>

                    {/* Headline */}
                    <motion.div {...tile(1)} className="lg:col-span-5 bg-[#111] border border-white/10 rounded-[2rem] p-8 flex flex-col justify-center">
                        <div className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                            <span className="text-xs font-semibold text-gray-400 tracking-wider uppercase">Open to Opportunities</span>
                        </div>

                        <h1 className="text-6xl xl:text-7xl font-black text-white leading-[0.9] tracking-tighter mb-6">
                            AI <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-700">ENGINEER</span>
                        </h1>

                        <p className="text-lg text-gray-400 font-light border-l-2 border-white/20 pl-5">
                            Building agentic LLM systems, tool routers and evaluation pipelines that make AI products faster, cheaper and more reliable.
                        </p>
                    </motion.div>

                    {/* Current Role */}
                    <motion.a {...tile(2)} href="#experience" className="lg:col-span-3 lg:row-span-2 bg-gradient-to-br from-orange-500 to-orange-600 rounded-[2rem] p-8 text-white relative overflow-hidden group shadow-lg flex flex-col justify-between gap-6">
                        <div>
                            <div className="flex items-start justify-between mb-6">
                                <Briefcase className="opacity-80" size={36} />
                                <ArrowUpRight className="opacity-60 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                            </div>
                            <p className="text-xs font-bold uppercase tracking-wider text-orange-100 mb-2">Currently</p>
                            <h3 className="text-2xl font-bold leading-tight mb-2">AI Engineer Intern @ Tickernaut</h3>
                            <p className="text-orange-100 text-sm font-medium">MCP servers, tool routing, RAG & LLM evals in production.</p>
                        </div>
                        <ul className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                            {impact.map((m) => (
                                <li key={m.label} className="bg-black/15 rounded-xl px-4 py-3">
                                    <p className="text-2xl font-black leading-none">{m.value}</p>
                                    <p className="text-xs font-bold text-orange-100 mt-1">{m.label}</p>
                                </li>
                            ))}
                        </ul>
                    </motion.a>

                    {/* Stats */}
                    <motion.div {...tile(3)} className="md:col-span-2 lg:col-span-5 bg-[#111] border border-white/10 rounded-[2rem] p-8 grid grid-cols-3 gap-4 items-center">
                        {stats.map((s) => (
                            <div key={s.value}>
                                <h3 className="text-4xl xl:text-5xl font-bold text-white mb-2">{s.value}</h3>
                                <p className="text-xs xl:text-sm text-gray-400 uppercase tracking-wider font-semibold">{s.label}</p>
                            </div>
                        ))}
                    </motion.div>

                    {/* About */}
                    <motion.div {...tile(5)} id="about" className="md:col-span-2 lg:col-span-8 lg:row-span-2 bg-[#1a1a1a] border border-white/5 rounded-[2rem] p-8 md:p-10 shadow-lg flex flex-col">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-[#ccfd50] rounded-full flex items-center justify-center text-black">
                                <Sparkles size={20} />
                            </div>
                            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">About the Builder</h2>
                        </div>

                        <p className="text-xl md:text-2xl font-medium text-white leading-relaxed mb-6">
                            I am an <span className="bg-orange-500/20 text-orange-400 px-2 rounded font-bold border border-orange-500/30">AI Engineer</span> at <span className="bg-blue-500/20 text-blue-400 px-2 rounded font-bold border border-blue-500/30">Tickernaut</span>, building agentic AI that ships.
                        </p>

                        <div className="space-y-4 text-gray-400 text-lg leading-relaxed mb-8">
                            <p>
                                At Tickernaut I build the MCP server and Claude-based agentic system behind the product, along with tool routing, RAG pipelines and the LLM evaluation harness that catches regressions before release. I also fine-tune open models like Qwen3 with QLoRA and serve them with vLLM.
                            </p>
                            <p>
                                I’ve published research on RAG-based resume matching, was named a LinkedIn Top AI Voice in 2024, and as a former Google Student Ambassador and GDSC core member I’ve led GenAI and cloud workshops for hundreds of students.
                            </p>
                        </div>

                        <a href="https://www.linkedin.com/in/ashish-kharde1/" className="mt-auto pt-6 border-t border-white/10 flex items-center gap-2 text-white font-bold group hover:text-orange-500 transition-colors">
                            Read Full Bio <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>
                    </motion.div>

                    {/* Education */}
                    <motion.div {...tile(6)} className="lg:col-span-4 bg-blue-600 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-lg flex flex-col justify-between gap-5">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                            <GraduationCap size={24} />
                        </div>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-blue-100 mb-2">Education</p>
                            <h3 className="text-2xl font-black uppercase leading-tight mb-2">B.Tech in Information Technology</h3>
                            <p className="font-bold text-blue-100">AISSMS IOIT, Pune</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1.5 bg-black/15 rounded-lg text-sm font-bold">2023 – 2027</span>
                            <span className="px-3 py-1.5 bg-black/15 rounded-lg text-sm font-bold">CGPA 8.25 / 10</span>
                        </div>
                        <div className="absolute -bottom-12 -right-12 w-40 h-40 border-[20px] border-white/10 rounded-full pointer-events-none"></div>
                    </motion.div>

                    {/* Generative AI → projects */}
                    <motion.a {...tile(7)} href="#projects" className="lg:col-span-4 bg-[#ccfd50] rounded-[2rem] p-8 text-black relative overflow-hidden group shadow-lg flex flex-col justify-between gap-5">
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="text-2xl font-bold mb-1">Generative AI</h3>
                                <p className="text-black/70 text-sm font-bold">Fine-tuning LLMs with QLoRA & serving them fast with vLLM.</p>
                            </div>
                            <ArrowUpRight className="shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                        </div>
                        <div className="flex flex-wrap gap-2 relative z-10">
                            {featuredProjects.map((p) => (
                                <span key={p} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/10 rounded-lg text-sm font-bold">
                                    <Code size={14} /> {p}
                                </span>
                            ))}
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
                    </motion.a>

                </div>
            </div>
        </section>
    );
};
