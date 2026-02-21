import Link from "next/link";
import { siteConfig } from "@/config/site";
import { footerLinks, socialLinks } from "@/data/data";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";

export default function Footer() {
    return (
        <footer className="bg-slate-900 border-t border-slate-800 text-gray-400">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Col */}
                    <div className="flex flex-col gap-6">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-600 text-xl font-bold">
                                <Image src="/fav-icon.png" alt="Logo" width={200} height={200} />
                            </div>
                            <span className="font-poppins font-bold text-xl text-white">
                                {siteConfig.name}
                            </span>
                        </Link>
                        <p className="text-sm">{siteConfig.description}</p>
                        <div className="flex items-center gap-4 mt-2">
                            {socialLinks.map((link) => {
                                const Icon = link.icon;
                                return (
                                    <Link
                                        key={link.label}
                                        href={link.href}
                                        className="text-gray-400 hover:text-white transition-colors"
                                    >
                                        <Icon className="w-5 h-5" />
                                        <span className="sr-only">{link.label}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                    {/* Links Cols */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">For Drivers</h3>
                        <ul className="flex flex-col gap-3">
                            {footerLinks.drivers.map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-sm hover:text-white transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6">For Advertisers</h3>
                        <ul className="flex flex-col gap-3">
                            {footerLinks.advertisers.map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-sm hover:text-white transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6">Company</h3>
                        <ul className="flex flex-col gap-3">
                            {footerLinks.company.map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-sm hover:text-white transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <Separator className="bg-slate-800 max-w-6xl mx-auto" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl py-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm">
                    © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
                </p>
                <div className="flex items-center gap-6 text-sm">
                    <Link href="#" className="hover:text-white transition-colors">
                        Privacy Policy
                    </Link>
                    <Link href="#" className="hover:text-white transition-colors">
                        Terms of Service
                    </Link>
                    <Link href="#" className="hover:text-white transition-colors">
                        Cookie Policy
                    </Link>
                </div>
            </div>
        </footer>
    );
}
