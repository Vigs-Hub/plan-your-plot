import { Helmet } from "react-helmet-async";
import { pageMetadata, pageSchema } from "@/lib/seo";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhoIsThisFor from "@/components/WhoIsThisFor";
import WhatsIncluded from "@/components/WhatsIncluded";
import WhyThisMatters from "@/components/WhyThisMatters";
import WhatYouGet from "@/components/WhatYouGet";
import FAQ, { faqs } from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  const page = pageMetadata["/"];
  return (
    <>
      <Helmet>
        <link rel="preload" as="image" href="/images/hero-1280.webp" imageSrcSet="/images/hero-640.webp 640w, /images/hero-1280.webp 1280w, /images/hero-1920.webp 1920w" imageSizes="100vw" fetchPriority="high" />
        <title>{page.title}</title>
        <meta name="description" content={page.description} />
        <link rel="canonical" href={page.url} />
        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={page.url} />
        <meta name="twitter:title" content={page.title} />
        <meta name="twitter:description" content={page.description} />
        <script type="application/ld+json">{JSON.stringify(pageSchema(page, faqs))}</script>
        <meta
          name="keywords"
          content="site feasibility, town planning, geotechnical report, property development, building assessment, site constraints"
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16 md:pt-20">
          <Hero />
          <WhoIsThisFor />
          <WhatsIncluded />
          <WhyThisMatters />
          <WhatYouGet />
          <CTA />
          <FAQ />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
