"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Reveal } from "@/components/ui/reveal"
import { ArrowUpRight } from "lucide-react"

const services = [
    {
        id: "01",
        category: "Operations",
        title: "White-Glove Housekeeping",
        desc: "50-point turnover inspections and hotel-grade linens ensuring pure perfection.",
        image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2000&auto=format&fit=crop" // Crisp bright linens in dark room
    },
    {
        id: "02",
        category: "Revenue",
        title: "Dynamic Pricing AI",
        desc: "Algorithmic rate adjustments offering 40% higher returns than fixed pricing.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop" // Abstract data/tech on dark screen
    },
    {
        id: "03",
        category: "Design",
        title: "Interior Curation",
        desc: "Bespoke furniture packages and art sourcing to create viral, desire-driven spaces.",
        image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=2000&auto=format&fit=crop" // Dark Green Velvet Sofa (Perfect match!)
    },
    {
        id: "04",
        category: "Concierge",
        title: "Guest Experience",
        desc: "24/7 localized support, from private chef bookings to exclusive local guides.",
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000&auto=format&fit=crop" // Cocktails/Luxury dark moody
    }
]

export function Services() {
    const [activeId, setActiveId] = useState("01")

    return (
        <section id="services" className="py-24 bg-background relative overflow-hidden">
            {/* Subtle Background Texture */}
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/noise.png')" }}></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <Reveal>
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                        <div className="space-y-4">
                            <span className="text-accent text-sm font-bold tracking-widest uppercase">Our Expertise</span>
                            <h2 className="text-4xl md:text-6xl font-serif text-white font-medium leading-[1.1]">
                                The Art of <br /> Hosting.
                            </h2>
                        </div>
                        <p className="max-w-md text-slate-400 text-lg leading-relaxed">
                            We view property management not as a logistical task, but as a high-touch hospitality service.
                        </p>
                    </div>
                </Reveal>

                {/* Expandable Flex Layout - The "Greenish" Pro Design */}
                <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[600px]">
                    {services.map((service) => {
                        const isActive = activeId === service.id
                        return (
                            <motion.div
                                key={service.id}
                                layout
                                onClick={() => setActiveId(service.id)}
                                onHoverStart={() => setActiveId(service.id)}
                                className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ease-in-out border border-white/5 
                    ${isActive ? "lg:flex-[3.5] bg-white/5" : "lg:flex-1 bg-transparent"} 
                    h-[300px] lg:h-auto shrink-0`}
                            >
                                {/* Background Image - Only full opacity when active, dark fade when inactive */}
                                <div
                                    className={`absolute inset-0 bg-cover bg-center transition-all duration-700
                     ${isActive ? "opacity-100 scale-100 grayscale-0" : "opacity-40 scale-110 grayscale"}`}
                                    style={{ backgroundImage: `url('${service.image}')` }}
                                />

                                {/* Heavy Gradient Overlays for Text Readability */}
                                <div className={`absolute inset-0 bg-gradient-to-t from-[#05161A] via-[#05161A]/50 to-transparent transition-opacity duration-500
                    ${isActive ? "opacity-90" : "opacity-80 lg:opacity-60"}`}
                                />

                                {/* Content Layer */}
                                <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end">
                                    {/* Top Number */}
                                    <div className="absolute top-6 right-6 lg:top-8 lg:right-8 lg:left-8 lg:right-auto">
                                        <span className={`text-4xl lg:text-5xl font-serif font-light transition-colors duration-300
                            ${isActive ? "text-accent" : "text-white/20"}`}>
                                            {service.id}
                                        </span>
                                    </div>

                                    {/* Text Content */}
                                    <div className="relative z-10 space-y-3">
                                        {isActive && (
                                            <motion.span
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="text-accent text-xs font-bold tracking-[0.2em] uppercase block"
                                            >
                                                {service.category}
                                            </motion.span>
                                        )}

                                        <h3 className={`font-serif text-2xl md:text-3xl text-white transition-all duration-300 
                            ${isActive ? "scale-100 origin-left" : "lg:-rotate-90 lg:origin-bottom-left lg:absolute lg:bottom-10 lg:left-10 lg:w-[300px] lg:text-nowrap"}`}>
                                            {service.title}
                                        </h3>

                                        {isActive && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: "auto" }}
                                                className="space-y-4 pt-2"
                                            >
                                                <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-lg">
                                                    {service.desc}
                                                </p>
                                                <button className="flex items-center gap-2 text-white text-sm font-semibold group w-fit">
                                                    <span className="border-b border-accent pb-0.5 group-hover:text-accent transition-colors">See Details</span>
                                                    <ArrowUpRight className="w-4 h-4 text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                                </button>
                                            </motion.div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
