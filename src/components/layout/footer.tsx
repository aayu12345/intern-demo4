"use client"

import { Button } from "@/components/ui/button"
import { Facebook, Instagram, Linkedin, Twitter, ArrowUpRight } from "lucide-react"

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-black border-t border-white/10 text-slate-400 font-sans">
            {/* Upper Footer - Mega Links */}
            <div className="container mx-auto px-6 md:px-12 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 xl:gap-12 justify-between">

                    {/* Brand Column */}
                    <div className="space-y-8">
                        <h2 className="text-3xl font-serif font-bold text-white tracking-tight">
                            STR Brains<span className="text-accent">.</span>
                        </h2>
                        <p className="text-sm leading-relaxed max-w-xs text-slate-400">
                            The premier property management partner for luxury short-term rentals. We combine hospitality excellence with data-driven revenue strategies.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Company Links */}
                    <div className="space-y-6 lg:pl-8">
                        <h4 className="text-white text-xs font-bold uppercase tracking-widest">Company</h4>
                        <ul className="space-y-4 text-sm">
                            <li><a href="#hero" className="hover:text-accent transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Press & Media</a></li>
                            <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Services Links */}
                    <div className="space-y-6">
                        <h4 className="text-white text-xs font-bold uppercase tracking-widest">Services</h4>
                        <ul className="space-y-4 text-sm">
                            <li><a href="#services" className="hover:text-accent transition-colors">Revenue Management</a></li>
                            <li><a href="#services" className="hover:text-accent transition-colors">Interior Design</a></li>
                            <li><a href="#services" className="hover:text-accent transition-colors">Full-Service Ops</a></li>
                            <li><a href="#contact" className="hover:text-accent transition-colors">Consulting</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-6">
                        <h4 className="text-white text-xs font-bold uppercase tracking-widest">Stay Updated</h4>
                        <div className="space-y-4">
                            <p className="text-xs text-slate-400">Join our newsletter for market insights.</p>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white w-full focus:outline-none focus:border-accent"
                                />
                                <Button size="icon" variant="gold" className="shrink-0">
                                    <ArrowUpRight className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/5 bg-white/[0.02]">
                <div className="container mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium">
                    <p>&copy; {currentYear} STR Brains Inc. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
