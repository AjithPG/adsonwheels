import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
    weight: ["400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--font-poppins",
});

export const metadata: Metadata = {
    title: {
        default: "AdsOnWheels — Advertising in Motion",
        template: "%s | AdsOnWheels",
    },
    description: siteConfig.description,
    keywords: [
        "mobile advertising",
        "car wrap advertising",
        "earn while driving",
        "vehicle advertising",
    ],
    icons: {
        icon: [
            { url: "/favicon.ico" },                          // browser tab (legacy)
            { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
            { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        ],
        apple: [
            { url: "/apple-touch-icon.png", sizes: "180x180" }, // iOS home screen
        ],
        other: [
            { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#1A73E8" },
        ],
    },
    openGraph: {
        title: "AdsOnWheels — Advertising in Motion",
        description: "Turn your daily commute into revenue. Join 5000+ drivers earning with AdsOnWheels.",
        url: siteConfig.url,
        siteName: siteConfig.name,
        images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "AdsOnWheels — Advertising in Motion",
        description: "Turn your daily commute into revenue.",
        images: [siteConfig.ogImage],
    },
    robots: { index: true, follow: true },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${poppins.variable} font-sans antialiased text-gray-500`}>
                <Navbar />
                <main className="min-h-screen">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
