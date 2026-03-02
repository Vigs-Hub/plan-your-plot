import { Helmet } from "react-helmet-async";
import ChatWidget from "@/components/ChatWidget";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhoIsThisFor from "@/components/WhoIsThisFor";
import WhatsIncluded from "@/components/WhatsIncluded";
import WhyThisMatters from "@/components/WhyThisMatters";
import WhatYouGet from "@/components/WhatYouGet";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Site Feasibility & Protection Reports | Building Clarity Pack</title>
        <meta
          name="description"
          content="Get pre-design certainty before spending on architects. Comprehensive site feasibility reports including town planning, geotechnical surveys, and infrastructure assessment."
        />
        <meta
          name="keywords"
          content="site feasibility, town planning, geotechnical report, property development, building assessment, site constraints"
        />
        <link rel="canonical" href="https://sitecertainty.com" />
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
        <ChatWidget />
      </div>
    </>
  );
};

export default Index;
