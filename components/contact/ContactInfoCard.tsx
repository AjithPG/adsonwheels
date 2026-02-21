"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { contactInfo, contactQuickLinks, socialLinks } from "@/data/data";
import * as LucideIcons from "lucide-react";

export default function ContactInfoCard() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.3 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-100 h-full flex flex-col"
        >
            <div className="mb-10">
                <h3 className="font-poppins font-bold text-2xl text-gray-900 mb-3">
                    Other Ways to Reach Us
                </h3>
                <p className="text-gray-500 text-sm">
                    Prefer a direct line? Here&apos;s how you can connect with our team.
                </p>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-8 flex-1"
            >
                <motion.div variants={itemVariants} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Email</p>
                        <a href={`mailto:${contactInfo.email}`} className="text-sm text-gray-800 hover:text-blue-600 transition font-medium">
                            {contactInfo.email}
                        </a>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Phone</p>
                        <a href={`tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}`} className="text-sm text-gray-800 hover:text-blue-600 transition font-medium">
                            {contactInfo.phone}
                        </a>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Address</p>
                        <p className="text-sm text-gray-800 font-medium">
                            {contactInfo.address}
                        </p>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Business Hours</p>
                        <p className="text-sm text-gray-800 font-medium">
                            {contactInfo.hours}
                        </p>
                    </div>
                </motion.div>
            </motion.div>

            <hr className="border-gray-200 my-8" />

            <div className="mb-8">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Follow Us</p>
                <div className="flex gap-3">
                    {socialLinks.map(({ icon: Icon, href, label }) => (
                        <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-blue-600 hover:border-blue-300 transition shadow-sm"
                        >
                            <Icon className="w-4 h-4" />
                        </a>
                    ))}
                </div>
            </div>

            <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Quick Links</p>
                <div className="flex flex-col gap-3">
                    {contactQuickLinks.map((link) => {
                        const IconComponent = (LucideIcons as any)[link.icon];
                        return (
                            <Link key={link.label} href={link.href} className="text-sm text-gray-700 hover:text-cyan-600 transition flex items-center gap-2 font-medium">
                                {IconComponent && <IconComponent className="w-4 h-4 text-cyan-600" />}
                                {link.label}
                            </Link>
                        )
                    })}
                </div>
            </div>
        </motion.div>
    );
}
