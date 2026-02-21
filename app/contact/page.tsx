import { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfoCard from "@/components/contact/ContactInfoCard";

export const metadata: Metadata = {
    title: "Contact Us",
    description: "Get in touch with the AdsOnWheels team. Whether you're a driver or advertiser, we're here to help.",
    openGraph: {
        title: "Contact Us | AdsOnWheels",
        description: "Reach out to AdsOnWheels — we're happy to help drivers and advertisers get started.",
        url: "https://adsonwheels.com/contact",
    },
};

export default function ContactPage() {
    return (
        <main className="flex flex-col min-h-screen bg-white">
            <ContactHero />

            <section className="py-16 md:py-24 relative overflow-hidden">
                {/* Subtle background blob for the contact section */}
                <div className="absolute top-0 right-0 w-full h-full overflow-hidden -z-10 bg-white pointer-events-none">
                    <div className="absolute top-10 right-[-5%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-[100px] opacity-70" />
                </div>

                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 xl:gap-16 items-start">

                        {/* Left Column: Formik Form */}
                        <div className="order-2 lg:order-1 w-full max-w-2xl mx-auto lg:max-w-none">
                            <ContactForm />
                        </div>

                        {/* Right Column: Contact Info & Quick Links */}
                        <div className="order-1 lg:order-2 w-full max-w-2xl mx-auto lg:max-w-none lg:sticky lg:top-32">
                            <ContactInfoCard />
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );
}
