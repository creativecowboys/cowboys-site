import type { Metadata } from "next";
import ServiceClient, { type ServiceData } from "@/components/ServiceClient";
import { RESULT_JBJ, RESULT_MCKINLEY } from "@/components/night-ride/service-content";
import { breadcrumb, graph, serviceSchema } from "@/lib/seo";

export const metadata: Metadata = {
    title: "Local SEO Services: Rank in the Map Pack",
    description:
        "Local SEO for contractors, law firms and service businesses across the Southeast. Google Business Profile work, citation cleanup, review requests and service-area pages that rank.",
    alternates: { canonical: "/local-seo" },
    openGraph: {
        title: "Local SEO Services: Rank in the Map Pack | Creative Cowboys",
        description:
            "Google Business Profile work, citation cleanup, review requests and service-area pages. Local SEO for businesses that depend on the phone ringing.",
    },
};

const faqs = [
    {
        q: "Can I rank in a city where I don't have an office?",
        a: "On the map, no. Google ranks map results by how close the business is to the person searching, so you need a real address in that city. In the regular results below the map, yes. That is what service-area pages are for, and those results can bring in a large share of the traffic.",
    },
    {
        q: "How long does local SEO take?",
        a: "Google Business Profile work can move rankings in 4 to 8 weeks, because Google already trusts the profile. Service-area pages take longer, usually 3 to 6 months, and more in a competitive metro.",
    },
    {
        q: "Why do my listings show different addresses on different sites?",
        a: "Old listings stay up until someone fixes them. If you moved or changed your phone number, the old details are still in directories that Google checks against your profile, and the mismatch weakens your ranking. Cleaning that up is usually the first thing we do.",
    },
    {
        q: "Do reviews affect rankings, or only conversions?",
        a: "Both. Review count, rating and how recent the reviews are all feed the map ranking, and most people use them to choose between the three businesses Google shows. For a service business with no storefront, reviews are the strongest signal you control.",
    },
];

const data: ServiceData = {
    eyebrow: "Local SEO · Map Pack",
    titleLead: "Own the map",
    titleHighlight: "in your market.",
    subhead:
        "When somebody needs a roofer, a plumber or an attorney, they open Google and pick from the three businesses on the map. Local SEO is the work that gets you into those three, and ranks you below the map for every town you serve.",
    featuresHeading: "What local SEO involves.",
    features: [
        {
            label: "Google Business Profile",
            desc: "We fill in your categories, services, attributes, photos, products and posts, and keep them current. Most businesses leave half of the profile blank.",
        },
        {
            label: "Citation cleanup",
            desc: "We find every listing that still shows an old address or a dead phone number and correct it. Listings that disagree with each other are a common reason a business ranks lower than it should.",
        },
        {
            label: "Reviews",
            desc: "We set up a way to ask every happy customer at the right moment, and we reply to the reviews that come in. Count, rating and how recent they are all affect where you show on the map.",
        },
        {
            label: "Service-area pages",
            desc: "Each town you serve gets its own page with real local detail. Google treats copied pages with only the city name changed as thin content, and those can hurt the whole site.",
        },
        {
            label: "Local links",
            desc: "Links from chambers, trade associations, local press, suppliers and community sponsorships. A link from your own region helps local rankings more than a generic directory listing.",
        },
        {
            label: "Call and rank tracking",
            desc: "We track rankings by town, Google Business Profile activity and phone calls, so you can see which towns bring in work and which need more attention.",
        },
    ],
    marquee: ["Map pack", "Google Business Profile", "Citations", "Reviews", "Service areas", "Local links"],
    faqs,
    ctaHeadline: "Ready to show up on the map?",
    ctaSub: "Free consultation. We pull up your current local visibility and tell you what is holding it back.",
    heroImage: { src: "/night-ride/hero/local-seo.jpg", position: "92% 45%" },
    pricing: "SEO packages start at $297 a month.",
    results: [RESULT_JBJ, RESULT_MCKINLEY],
    reviews: true,
};

const pageSchema = graph(
    breadcrumb("Local SEO", "/local-seo"),
    serviceSchema({
        name: "Local SEO Services",
        serviceType: "Local Search Engine Optimization",
        description:
            "Local SEO for service businesses across the Southeast: Google Business Profile work, citation cleanup, review requests, service-area pages and local link building.",
        path: "/local-seo",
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

export default function LocalSEOPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
            <ServiceClient data={data} />
        </>
    );
}
