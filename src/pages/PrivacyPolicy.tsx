import { Helmet } from "react-helmet-async";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const PrivacyPolicy = () => {
  const page = pageMetadata["/privacy-policy"];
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
          <h1 className="text-4xl md:text-5xl font-display text-foreground mb-8">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-8 font-body">Last updated: 22 February 2026</p>

          <div className="prose prose-lg max-w-none font-body text-foreground/85 space-y-6">
            <h2 className="text-2xl font-display text-foreground mt-10">1. Introduction</h2>
            <p>Vigs Project Management ("we", "us", "our") is committed to protecting your personal information in accordance with the Australian Privacy Principles (APPs) under the Privacy Act 1988 (Cth). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use the Building Clarity Pack services.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">2. Information We Collect</h2>
            <p>We may collect the following types of personal information:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Name and contact details (email address, phone number, postal address)</li>
              <li>Property and site details relevant to your assessment request</li>
              <li>Payment and billing information</li>
              <li>Communications and correspondence with us</li>
              <li>Website usage data (cookies, IP address, browser type)</li>
            </ul>

            <h2 className="text-2xl font-display text-foreground mt-10">3. How We Use Your Information</h2>
            <p>We use your personal information to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide and deliver our site feasibility and building protection services</li>
              <li>Process payments and manage accounts</li>
              <li>Communicate with you about your projects and our services</li>
              <li>Improve our website and services</li>
              <li>Comply with legal and regulatory obligations</li>
            </ul>

            <h2 className="text-2xl font-display text-foreground mt-10">4. Disclosure of Information</h2>
            <p>We may share your personal information with:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Third-party service providers who assist in delivering our Services (e.g., payment processors, cloud hosting providers)</li>
              <li>Professional advisers such as lawyers and accountants</li>
              <li>Government authorities where required by law</li>
            </ul>
            <p>We do not sell, rent, or trade your personal information to third parties for marketing purposes.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">5. Data Security</h2>
            <p>We take reasonable steps to protect your personal information from misuse, interference, loss, unauthorised access, modification, or disclosure. This includes using secure servers, encryption, and access controls.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">6. Cookies</h2>
            <p>Our website may use cookies and similar technologies to enhance your experience. You can manage cookie preferences through your browser settings. Disabling cookies may affect the functionality of our website.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">7. Your Rights</h2>
            <p>Under the Australian Privacy Principles, you have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate or outdated information</li>
              <li>Request deletion of your personal information (subject to legal requirements)</li>
              <li>Lodge a complaint about our handling of your information</li>
            </ul>

            <h2 className="text-2xl font-display text-foreground mt-10">8. Retention</h2>
            <p>We retain your personal information only for as long as necessary to fulfil the purposes for which it was collected, or as required by law. When no longer needed, we will securely destroy or de-identify your information.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">9. Third-Party Links</h2>
            <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of those websites and encourage you to review their privacy policies.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">10. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date.</p>

            <h2 className="text-2xl font-display text-foreground mt-10">11. Contact Us</h2>
            <p>If you have questions or concerns about this Privacy Policy or wish to exercise your rights, contact us at:</p>
            <p>Vigs Project Management<br />ABN 82 691 676 678<br />Email: office@vigsprojectmanagement.com.au</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;
