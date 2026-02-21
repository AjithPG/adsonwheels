"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { driversSteps, advertisersSteps } from "@/data/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function HowItWorksSection() {
    const containerFade = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    const stepsVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 },
        },
    };

    const stepItemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
    };

    return (
        <section id="how-it-works" className="py-20 md:py-32 bg-white">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
                <div className="text-center max-w-3xl mx-auto mb-20 md:mb-32">
                    <motion.h2
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerFade}
                        className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-6"
                    >
                        How It Works
                    </motion.h2>
                    <motion.p
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerFade}
                        className="text-lg md:text-xl text-gray-500"
                    >
                        Getting started is simple. Follow these easy steps.
                    </motion.p>
                </div>

                {/* For Drivers Section - Image Left, Steps Right */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-28 md:mb-40">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7 }}
                        className="order-2 lg:order-1 relative rounded-3xl overflow-hidden shadow-2xl aspect-4/3 w-full"
                    >
                        <Image
                            src="/cab-driver.jpg"
                            alt="Driver in a car smiling"
                            fill
                            className="object-cover"
                        />
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={stepsVariants}
                        className="order-1 lg:order-2 flex flex-col"
                    >
                        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-none px-4 py-1.5 rounded-full w-fit mb-8 text-xl font-semibold">
                            For Drivers
                        </Badge>

                        <div className="flex flex-col gap-8 mb-10 relative">
                            <div className="absolute left-[15px] top-2 bottom-6 w-0.5 bg-blue-100/50 -z-10" />

                            {driversSteps.map((step, index) => (
                                <motion.div
                                    key={index}
                                    variants={stepItemVariants}
                                    className="flex gap-5 items-start"
                                >
                                    <div className="shrink-0 w-8 h-8 bg-linear-to-br from-blue-500 to-cyan-500 text-white rounded-full flex items-center justify-center font-bold">
                                        {index + 1}
                                    </div>
                                    <div>
                                        <h3 className="font-poppins font-semibold text-xl text-gray-900 mb-2">
                                            {step.title}
                                        </h3>
                                        <p className="text-gray-500 leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div variants={stepItemVariants}>
                            <Button size="lg" className="mt-8 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-all">
                                Start Earning Today
                            </Button>
                        </motion.div>
                    </motion.div>
                </div>

                {/* For Advertisers Section - Steps Left, Image Right */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={stepsVariants}
                        className="flex flex-col"
                    >
                        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-none px-4 py-1.5 rounded-full w-fit mb-8 text-xl font-semibold">
                            For Advertisers
                        </Badge>

                        <div className="flex flex-col gap-8 mb-10 relative">
                            <div className="absolute left-[15px] top-2 bottom-6 w-0.5 bg-cyan-100/50 -z-10" />

                            {advertisersSteps.map((step, index) => (
                                <motion.div
                                    key={index}
                                    variants={stepItemVariants}
                                    className="flex gap-5 items-start"
                                >
                                    <div className="shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-full flex items-center justify-center font-bold">
                                        {index + 1}
                                    </div>
                                    <div>
                                        <h3 className="font-poppins font-semibold text-xl text-gray-900 mb-2">
                                            {step.title}
                                        </h3>
                                        <p className="text-gray-500 leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div variants={stepItemVariants}>
                            <Button asChild size="lg" className="mt-8 bg-linear-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-all">
                                <Link href="/contact">Start Your Campaign</Link>
                            </Button>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7 }}
                        className="order-2 lg:order-1 relative rounded-3xl overflow-hidden shadow-2xl aspect-4/3 w-full"
                    >
                        <Image
                            src="/cab-driver.jpg"
                            alt="Driver in a car smiling"
                            fill
                            className="object-cover"
                        />
                        <Image src="/advertiser-dashboard.jpg" alt="Dashboard" fill className="object-cover" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
