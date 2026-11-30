import type { Metadata } from "next";
import ServiceClient, { type ServiceData } from "@/components/ServiceClient";
import { breadcrumb, graph, serviceSchema } from "@/lib/seo";

export const metadata: Metadata = {
    title: "Brand Strategy & Identity for Small Businesses",
    description:
        "Brand identities for small businesses across the Southeast, from logo to launch. Positioning, visual identity and brand voice that make you the clear choice.",
    alternates: { canonical: "/brand-strategy" },
    openGraph: {
        title: "Brand Strategy & Identity for Small Businesses | Creative Cowboys",
        description: "Logo design, brand voice, visual identity and competitive positioning for Southeast small businesses.",
    },
};

const faqs = [
    { q: "What's included in a brand identity project?", a: "Usually a logo and visual identity, brand voice and messaging, a color palette and type system, and a brand guidelines document. That covers what you need to look consistent everywhere." },
    { q: "Do you do rebrands, or only new brands?", a: "Both. If your current brand no longer reflects your business, we rethink and rebuild it, and keep the recognition you have already earned." },
    { q: "Why does brand strategy matter for a small business?", a: "Clear positioning and a consistent look make you the clear choice for your ideal customer. They also make every ad, page and post work harder, because people recognize you." },
];

const data: ServiceData = {
    eyebrow: "Brand Strategy · Identity",
    titleLead: "A brand that",
    titleHighlight: "looks the part.",
    subhead:
        "Brand identities for small businesses across the Southeast, from logo to launch. We start with strategy and then design: your positioning, your voice and a visual system that make you the clear choice for the customers you want.",
    featuresHeading: "What we build.",
    features: [
        { label: "Logo and visual identity", desc: "A logo that fits your business and works everywhere you use it: print, web, signs and social." },
        { label: "Brand voice and messaging", desc: "How you sound matters as much as how you look. We define your tone, your tagline and your core messages." },
        { label: "Competitive positioning", desc: "We research your market and your competitors to find the position that makes you the clear choice for your ideal customer." },
        { label: "Brand guidelines", desc: "A brand standards guide, so your team, contractors and partners all present the brand the same way." },
        { label: "Visual design system", desc: "Color palette, typography, icons and layout patterns that give all your materials one consistent look." },
        { label: "Rebranding", desc: "If your current brand no longer fits your business, we rebuild it and keep the recognition you have already earned." },
    ],
    marquee: ["Logo design", "Brand voice", "Positioning", "Visual identity", "Strategy first", "Brand guidelines"],
    faqs,
    ctaHeadline: "Let's build a brand that sticks.",
    ctaSub: "Free consultation. We talk through where your brand is now and what a stronger one could do for you.",
    heroImage: { src: "/night-ride/hero/brand-strategy.jpg", position: "92% 45%" },
    results: [],
    hideSteps: true,
    work: {
        heading: <>Design work<br />you can visit.</>,
        lede: "Sites we designed and built for venues, realtors, builders and other local businesses. Click any of them to see the live site.",
    },
    reviews: true,
    secondary: { label: "See our work", href: "#work" },
};

const pageSchema = graph(
    breadcrumb("Brand Strategy & Identity", "/brand-strategy"),
    serviceSchema({
        name: "Brand Strategy & Identity",
        serviceType: "Brand Strategy and Visual Identity Design",
        description:
            "Brand strategy, logo design, visual identity, brand voice and competitive positioning for small businesses across the Southeast.",
        path: "/brand-strategy",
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

export default function BrandStrategyPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
            <ServiceClient data={data} />
        </>
    );
}
