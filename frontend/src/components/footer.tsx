'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Logo } from './ui/logo';
import { Github, Twitter, Linkedin } from 'lucide-react';

const footerLinks = [
    {
        title: 'Company',
        links: [
            { name: 'About Us', href: '/about' },
            { name: 'Portfolio', href: '/portfolio' },
            { name: 'Case Studies', href: '/case-studies' },
            { name: 'Blog', href: '/blog' },
        ],
    },
    {
        title: 'Services',
        links: [
            { name: 'UI/UX Design', href: '/ui-ux-design' },
            { name: 'Web Development', href: '/web-development' },
            { name: 'App Development', href: '/app-development' },
            { name: 'SaaS Development', href: '/saas-development' },
            { name: 'AEO & GEO Optimization', href: '/aeo-geo' },
        ],
    },
    {
        title: 'Infrastructure',
        links: [
            { name: 'Hosting Solutions', href: '/contact' },
            { name: 'Domain Booking', href: '/contact' },
            { name: 'SEO & Growth Engine', href: '/seo-growth' },
            { name: 'Security Audits', href: '/security' },
        ],
    },
];

export default function Footer() {
    const [year, setYear] = useState(2026);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="bg-background border-t">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center space-x-2">
                            <Logo className="w-10 h-10 group-hover:scale-110 transition-transform duration-300" />
                            <span className="text-xl font-bold">DevDesigns</span>
                        </Link>
                        <p className="text-muted-foreground text-sm">
                            Independent web engineering, product design, and cloud infrastructure studio based in Faridabad, India.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="DevDesigns Twitter Profile" className="text-muted-foreground hover:text-primary"><Twitter className="w-5 h-5" aria-hidden="true" /></Link>
                            <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="DevDesigns LinkedIn Page" className="text-muted-foreground hover:text-primary"><Linkedin className="w-5 h-5" aria-hidden="true" /></Link>
                            <Link href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="DevDesigns GitHub Repository" className="text-muted-foreground hover:text-primary"><Github className="w-5 h-5" aria-hidden="true" /></Link>
                        </div>
                    </div>

                    {footerLinks.map((group) => (
                        <div key={group.title}>
                            <h3 className="font-semibold mb-4">{group.title}</h3>
                            <ul className="space-y-2">
                                {group.links.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <p className="text-sm text-muted-foreground">
                        © {year} DevDesigns. All rights reserved.
                    </p>
                    <div className="flex space-x-6 text-sm text-muted-foreground">
                        <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
