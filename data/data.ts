import { Target, BarChart2, ShieldCheck, Smartphone, Zap, DollarSign } from "lucide-react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

export const navLinks = [
    { label: "Features", href: "/#features" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Contact Us", href: "/contact" },
];

export const heroStats = [
    { value: "5000+", label: "Active Drivers" },
    { value: "200+", label: "Brand Partners" },
    { value: "50M+", label: "Monthly Impressions" },
];

export const statsBar = [
    { value: "$800", label: "Average Monthly Earnings", sublabel: "Per driver" },
    { value: "300%", label: "Campaign ROI", sublabel: "Average increase" },
    { value: "150+", label: "Cities Covered", sublabel: "Nationwide" },
    { value: "4.9/5", label: "Customer Satisfaction", sublabel: "From 2000+ reviews" },
];

export const features = [
    {
        icon: DollarSign,
        title: "Earn While You Drive",
        description: "Transform your daily commute into a revenue stream. Get paid for every mile you drive with our ads.",
    },
    {
        icon: Target,
        title: "Targeted Campaigns",
        description: "Smart matching algorithms connect brands with the right demographics and geographic areas.",
    },
    {
        icon: BarChart2,
        title: "Real-Time Analytics",
        description: "Track impressions, reach, and engagement with our comprehensive dashboard and reporting tools.",
    },
    {
        icon: ShieldCheck,
        title: "Safe & Secure",
        description: "Professional installation and removal. Damage-free wraps that protect your vehicle's paint.",
    },
    {
        icon: Smartphone,
        title: "Easy Management",
        description: "Manage campaigns, track earnings, and communicate with our mobile app. Everything at your fingertips.",
    },
    {
        icon: Zap,
        title: "Quick Setup",
        description: "Get started in 48 hours. Simple onboarding process for both drivers and advertisers.",
    },
];

export const driversSteps = [
    { title: "Sign Up", description: "Create your account and submit your vehicle details. Quick approval process." },
    { title: "Get Matched", description: "We match you with relevant brands based on your location and driving patterns." },
    { title: "Get Wrapped", description: "Professional installation of vehicle wrap at our certified partner locations." },
    { title: "Start Earning", description: "Drive normally and watch your earnings grow. Get paid monthly via direct deposit." },
];

export const advertisersSteps = [
    { title: "Define Your Campaign", description: "Set your target audience, budget, and geographic reach." },
    { title: "Design Your Ad", description: "Work with our design team or upload your own creative assets." },
    { title: "Launch & Track", description: "Go live and monitor real-time performance metrics and ROI." },
];

export const footerLinks = {
    drivers: ["How It Works", "Earnings Calculator", "Requirements", "Sign Up"],
    advertisers: ["Case Studies", "Pricing", "Coverage Map", "Get Started"],
    company: ["About Us", "Blog", "Careers", "Contact"],
};

export const socialLinks = [
    { icon: FaFacebook, href: "#", label: "Facebook" },
    { icon: FaTwitter, href: "#", label: "Twitter" },
    { icon: FaInstagram, href: "#", label: "Instagram" },
    { icon: FaLinkedin, href: "#", label: "LinkedIn" },
];

export const contactInfo = {
    email: "hello@adsonwheels.com",
    phone: "+1 (800) 555-ADS",
    address: "Kochi Kerala",
    hours: "Mon – Fri, 9:00 AM – 6:00 PM IST",
};

export const contactQuickLinks = [
    { label: "Become a Driver", href: "/#how-it-works", icon: "Car" },
    { label: "Advertise With Us", href: "/#features", icon: "Megaphone" },
    { label: "FAQ", href: "/#faq", icon: "HelpCircle" },
];
