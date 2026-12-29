"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Globe, Bell, UserCheck, Cookie, Mail } from "lucide-react";

const privacySections = [
    {
        id: "information-we-collect",
        title: "1. Information We Collect",
        icon: Globe,
        summary: "Basic contact details and standard server logs needed to run the site.",
        content: `When you visit devdesigns.net or submit a project inquiry, we collect only the information you choose to share—such as your name, email address, company name, and project details. Like most websites, our servers also record standard technical logs (browser type, referring page, approximate region, and timestamps) to keep the site fast, diagnose errors, and prevent spam or abuse.`
    },
    {
        id: "cookies-adsense",
        title: "2. Cookies, Analytics & Google AdSense",
        icon: Cookie,
        summary: "How we use Google Analytics and Google AdSense advertising cookies.",
        content: `We use cookies and similar technologies to understand how visitors read our articles and to display relevant advertisements through Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on a visitor's prior visits to devdesigns.net or other websites on the Internet. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to our site and/or other sites. You may opt out of personalized advertising at any time by visiting Google Ads Settings (https://adssettings.google.com) or by visiting www.aboutads.info/choices. You can also disable cookies through your browser settings.`
    },
    {
        id: "how-we-use-data",
        title: "3. How We Use Your Information",
        icon: UserCheck,
        summary: "To reply to your inquiries, deliver client work, and improve our content.",
        content: `We use the details you submit through our contact or newsletter forms solely to respond to your questions, prepare project estimates, provide requested services, and send occasional engineering updates if you opted in. We never sell, rent, or trade your personal contact information to data brokers or third-party mailing lists.`
    },
    {
        id: "data-security",
        title: "4. Security & Data Protection",
        icon: Shield,
        summary: "HTTPS encryption, strict access controls, and minimal retention.",
        content: `All traffic to and from devdesigns.net is encrypted in transit using TLS/HTTPS. Access to client project files, inquiry records, and administrative dashboards is restricted to authorized team members using multi-factor authentication. If you use our interactive chat or automated tools, your private project details are not used to train public AI models.`
    },
    {
        id: "your-rights",
        title: "5. Your Rights (GDPR & Regional Privacy Laws)",
        icon: Lock,
        summary: "Request access, correction, or deletion of your data at any time.",
        content: `Depending on your location, you have the right to request a copy of the personal data we hold about you, ask us to correct inaccurate details, or request that we delete your contact records. We also respect Do Not Track preferences and cookie consent choices. To exercise any of these rights, email us directly and we will respond within 7 business days.`
    },
    {
        id: "third-party-links",
        title: "6. External Links & Service Providers",
        icon: Bell,
        summary: "Trusted hosting and email partners bound by privacy commitments.",
        content: `Our blog posts and case studies occasionally link to external tools, documentation, or client websites. Once you leave devdesigns.net, our privacy policy no longer applies, so we encourage you to review the privacy policies of any external sites you visit. We rely on reputable cloud hosting, analytics, and transactional email providers solely to operate this website reliably.`
    }
];

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-[#020617] text-white pt-32 pb-48 overflow-hidden">
            {/* Background Aesthetics */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px]" />
                <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px]" />
            </div>

            <div className="container mx-auto px-4 relative z-10 max-w-5xl">
                {/* Header Section */}
                <section className="text-left space-y-8 mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black uppercase tracking-[0.2em]"
                    >
                        <Lock className="w-4 h-4" /> Transparency & Privacy
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-8xl font-black tracking-tighter italic leading-none"
                    >
                        Privacy <span className="text-primary italic">Policy</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-muted-foreground italic font-medium max-w-2xl"
                    >
                        Here is a straightforward explanation of what information DevDesigns collects, how cookies and Google AdSense work on our site, and how you can manage your preferences.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-sm text-white/40 font-bold"
                    >
                        Last Updated: December 29, 2026
                    </motion.div>
                </section>

                {/* Policy Sections */}
                <div className="space-y-12">
                    {privacySections.map((section, idx) => (
                        <motion.section
                            key={section.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.08 }}
                            className="glass p-10 md:p-16 rounded-[3.5rem] border border-white/5 bg-white/[0.01] hover:border-primary/20 transition-all duration-500 group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
                                <section.icon className="w-48 h-48" />
                            </div>

                            <div className="flex flex-col md:flex-row gap-12 relative z-10">
                                <div className="md:w-1/3 space-y-6">
                                    <div className="w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center">
                                        <section.icon className="w-8 h-8 text-primary" />
                                    </div>
                                    <h2 className="text-3xl font-black italic tracking-tighter leading-tight">{section.title}</h2>
                                    <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                                        <p className="text-xs font-bold italic text-primary/80 leading-relaxed uppercase tracking-wider">In Short:</p>
                                        <p className="text-sm font-medium italic mt-2 opacity-70">{section.summary}</p>
                                    </div>
                                </div>
                                <div className="md:w-2/3">
                                    <div className="prose prose-invert max-w-none">
                                        <p className="text-lg text-muted-foreground leading-relaxed italic font-medium">
                                            {section.content}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.section>
                    ))}
                </div>

                {/* Contact Sub-section */}
                <motion.section
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="mt-24 p-12 rounded-[3.5rem] glass border border-blue-500/20 bg-blue-500/5 text-center space-y-6"
                >
                    <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto">
                        <Mail className="w-8 h-8 text-blue-400" />
                    </div>
                    <h2 className="text-4xl font-black italic tracking-tighter">Privacy Questions?</h2>
                    <p className="text-xl text-muted-foreground italic font-medium max-w-xl mx-auto leading-relaxed">
                        If you have questions about how we handle data or want to request deletion of your contact details, reach out to us directly.
                    </p>
                    <div className="text-primary font-black text-2xl italic tracking-tighter">
                        privacy@devdesigns.net
                    </div>
                    <p className="text-sm text-muted-foreground opacity-70">
                        DevDesigns · Faridabad, Haryana, India
                    </p>
                </motion.section>
            </div>
        </main>
    );
}
