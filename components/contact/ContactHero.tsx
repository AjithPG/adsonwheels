"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export default function ContactHero() {
    const fadeUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    return (
        <section className="bg-gray-50 pt-32 pb-16 md:pt-40 md:pb-24 border-b border-gray-100">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl text-center">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    transition={{ staggerChildren: 0.1 }}
                    className="flex flex-col items-center"
                >
                    <motion.div variants={fadeUp}>
                        <Badge
                            variant="secondary"
                            className="bg-blue-100 text-[#00A3FF] rounded-full py-2 px-5 font-medium mb-6 transition-colors border-none shadow-sm text-sm"
                        >
                            📬 Get In Touch
                        </Badge>
                    </motion.div>

                    <motion.h1
                        variants={fadeUp}
                        className="font-poppins font-bold text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6"
                    >
                        We&apos;d Love to Hear From You
                    </motion.h1>

                    <motion.p
                        variants={fadeUp}
                        className="text-lg md:text-xl text-gray-500 max-w-2xl leading-relaxed"
                    >
                        Whether you&apos;re a driver ready to earn or a brand looking to advertise — our team is here to help.
                    </motion.p>
                </motion.div>
            </div>
        </section>
    );
}
