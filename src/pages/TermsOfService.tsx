import { Helmet } from "react-helmet-async";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const TermsOfService = () => {
  const page = pageMetadata["/terms-of-service"];
  return (
    <>
      <Helmet>
        <title>{page.title}</title>
        <meta name="description" content={page.description} />
        <link rel="canonical" href={page.url} />
        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={page.url} />
        <meta name="twitter:title" content={page.title} />
        <meta name="twitter:description" content={page.description} />
        <script type="application/ld+json">{JSON.stringify(pageSchema(page))}</script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <div className="container-narrow section-padding">
          <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-8 font-body">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-display text-foreground mb-8">Terms of Service</h1>
          <p className="text-sm text-muted-foreground mb-8 font-body">Last updated: 22 February 2026</p>

          <div className="prose prose-lg max-w-none font-body text-foreground/85 space-y-6">
            <h2 className="text-2xl font-display text-foreground mt-10">1. Agreement to Terms</h2>
            <p>By accessing or using the Building Clarity Pack services provided by Vigs Project Management ("we", "us", "our"), you agree to be bound by these Terms of Service. If you do not agree, do not use our services.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">2. Services</h2>
            <p>We provide site feasibility assessments, building protection reports, and related project management consulting services ("Services"). All deliverables are provided for informational and planning purposes and do not constitute legal, engineering, or financial advice.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">3. Eligibility</h2>
            <p>You must be at least 18 years of age and have the legal capacity to enter into a binding agreement to use our Services.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">4. Fees and Payment</h2>
            <p>Fees for our Services will be quoted prior to engagement. All fees are in Australian Dollars (AUD) and are exclusive of GST unless stated otherwise. Payment is due in accordance with the terms specified in your quote or invoice.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">5. Intellectual Property</h2>
            <p>All reports, documents, and materials produced by us remain the intellectual property of Vigs Project Management until full payment is received. Upon payment, you receive a non-exclusive licence to use the deliverables for your personal or internal business purposes only.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">6. Limitation of Liability</h2>
            <p>To the maximum extent permitted by law, our total liability arising from or in connection with the Services is limited to the amount you paid for the specific Service giving rise to the claim. We are not liable for any indirect, incidental, special, or consequential damages.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">7. Disclaimer</h2>
            <p>Our reports and assessments are based on information available at the time of preparation. We do not guarantee the accuracy, completeness, or currency of any third-party data relied upon. Our Services do not replace independent legal, engineering, or financial advice.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">8. Cancellation and Refunds</h2>
            <p>You may cancel an engagement prior to commencement of work for a full refund. Once work has commenced, refunds will be assessed on a pro-rata basis at our discretion, less any costs already incurred.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">9. Privacy</h2>
            <p>Your use of our Services is also governed by our <Link to="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>, which is incorporated into these Terms by reference.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">10. Governing Law</h2>
            <p>These Terms are governed by the laws of Victoria, Australia. Any disputes will be subject to the exclusive jurisdiction of the courts of Victoria.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">11. Changes to Terms</h2>
            <p>We reserve the right to update these Terms at any time. Changes will be posted on this page with an updated revision date. Continued use of the Services constitutes acceptance of the revised Terms.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">12. Contact</h2>
            <p>For questions about these Terms, contact us at:</p>
            <p>Vigs Project Management<br />ABN 82 691 676 678<br />Email: office@vigsprojectmanagement.com.au</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsOfService;
