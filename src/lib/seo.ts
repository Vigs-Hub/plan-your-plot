export const siteUrl = "https://www.buildingclaritypack.com.au";

export const pageMetadata = {
  "/": {
    "url": "https://www.buildingclaritypack.com.au/",
    "title": "Property Development Feasibility Report | Building Clarity Pack",
    "description": "Know what you can build before you spend on architects. A site feasibility pack covering planning controls, constraints, geotechnical and services checks."
  },
  "/request-assessment": {
    "url": "https://www.buildingclaritypack.com.au/request-assessment",
    "title": "Request a Site Assessment | Building Clarity Pack",
    "description": "Request a site assessment for your Site Feasibility & Protection Pack. Our team will be in touch within 24 hours to discuss your site. Flat-fee entry service."
  },
  "/privacy-policy": {
    "url": "https://www.buildingclaritypack.com.au/privacy-policy",
    "title": "Privacy Policy | Building Clarity Pack",
    "description": "How Vigs Project Management collects, uses and protects your personal information when you use Building Clarity Pack, under the Australian Privacy Principles."
  },
  "/terms-of-service": {
    "url": "https://www.buildingclaritypack.com.au/terms-of-service",
    "title": "Terms of Service | Building Clarity Pack",
    "description": "The terms that apply when you use the Building Clarity Pack website and the site feasibility services provided by Vigs Project Management."
  },
  "/property-development-feasibility-report": {
    url: "https://www.buildingclaritypack.com.au/property-development-feasibility-report",
    title: "Property Development Feasibility Report NSW | Building Clarity Pack",
    description: "A property development feasibility report for NSW sites: services, survey, geotech, planning controls, overlays, concept options and yield ranges.",
  },
  "/can-i-build-a-duplex-on-my-land-nsw": {
    url: "https://www.buildingclaritypack.com.au/can-i-build-a-duplex-on-my-land-nsw",
    title: "Can I Build a Duplex on My Land in NSW? | Building Clarity Pack",
    description: "Whether you can build a duplex in NSW depends on zoning, lot size and width, council controls, the Low Rise Housing Diversity Code, overlays and services.",
  }
} as const;

export function pageSchema(
  page: { url: string; title: string; description: string },
  faqs: readonly { question: string; answer: string }[] = [],
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: "Building Clarity Pack",
        inLanguage: "en-AU",
        publisher: {
          "@id": "https://www.vigsprojectmanagement.com.au/#Organization",
          name: "VIGS Project Management",
          url: "https://www.vigsprojectmanagement.com.au/",
        },
      },
      {
        "@type": "WebPage",
        "@id": `${page.url}#webpage`,
        url: page.url,
        name: page.title,
        description: page.description,
        inLanguage: "en-AU",
        isPartOf: { "@id": `${siteUrl}/#website` },
        publisher: { "@id": "https://www.vigsprojectmanagement.com.au/#Organization" },
      },
      ...(faqs.length > 0 ? [{
        "@type": "FAQPage",
        mainEntity: faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      }] : []),
    ],
  };
}
