"use client";

import { motion } from "framer-motion";
import { statsBar } from "@/data/data";

export default function StatsBar() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    return (
        <section className="bg-linear-to-br from-blue-600 to-cyan-400 py-12 lg:py-16">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 lg:gap-0 lg:divide-x lg:divide-blue-400/50"
                >
                    {statsBar.map((stat, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="flex flex-col items-center lg:px-8 text-center"
                        >
                            <div className="font-poppins font-bold text-4xl md:text-5xl text-white mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm font-semibold text-blue-50 mb-1">
                                {stat.label}
                            </div>
                            <div className="text-xs text-blue-100/80">
                                {stat.sublabel}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
