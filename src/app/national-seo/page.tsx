import type { Metadata } from "next";
import ServiceClient, { type ServiceData } from "@/components/ServiceClient";
import { breadcrumb, graph, serviceSchema } from "@/lib/seo";

export const metadata: Metadata = {
    title: "National SEO for Manufacturers & B2B",
    description:
        "National organic SEO for manufacturers, distributors and B2B companies that sell beyond their zip code. Technical SEO, product and category pages, and content that ranks for the way buyers search.",
    alternates: { canonical: "/national-seo" },
    openGraph: {
        title: "National SEO for Manufacturers & B2B | Creative Cowboys",
        description:
            "For companies whose customers aren't down the street. Technical SEO, category pages and content built for long, specific B2B searches.",
    },
};

const faqs = [
    {
        q: "How is national SEO different from local SEO?",
        a: "Local SEO is about distance. You compete to be one of three businesses on a map for people near you. National SEO has no map and no advantage for being close, so it comes down to site structure, content depth and links. The work, the timeline and the reporting are all different.",
    },
    {
        q: "We're a manufacturer. Does SEO apply to us?",
        a: "Yes, and it tends to work well. Industrial buyers search with long, specific terms: part numbers, specs, materials, tolerances and applications. Few sites have content built to answer those searches, so a well-organized catalog and good technical content can rank for them.",
    },
    {
        q: "How long before we see anything?",
        a: "Longer than local SEO. Technical fixes can show movement in 6 to 10 weeks. Competitive national terms usually take 6 to 12 months. Be wary of anyone who promises a national number one ranking in 90 days.",
    },
    {
        q: "Do you handle sites with thousands of product pages?",
        a: "Yes, that is a large part of this work. A big catalog depends on how easily Google can crawl it, its internal links, its category structure, and templates that produce pages different enough from each other to rank.",
    },
];

const data: ServiceData = {
    eyebrow: "National & Organic SEO",
    titleLead: "Rank beyond",
    titleHighlight: "your zip code.",
    subhead:
        "Some businesses don't sell to the town they're in. Manufacturers, distributors and B2B suppliers compete with companies three states away, and the map pack does nothing for them. National SEO depends on site structure, content depth and links from other sites.",
    featuresHeading: "How we approach it.",
    features: [
        {
            label: "Technical SEO",
            desc: "Crawling, indexing, site speed, internal links and URL structure. On a large catalog, these decide which of your pages Google looks at.",
        },
        {
            label: "Category and product pages",
            desc: "Category pages are often the most underused pages on a manufacturer's site. We build them out so they rank for the searches buyers make.",
        },
        {
            label: "Buyer keyword research",
            desc: "Industrial and B2B buyers search with long, specific terms such as part numbers, specs, materials and applications. Each term has low volume, and hundreds of them together can bring more buyers than one broad keyword.",
        },
        {
            label: "Technical content",
            desc: "Spec comparisons, application guides, selection charts and troubleshooting pages. Engineers use this content, and other sites link to it.",
        },
        {
            label: "Competitor gap analysis",
            desc: "We list what your competitors rank for that you don't, where their content is thin, and which of those gaps you can win with the authority your site has now.",
        },
        {
            label: "Reporting on inquiries",
            desc: "We report on qualified inquiries and the search terms that produced them. Rankings and traffic are in the report too, as the steps that lead there.",
        },
    ],
    marquee: ["Technical SEO", "Category pages", "B2B search", "Manufacturing", "Link building", "Large catalogs"],
    faqs,
    ctaHeadline: "Selling past your city limits?",
    ctaSub: "Free consultation. We look at how your site is built and tell you how far organic search can take it.",
    heroImage: { src: "/night-ride/hero/national-seo.jpg", position: "92% 45%" },
    reviews: true,
};

const pageSchema = graph(
    breadcrumb("National SEO", "/national-seo"),
    serviceSchema({
        name: "National SEO Services",
        serviceType: "National Organic Search Engine Optimization",
        description:
            "National organic SEO for manufacturers, distributors, and B2B companies: technical SEO and site architecture, category and product page strategy, B2B keyword research, technical content, and competitive gap analysis.",
        path: "/national-seo",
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

export default function NationalSEOPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
            <ServiceClient data={data} />
        </>
    );
}
