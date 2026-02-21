"use client";

import { motion, Variants } from "framer-motion";
import { features } from "@/data/data";
import { Card, CardContent } from "@/components/ui/card";

export default function FeaturesSection() {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" },
        },
    };

    return (
        <section id="features" className="py-20 md:py-32 bg-gray-50/50">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-6"
                    >
                        Why Choose AdsOnWheels?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-xl text-gray-500"
                    >
                        The most effective way to reach your audience where they are — on
                        the road.
                    </motion.p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
                >
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div key={index} variants={itemVariants} className="h-full bg-linear-to-br from-blue-50 to-cyan-50 border border-blue-100 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100 transition rounded-2xl ">
                                <Card className="group p-8">
                                    <CardContent>
                                        <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                            <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                                        </div>
                                        <h3 className="font-poppins font-semibold text-xl text-gray-900 mb-3">
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-500 leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
