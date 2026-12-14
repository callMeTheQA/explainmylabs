import { getFaqs } from "@/lib/faq";
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { PRICE_USD, SUPPORT_EMAIL } from "@/lib/types";

export function JsonLd() {
  const siteUrl = getSiteUrl();
  const faqs = getFaqs();

  const graph = [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: SITE_NAME,
      url: siteUrl,
      email: SUPPORT_EMAIL,
      description: SITE_TAGLINE,
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#app`,
      name: SITE_NAME,
      applicationCategory: "HealthApplication",
      operatingSystem: "Web",
      url: siteUrl,
      description: SITE_DESCRIPTION,
      offers: {
        "@type": "Offer",
        price: PRICE_USD,
        priceCurrency: "USD",
        category: "one-time",
        description: "Full educational lab review unlock for one browser session",
      },
      featureList: [
        "Plain-English blood test explanation",
        "Compare values to printed reference ranges",
        "Questions to ask your clinician",
        "PDF and CSV export after unlock",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ];

  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
