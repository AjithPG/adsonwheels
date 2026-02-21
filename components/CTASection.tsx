"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowBigRight, ArrowRight, ArrowRightToLine } from "lucide-react";
import Link from "next/link";

export default function CTASection() {
    return (
        <section className="py-20 md:py-24 bg-linear-to-r from-blue-600 to-cyan-400 relative overflow-hidden">
            {/* Decorative background circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="flex flex-col items-center"
                >
                    <h2 className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-6">
                        Ready to Get Started?
                    </h2>
                    <p className="text-lg md:text-xl text-blue-50 mb-10 max-w-2xl">
                        Join thousands of drivers and brands already benefiting from mobile advertising.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-6">
                        <Button
                            asChild
                            size="lg"
                            className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:bg-blue-50 transition-all font-semibold flex items-center gap-2 group shadow-lg"
                        >
                            <Link href="/contact">Sign Up as Driver <ArrowRight /></Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white/20 transition-all font-semibold"
                        >
                            <Link href="/contact">Advertise Your Brand</Link>
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
