"use client"

import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import { ArrowRight, Play } from "lucide-react"

export function Hero() {
    return (
        <section className="relative h-screen min-h-[800px] overflow-hidden bg-background">
            {/* Cinematic Background Image - Curated for 'Luxury Meets Nature' */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center animate-[slow-pan_30s_linear_infinite_alternate]"
                style={{
                    // Specific image: Expansive Modern Living Room opening up to Nature.
                    // Fits "Where Luxury Meets Nature" perfectly. High-end, airy, prestigious.
                    backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2600&auto=format&fit=crop')"
                }}
            />

            {/* Emerald Gradient Overlay */}
            <div className="absolute inset-0 z-10 bg-emerald-overlay opacity-90" />

            <div className="container mx-auto px-6 md:px-12 relative z-20 h-full flex flex-col justify-center">
                <Reveal>
                    <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-12 mt-20">

                        {/* Main Headline Area */}
                        <div className="max-w-4xl space-y-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/20 rounded-full bg-white/5 backdrop-blur-md">
                                <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                                <span className="text-xs uppercase tracking-widest text-foreground font-medium">Reimagining Hospitality</span>
                            </div>

                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white font-medium leading-[1.05] tracking-tight">
                                Where Luxury <br />
                                Meets <span className="italic text-accent">Nature.</span>
                            </h1>
                        </div>

                        {/* Right Side Description & CTA */}
                        <div className="max-w-md space-y-8 md:pb-4">
                            <p className="text-lg text-slate-300 leading-relaxed border-l border-accent/30 pl-6">
                                We curate exceptional short-term rental experiences that blend 5-star hotel standards with the authentic comfort of home.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button variant="gold" size="lg" className="h-14 px-8 text-base shadow-xl hover:shadow-2xl hover:shadow-accent/20">
                                    Partner With Us
                                </Button>
                                <div className="flex items-center gap-4 cursor-pointer group px-4">
                                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                                        <Play className="w-4 h-4 text-white fill-white" />
                                    </div>
                                    <span className="text-sm font-bold uppercase tracking-widest text-white group-hover:text-accent transition-colors">Watch Film</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>

            {/* Decorative 'Magazine' Footer Strip */}
            <div className="absolute bottom-0 left-0 right-0 h-24 border-t border-white/10 bg-black/20 backdrop-blur-sm z-20 flex items-center">
                <div className="container mx-auto px-6 md:px-12 flex justify-between items-center text-xs font-bold tracking-widest text-slate-400 uppercase">
                    <span>Est. 2024</span>
                    <span className="hidden md:inline-block">San Diego • Aspen • Tulum</span>
                    <span>Scroll for More</span>
                </div>
            </div>
        </section>
    )
}
