"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { cn } from "@/components/ui/button" // Re-using cn utility

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Services", href: "#services" },
        // { name: "About", href: "#about" }, // Hidden until About section exists
        { name: "Contact", href: "#contact" },
    ]

    return (
        <header
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-500",
                "bg-[#050a09]/90 backdrop-blur-xl border-b border-white/5 py-4 shadow-2xl"
            )}
        >
            <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="relative z-50 group">
                    <span className="text-2xl font-serif font-bold tracking-tight text-white group-hover:text-accent transition-colors">
                        STR <span className="text-accent group-hover:text-white transition-colors">Brains</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-bold uppercase tracking-widest transition-all duration-300 relative group overflow-hidden text-slate-300 hover:text-white"
                        >
                            <span className="relative z-10">{link.name}</span>
                            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                        </Link>
                    ))}
                    <Link href="#contact">
                        <Button variant="gold" size="sm" className="shadow-lg hover:shadow-accent/20">
                            Book a Call
                        </Button>
                    </Link>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden relative z-50 p-2 text-white hover:text-accent transition-colors"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Nav Overlay */}
            <div className={cn(
                "md:hidden fixed inset-0 bg-[#050a09] z-40 flex items-center justify-center transition-all duration-500 ease-in-out",
                mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            )}>
                <div className="flex flex-col items-center gap-8 p-6 w-full max-w-sm">
                    {navLinks.map((link, i) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-3xl font-serif text-white hover:text-accent transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                            style={{ transitionDelay: `${i * 100}ms` }}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="w-12 h-[1px] bg-white/10 my-4"></div>
                    <Link href="#contact" onClick={() => setMobileMenuOpen(false)} className="w-full">
                        <Button variant="gold" size="lg" className="w-full">
                            Book a Call
                        </Button>
                    </Link>
                </div>
            </div>
        </header>
    )
}
