export const siteUrl = "https://www.buildingclaritypack.com.au";

export const pageMetadata = {
  "/": {
    "url": "https://www.buildingclaritypack.com.au/",
    "title": "Site Feasibility & Protection Pack | Building Clarity Pack",
    "description": "Know what you can build before you spend on architects. A site feasibility pack covering planning controls, constraints, geotechnical and services checks."
  },
  "/request-assessment": {
    "url": "https://www.buildingclaritypack.com.au/request-assessment",
    "title": "Request Site Assessment | Building Clarity Pack",
    "description": "Request your Site Feasibility & Protection Pack. Our team will be in touch within 24 hours to discuss your site. Flat-fee entry service."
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
  }
} as const;

export function pageSchema(page: { url: string; title: string; description: string }) {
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
    ],
  };
}
