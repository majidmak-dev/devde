"use client";

import { motion } from "framer-motion";
import { Scale, Zap, ShieldCheck, Globe, Cpu } from "lucide-react";

const termsSections = [
    {
        title: "1. Using DevDesigns",
        content: `By browsing devdesigns.net or engaging our team for design, engineering, or consulting work, you agree to these Terms of Service. Please use our website, guides, and contact tools lawfully and respectfully. We reserve the right to restrict access if someone attempts to abuse forms, scrape private endpoints, or disrupt site availability.`
    },
    {
        title: "2. Services, Scope & Availability",
        content: `We aim to keep devdesigns.net and all client-hosted applications fast, reliable, and available around the clock. When we perform scheduled maintenance or infrastructure upgrades, we work to minimize disruption. Specific project deliverables, timelines, uptime commitments, and support terms for client engagements are defined in each signed Statement of Work (SOW).`
    },
    {
        title: "3. Intellectual Property & Ownership",
        content: `When a client project is paid for and delivered under an agreement, the custom website, application code, and brand assets built for that client belong to the client as outlined in their contract. General articles, code snippets, and technical guides published on our blog are owned by DevDesigns and may be referenced with attribution, but may not be republished in bulk without permission.`
    },
    {
        title: "4. Account Security & Acceptable Use",
        content: `If you are given access to a client portal or administrative dashboard, you are responsible for keeping your login credentials and API keys secure. Automated attacks, unauthorized vulnerability scanning, spam submissions, or attempts to bypass rate limits are strictly prohibited and may result in immediate account suspension.`
    },
    {
        title: "5. Disclaimers & Limitation of Liability",
        content: `Our blog articles, architecture guides, and benchmarks are published for educational and informational purposes. While we test our code and verify our metrics carefully, software environments vary and we cannot guarantee specific third-party search rankings or commercial outcomes. To the extent permitted by law, DevDesigns' liability for any claim related to website use or services is limited to the fees paid for the relevant service.`
    }
];

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-[#020617] text-white pt-32 pb-48 overflow-hidden">
            {/* Background Aesthetics */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px]" />
                <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px]" />
            </div>

            <div className="container mx-auto px-4 relative z-10 max-w-5xl">
                {/* Header Section */}
                <section className="text-left space-y-8 mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black uppercase tracking-[0.2em]"
                    >
                        <Scale className="w-4 h-4" /> Terms & Conditions
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-8xl font-black tracking-tighter italic leading-none"
                    >
                        Terms of <span className="text-primary italic">Service</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-muted-foreground italic font-medium max-w-2xl leading-relaxed"
                    >
                        Clear, plain-English terms governing how you use devdesigns.net, read our technical publications, and work with our team.
                    </motion.p>
                    <div className="text-sm text-white/40 font-bold">
                        Last Updated: December 29, 2026
                    </div>
                </section>

                {/* Terms Sections */}
                <div className="grid grid-cols-1 gap-12">
                    {termsSections.map((section, idx) => (
                        <motion.section
                            key={idx}
                            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.08 }}
                            className="glass p-12 rounded-[4rem] border border-white/5 bg-white/[0.01] hover:border-primary/20 transition-all duration-500 group"
                        >
                            <div className="flex items-start gap-8">
                                <div className="mt-1 w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                                    <ShieldCheck className="w-6 h-6 text-primary" />
                                </div>
                                <div className="space-y-6">
                                    <h2 className="text-3xl font-black italic tracking-tighter uppercase opacity-90">{section.title}</h2>
                                    <p className="text-lg text-muted-foreground leading-relaxed italic font-medium">
                                        {section.content}
                                    </p>
                                </div>
                            </div>
                        </motion.section>
                    ))}
                </div>

                {/* Final Agreement CTA */}
                <motion.section
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mt-32 p-20 rounded-[4rem] glass border border-primary/20 bg-primary/5 text-center relative overflow-hidden group shadow-2xl"
                >
                    <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                    <div className="space-y-8 relative z-10">
                        <div className="flex justify-center gap-8 mb-4">
                            <div className="flex flex-col items-center gap-2">
                                <Globe className="w-8 h-8 text-primary/40" />
                                <span className="text-[10px] uppercase font-black tracking-widest opacity-40">Global</span>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <Cpu className="w-8 h-8 text-white/20" />
                                <span className="text-[10px] uppercase font-black tracking-widest opacity-40">Engineering</span>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <Zap className="w-8 h-8 text-amber-500/40" />
                                <span className="text-[10px] uppercase font-black tracking-widest opacity-40">Reliability</span>
                            </div>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter leading-none">
                            Questions About <span className="text-primary italic">These Terms?</span>
                        </h2>
                        <p className="text-xl text-muted-foreground italic font-medium max-w-2xl mx-auto leading-relaxed">
                            Reach out anytime at <span className="text-white font-bold">hello@devdesigns.net</span> if you need clarification on project agreements or site usage.
                        </p>
                    </div>
                </motion.section>
            </div>
        </main>
    );
}
