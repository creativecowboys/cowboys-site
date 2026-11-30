import type { Metadata } from "next";
import ServiceClient, { type ServiceData } from "@/components/ServiceClient";
import { VIDEO_SHANA, VIDEO_VICTOR } from "@/components/night-ride/home-content";
import { breadcrumb, graph, serviceSchema } from "@/lib/seo";

export const metadata: Metadata = {
    title: "Video, Photography & Graphic Design for Businesses",
    description:
        "Video, photography and graphic design for businesses across the Southeast. We shoot on site at your business, facility or job site.",
    alternates: { canonical: "/media-creation" },
    openGraph: {
        title: "Video, Photography & Graphic Design for Businesses | Creative Cowboys",
        description: "Video production, business photography and graphic design, shot on location.",
    },
};

const faqs = [
    { q: "What kind of content do you produce?", a: "Brand videos, testimonials, product and team photography, graphic design for ads and print, and short videos for Reels, TikTok and YouTube Shorts. All of it is made to match your brand." },
    { q: "How does the production process work?", a: "It starts with a discovery call and a creative brief. Then we shoot, edit and deliver the files, and help you fit them into your posting schedule." },
    { q: "Do you shoot on location in West Georgia?", a: "Yes. We are based in Villa Rica and shoot on site at your business, facility or job site across West Georgia, so the content looks like you." },
];

const data: ServiceData = {
    eyebrow: "Video · Photo · Design",
    titleLead: "Content that",
    titleHighlight: "tells your story.",
    subhead:
        "Video, photography and graphic design for businesses across the Southeast. We film your team, your work and your place of business, so customers see who they would be hiring.",
    featuresHeading: "What we create.",
    features: [
        { label: "Business video", desc: "Brand videos, testimonials, product showcases and explainers that tell your story and build trust with new customers." },
        { label: "Photography", desc: "Photos of your team, your facility, your products and your work, ready for your website, your Google profile and your ads." },
        { label: "Graphic design", desc: "Print and digital design for ads, brochures, signs, presentations and brand materials, all matched to your brand." },
        { label: "Social media content", desc: "Content sized for Instagram, Facebook, TikTok and LinkedIn, ready to publish." },
        { label: "Reels and short video", desc: "Short videos for Instagram Reels, TikTok and YouTube Shorts, cut from your shoot." },
        { label: "How a shoot works", desc: "A discovery call, a creative brief, the shoot, then editing and delivery. We also help you plan when to post it." },
    ],
    marquee: ["Video", "Photography", "Graphic design", "Reels", "On location", "Villa Rica, GA"],
    faqs,
    ctaHeadline: "Let's make something worth watching.",
    ctaSub: "Free consultation. Tell us what you sell and we will plan the content that helps sell it.",
    heroImage: { src: "/night-ride/hero/media-creation.jpg", position: "92% 45%" },
    results: [],
    videos: [VIDEO_VICTOR, VIDEO_SHANA],
    videosLede: "Two client videos we filmed and edited. They are talking about the websites we built for them.",
    hideSteps: true,
    reviews: true,
    secondary: { label: "Watch client videos", href: "#stories" },
};

const pageSchema = graph(
    breadcrumb("Video, Photography & Graphic Design", "/media-creation"),
    serviceSchema({
        name: "Media Creation",
        serviceType: "Video Production, Photography and Graphic Design",
        description:
            "Video production, business photography, graphic design and social media content for businesses across the Southeast. Shot on location at your business, facility or job site.",
        path: "/media-creation",
    }),
    {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
    },
);

export default function MediaCreationPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
            <ServiceClient data={data} />
        </>
    );
}
