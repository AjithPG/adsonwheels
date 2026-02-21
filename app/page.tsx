import { Metadata } from "next";
import { siteConfig } from "@/config/site";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
    title: "Home",
};

export default function Home() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "AdsOnWheels",
        url: siteConfig.url,
        description: siteConfig.description,
        logo: `${siteConfig.url}/logo.svg`,
        sameAs: [
            "https://twitter.com/adsonwheels",
            "https://linkedin.com/company/adsonwheels",
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <HeroSection />
            {/* <StatsBar /> */}
            <FeaturesSection />
            <HowItWorksSection />
            <CTASection />
        </>
    );
}
