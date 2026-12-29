'use client';

import { motion } from 'framer-motion';
import { Mail, MessageSquare, Phone, MapPin, Send, Loader2, CheckCircle2, Sparkles, ShieldCheck, RefreshCw, KeyRound, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect, useCallback } from 'react';
import { useInteraction } from '@/components/interaction-provider';

// Characters designed for high legibility, avoiding confusing letters (0, O, 1, I, L)
const SECURITY_CHARS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

function generateRandomSecurityCode(length = 4): string {
    let result = '';
    for (let i = 0; i < length; i++) {
        result += SECURITY_CHARS.charAt(Math.floor(Math.random() * SECURITY_CHARS.length));
    }
    return result;
}

export default function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const { openModal } = useInteraction();
    const [formLoadedAt, setFormLoadedAt] = useState<number>(Date.now());
    
    // Security verification code state
    const [securityCode, setSecurityCode] = useState<string>('');
    const [userSecurityCode, setUserSecurityCode] = useState<string>('');
    const [securityError, setSecurityError] = useState<string | null>(null);

    const refreshSecurityCode = useCallback(() => {
        setSecurityCode(generateRandomSecurityCode(4));
        setUserSecurityCode('');
        setSecurityError(null);
    }, []);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        service: '',
        message: '',
        // Honeypot fields - invisible to humans, auto-filled by bots
        website_hp: '',
        company_fax_hp: ''
    });

    useEffect(() => {
        setFormLoadedAt(Date.now());
        setSecurityCode(generateRandomSecurityCode(4));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validate security code
        if (!userSecurityCode.trim()) {
            setSecurityError('Please enter the security verification code.');
            return;
        }

        if (userSecurityCode.trim().toUpperCase() !== securityCode.toUpperCase()) {
            setSecurityError('Invalid security code. Please enter the characters shown.');
            refreshSecurityCode();
            return;
        }

        setSecurityError(null);
        setIsSubmitting(true);

        try {
            // Client-side quick filter: If honeypot is populated, fake success and skip API dispatch
            if (formData.website_hp || formData.company_fax_hp) {
                await new Promise(r => setTimeout(r, 600));
                setIsSuccess(true);
                setErrorMessage(null);
                setTimeout(() => setIsSuccess(false), 5000);
                setFormData({ name: '', email: '', subject: '', service: '', message: '', website_hp: '', company_fax_hp: '' });
                refreshSecurityCode();
                return;
            }

            const API_BASE = '/api';
            const response = await fetch(`${API_BASE}/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    formLoadedAt,
                    securityVerified: true
                }),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(data.error || 'Failed to send message');
            }

            setIsSuccess(true);
            setErrorMessage(null);
            refreshSecurityCode();

            setTimeout(() => setIsSuccess(false), 5000);
            setFormData({ name: '', email: '', subject: '', service: '', message: '', website_hp: '', company_fax_hp: '' });
        } catch (error: unknown) {
            console.error('Submission Error:', error);
            const message = error instanceof Error ? error.message : 'Failed to send message. Please try again.';
            setErrorMessage(message);
            setIsSuccess(false);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="pt-32 pb-20">
            <section className="container mx-auto px-4 mb-20 text-center space-y-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-4xl md:text-7xl font-black tracking-tighter">Get in <span className="text-primary italic">Touch</span></h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto italic">Tell us what you are building. Whether you need a custom web app, a PowerApps workflow, or a technical SEO audit, we usually reply within one business day.</p>
                </motion.div>
            </section>

            <section className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Contact Info */}
                <div className="space-y-12">
                    <div className="space-y-8">
                        <h2 className="text-3xl font-black italic tracking-tight uppercase">Contact Information</h2>
                        <div className="space-y-6">
                            {[
                                { icon: Mail, label: 'Email', value: 'hello@devdesigns.net', action: () => openModal('DevDesigns email support and communication protocols') },
                                { icon: Phone, label: 'Phone', value: '+91 9354741675', action: () => openModal('Request a callback or schedule a phone consultation') },
                                { icon: MapPin, label: 'Office', value: 'Faridabad, Haryana, India.', action: () => openModal('Office visit information and headquarters details') },
                                { icon: MessageSquare, label: 'Live Chat', value: 'Available 24/7', action: () => openModal('DevDesigns 24/7 AI-powered support and human escalation features') },
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    onClick={item.action}
                                    className="flex items-start space-x-6 p-6 glass rounded-2xl border border-white/5 hover:border-primary/20 transition-all cursor-pointer group"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                        <item.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">{item.label}</p>
                                        <p className="text-base sm:text-xl font-bold break-all sm:break-normal">{item.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="glass p-8 rounded-3xl border border-primary/10 bg-gradient-to-br from-primary/5 to-transparent relative overflow-hidden">
                        <div className="relative z-10 space-y-4">
                            <div className="flex items-center space-x-2 text-primary">
                                <Sparkles className="w-5 h-5" />
                                <span className="text-xs font-black uppercase tracking-widest">Direct Engineering Support</span>
                            </div>
                            <h3 className="text-2xl font-black tracking-tight italic">Talk Directly With Our Team</h3>
                            <p className="text-muted-foreground italic leading-relaxed">You will hear back directly from a senior engineer or designer in our Faridabad studio—never an automated ticket queue.</p>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="glass p-5 sm:p-8 md:p-12 rounded-[1.5rem] sm:rounded-[2.5rem] border border-white/10 shadow-2xl relative">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest ml-4">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-6 py-4 rounded-2xl bg-slate-900 border border-white/5 focus:border-primary outline-none transition-all font-medium"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest ml-4">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-6 py-4 rounded-2xl bg-slate-900 border border-white/5 focus:border-primary outline-none transition-all font-medium"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest ml-4">Subject</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="w-full px-6 py-4 rounded-2xl bg-slate-900 border border-white/5 focus:border-primary outline-none transition-all font-medium"
                                    placeholder="Project Consultation"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest ml-4">Select Service</label>
                                <select
                                    required
                                    value={formData.service}
                                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                    className="w-full px-6 py-4 rounded-2xl bg-slate-900 border border-white/5 focus:border-primary outline-none transition-all font-medium appearance-none"
                                >
                                    <option value="" disabled>Choose a service</option>
                                    <option value="UI/UX Design">UI/UX Design</option>
                                    <option value="Web Development">Web Development</option>
                                    <option value="App Development">App Development</option>
                                    <option value="PowerApps & Automation">PowerApps & Automation</option>
                                    <option value="SaaS Development">SaaS Development</option>
                                    <option value="Hosting Solutions">Hosting Solutions</option>
                                    <option value="Domain Booking">Domain Booking</option>
                                    <option value="Maintenance">Maintenance</option>
                                    <option value="Security">Security</option>
                                </select>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest ml-4">Message</label>
                            <textarea
                                rows={6}
                                required
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full px-6 py-4 rounded-2xl bg-slate-900 border border-white/5 focus:border-primary outline-none transition-all font-medium resize-none"
                                placeholder="Tell us about your project..."
                            />
                        </div>

                        {/* Anti-Spam Honeypot Fields (Hidden from human visitors, traps automated bots) */}
                        <div 
                            style={{ 
                                opacity: 0, 
                                position: 'absolute', 
                                top: 0, 
                                left: '-9999px', 
                                height: 0, 
                                width: 0, 
                                zIndex: -1, 
                                overflow: 'hidden' 
                            }} 
                            aria-hidden="true"
                        >
                            <label htmlFor="website_hp">Leave this field blank</label>
                            <input
                                id="website_hp"
                                type="text"
                                tabIndex={-1}
                                autoComplete="off"
                                value={formData.website_hp}
                                onChange={(e) => setFormData({ ...formData, website_hp: e.target.value })}
                            />
                            <label htmlFor="company_fax_hp">Leave this field blank</label>
                            <input
                                id="company_fax_hp"
                                type="text"
                                tabIndex={-1}
                                autoComplete="off"
                                value={formData.company_fax_hp}
                                onChange={(e) => setFormData({ ...formData, company_fax_hp: e.target.value })}
                            />
                        </div>

                        {/* Interactive Security Verification Code */}
                        <div className="space-y-3 p-5 rounded-2xl bg-slate-900/90 border border-white/10 shadow-inner">
                            <div className="flex items-center justify-between">
                                <label htmlFor="security_code_input" className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-1.5">
                                    <KeyRound className="w-3.5 h-3.5 text-primary" />
                                    Security Verification Code
                                </label>
                                <span className="text-[11px] text-muted-foreground/80 font-mono">Anti-Spam Verification</span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                                {/* Visual Security Code Display Badge */}
                                <div className="flex items-center justify-between px-4 py-3 bg-slate-950 rounded-xl border border-primary/20 select-none relative overflow-hidden group shadow-md">
                                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:8px_8px] pointer-events-none" />
                                    
                                    <div 
                                        aria-label={`Security verification code: ${securityCode}`}
                                        className="flex items-center space-x-2 tracking-[0.35em] font-mono text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-sky-300 italic relative z-10 pl-2 select-none"
                                    >
                                        {securityCode || '••••'}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={refreshSecurityCode}
                                        title="Click to generate a new security code"
                                        aria-label="Refresh security code"
                                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white transition-all relative z-10 active:scale-95"
                                    >
                                        <RefreshCw className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Security Code User Input */}
                                <div>
                                    <input
                                        id="security_code_input"
                                        type="text"
                                        required
                                        maxLength={6}
                                        value={userSecurityCode}
                                        onChange={(e) => {
                                            setUserSecurityCode(e.target.value.toUpperCase());
                                            if (securityError) setSecurityError(null);
                                        }}
                                        className={`w-full px-4 py-3 rounded-xl bg-slate-950 border ${
                                            securityError 
                                                ? 'border-red-500 focus:border-red-500' 
                                                : 'border-white/10 focus:border-primary'
                                        } outline-none font-mono uppercase tracking-widest text-center text-lg font-bold placeholder:text-muted-foreground/40 placeholder:tracking-normal placeholder:font-sans placeholder:text-xs transition-colors`}
                                        placeholder="ENTER 4 DIGITS"
                                        autoComplete="off"
                                        spellCheck="false"
                                    />
                                </div>
                            </div>

                            {securityError && (
                                <p className="text-xs text-red-400 font-medium flex items-center gap-1.5 pt-1">
                                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                    {securityError}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center justify-between px-2 text-xs text-muted-foreground/80">
                            <span className="flex items-center gap-1.5 text-emerald-400/90 font-mono text-[11px]">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                                Protected by Neural Anti-Spam & TLS
                            </span>
                            <span className="text-[11px] font-mono opacity-60">Avg. Response: &lt; 2 hrs</span>
                        </div>

                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full h-16 rounded-full bg-primary text-white font-black text-xl shadow-xl shadow-primary/20 group overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center justify-center">
                                {isSubmitting ? (
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                ) : isSuccess ? (
                                    <CheckCircle2 className="w-6 h-6 text-white" />
                                ) : (
                                    <>SEND MESSAGE <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" /></>
                                )}
                            </span>
                        </Button>

                        {/* Status Messages */}
                        <div className="mt-4 text-center">
                            {isSuccess && (
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-emerald-400 font-bold italic"
                                >
                                    Message sent successfully! We&apos;ll get back to you soon.
                                </motion.p>
                            )}
                            {errorMessage && (
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-red-400 font-bold italic"
                                >
                                    {errorMessage}
                                </motion.p>
                            )}
                        </div>
                    </form>
                </div>
            </section>
        </div>
    );
}
