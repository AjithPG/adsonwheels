"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { heroStats } from "@/data/data";
import Link from "next/link";

export default function HeroSection() {
    const fadeUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden relative" id="hero">
            {/* Background radial gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-white">
                <div className="absolute top-[-10%] left-[-5%] w-[60%] h-[60%] bg-[#00C6FF]/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-blue-100/30 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                    {/* Left Column Content */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        transition={{ staggerChildren: 0.1 }}
                        className="flex flex-col items-start text-left"
                    >
                        <motion.div variants={fadeUp} transition={{ delay: 0.0 }}>
                            <Badge
                                variant="secondary"
                                className="bg-linear-to-r from-blue-100 to-cyan-100 border border-blue-200 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4"
                            >
                                <span>🚗</span> Transform Your Drive Into Revenue
                            </Badge>
                        </motion.div>

                        <motion.h1
                            variants={fadeUp}
                            transition={{ delay: 0.1 }}
                            className="font-poppins font-bold text-5xl md:text-6xl lg:text-[72px] text-[#111827] leading-[1.1] mb-6 tracking-tight"
                        >
                            Advertising in <br className="hidden md:block" />
                            <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Motion</span>
                        </motion.h1>

                        <motion.p
                            variants={fadeUp}
                            transition={{ delay: 0.2 }}
                            className="text-lg md:text-xl text-gray-500 mb-10 max-w-[480px] leading-relaxed"
                        >
                            Connect brands with drivers. Turn everyday commutes into powerful
                            mobile billboards. Earn money while you drive.
                        </motion.p>

                        <motion.div
                            variants={fadeUp}
                            transition={{ delay: 0.3 }}
                            className="flex flex-col sm:flex-row gap-4 mb-14 w-full sm:w-auto"
                        >
                            <Button
                                asChild
                                size="lg"
                                className="bg-linear-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2 group"
                            >
                                <Link href="/contact">Start Earning Today <ArrowRight className="w-5 h-5 ml-1" /></Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="bg-white text-slate-900 px-8 py-4 rounded-xl border-2 border-slate-200 hover:border-blue-300 transition-all"
                            >
                                <Link href="/contact">Advertise With Us</Link>
                            </Button>
                        </motion.div>

                        <motion.div
                            variants={fadeUp}
                            transition={{ delay: 0.4 }}
                            className="flex flex-wrap justify-between w-full sm:w-auto items-center gap-y-6"
                        >
                            {heroStats.map((stat, index) => (
                                <div key={index} className="flex items-center">
                                    <div className="flex flex-col ">
                                        <span className="font-poppins font-bold text-3xl md:text-4xl text-gray-900 mb-1">
                                            {stat.value}
                                        </span>
                                        <span className="text-sm text-gray-500 font-medium whitespace-nowrap">
                                            {stat.label}
                                        </span>
                                    </div>
                                    {index < heroStats.length - 1 && (
                                        <div className="w-px h-12 bg-gray-200 mx-6 md:mx-8 hidden sm:block" />
                                    )}
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right Column Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                        className="relative w-full max-w-[600px] ml-auto lg:max-w-none mt-8 lg:mt-0"
                    >
                        {/* Soft background glow matching image shape */}
                        <div className="absolute inset-0 bg-[#00C6FF]/10 blur-[60px] rounded-[48px] scale-[1.1] md:scale-[0.85] -z-10 translate-x-4 translate-y-4" />

                        <div className="relative aspect-4/3 w-full rounded-3xl overflow-hidden shadow-2xl ring-1 ring-gray-900/5">
                            <Image
                                src="/hero-image.png"
                                alt="Car interior driving at night with city bokeh"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
