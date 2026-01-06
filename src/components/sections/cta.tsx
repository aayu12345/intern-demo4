"use client"

import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import { CheckCircle2 } from "lucide-react"

export function CTA() {
    const benefits = [
        "Comprehensive Property Assessment",
        "Revenue Optimization Opportunities",
        "No Commitment Required",
    ]

    return (
        <section id="contact" className="py-32 relative bg-background overflow-hidden">
            {/* Full Width Background Image - Forest Modern Exterior to match Hero */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=2600&auto=format&fit=crop')" }}
            />
            {/* Heavy Dark Overlay for Text Readability - Increased opacity */}
            <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

            <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10">
                <div className="bg-surface/40 backdrop-blur-xl rounded-3xl p-6 sm:p-8 md:p-16 border border-white/10 shadow-2xl overflow-hidden relative">

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8 text-center lg:text-left">
                            <Reveal>
                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white leading-tight drop-shadow-lg">
                                    Ready to Maximize <span className="text-accent underline decoration-accent/30 underline-offset-8">Returns?</span>
                                </h2>
                            </Reveal>
                            <Reveal delay={0.1}>
                                <p className="text-slate-200 text-lg font-light leading-relaxed drop-shadow-md">
                                    Book a specialized strategy session with our experts. We'll analyze your portfolio and show you exactly where you're leaving money on the table.
                                </p>
                            </Reveal>

                            <Reveal delay={0.2}>
                                <ul className="space-y-4 mt-6 inline-block text-left">
                                    {benefits.map((benefit, i) => (
                                        <li key={i} className="flex items-center gap-4 text-white font-medium">
                                            <CheckCircle2 className="w-6 h-6 text-accent shrink-0 drop-shadow-md" />
                                            <span className="text-base drop-shadow-md">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                        </div>

                        <Reveal delay={0.3}>
                            <div className="bg-black/60 p-6 sm:p-8 rounded-2xl border border-white/10 backdrop-blur-md shadow-2xl">
                                <form className="space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div className="space-y-2">
                                            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">First Name</label>
                                            <input type="text" className="w-full h-12 px-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:border-accent focus:bg-white/20 focus:ring-1 focus:ring-accent outline-none transition-all" placeholder="John" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Last Name</label>
                                            <input type="text" className="w-full h-12 px-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:border-accent focus:bg-white/20 focus:ring-1 focus:ring-accent outline-none transition-all" placeholder="Doe" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Email Address</label>
                                        <input type="email" className="w-full h-12 px-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:border-accent focus:bg-white/20 focus:ring-1 focus:ring-accent outline-none transition-all" placeholder="john@company.com" />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Message</label>
                                        <textarea className="w-full h-32 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:border-accent focus:bg-white/20 focus:ring-1 focus:ring-accent outline-none transition-all resize-none" placeholder="Tell us about your property goals..."></textarea>
                                    </div>

                                    <Button variant="gold" size="lg" className="w-full h-12 text-base font-semibold shadow-lg hover:brightness-110">
                                        Request Strategy Session
                                    </Button>
                                </form>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    )
}
