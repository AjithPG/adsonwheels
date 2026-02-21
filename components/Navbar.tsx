"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { navLinks } from "@/data/data";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
} from "@/components/ui/sheet";
import Image from "next/image";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
                }`}
        >
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
                <div className="flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/company-logo.png" alt="Logo" width={150} height={150} />
                    </Link>

                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href || (pathname === "/" && link.href === "/#");
                            return (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    className={`font-medium transition-colors ${isActive ? "text-[#00A3FF]" : "text-gray-600 hover:text-[#00A3FF]"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="hidden md:block">
                        <Button asChild className=" text-base bg-linear-to-r from-blue-500 to-cyan-500 text-white px-6 py-2.5 rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-all h-11">
                            <Link href="/contact">Get Started</Link>
                        </Button>
                    </div>

                    <div className="md:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <Menu className="w-6 h-6" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent>
                                <SheetTitle className="sr-only">Menu</SheetTitle>
                                <div className="flex flex-col gap-6 mt-10">
                                    {navLinks.map((link) => {
                                        const isActive = pathname === link.href || (pathname === "/" && link.href === "/#");
                                        return (
                                            <Link
                                                key={link.label}
                                                href={link.href}
                                                className={`text-lg font-medium ${isActive ? "text-[#00A3FF]" : "text-gray-900"
                                                    }`}
                                            >
                                                {link.label}
                                            </Link>
                                        );
                                    })}
                                    <Button className="mt-4 rounded-full bg-[#00A3FF] text-white w-full py-6 text-base font-medium">
                                        Get Started
                                    </Button>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </header>
    );
}
