import { Helmet } from "react-helmet-async";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { ArrowLeft, Shield, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const RequestAssessment = () => {
  const page = pageMetadata["/request-assessment"];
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
        {/* Header */}
        <header className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-50">
          <div className="container-wide px-6 md:px-8 lg:px-12">
            <div className="flex items-center justify-between h-16 md:h-20">
              <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span className="font-body text-sm">Back to Home</span>
              </Link>
              <div className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-accent" />
                <span className="font-display text-xl text-foreground">Building Clarity Pack</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="section-padding">
          <div className="container-narrow">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Left Column - Info */}
              <div>
                <span className="text-sm font-medium text-accent uppercase tracking-wider mb-4 block">
                  Get Started
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-display text-foreground mb-6">
                  Request Your Site Assessment
                </h1>
                <p className="text-lg text-muted-foreground font-body mb-8">
                  Fill out the form and our team will be in touch within 24 hours to discuss your site and how we can help.
                </p>

                <div className="space-y-4 mb-8">
                  {[
                    "Professional site feasibility analysis",
                    "All constraints mapped and explained",
                    "Risk identification before costly mistakes",
                    "Clear roadmap for your next steps",
                    "Fee credited if you proceed with us"
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80 font-body">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="p-6 rounded-xl bg-card border-2 border-border">
                  <p className="text-sm text-muted-foreground font-body">
                    <span className="font-medium text-foreground">Flat-fee service:</span> Know exactly what you're paying upfront. No hidden costs, no hourly billing surprises.
                  </p>
                </div>
              </div>

              {/* Right Column - Embedded Form */}
              <div className="rounded-2xl overflow-hidden" style={{ minHeight: '796px' }}>
                <iframe
                  src="https://go.vigsprojectmanagement.com.au/widget/form/PhI3jXBOXF9OPkMF20h3"
                  style={{ width: '100%', height: '796px', border: 'none', borderRadius: '20px' }}
                  id="inline-PhI3jXBOXF9OPkMF20h3"
                  data-layout="{'id':'INLINE'}"
                  data-trigger-type="alwaysShow"
                  data-trigger-value=""
                  data-activation-type="alwaysActivated"
                  data-activation-value=""
                  data-deactivation-type="neverDeactivate"
                  data-deactivation-value=""
                  data-form-name="Building Clarity Pack Lead form"
                  data-height="796"
                  data-layout-iframe-id="inline-PhI3jXBOXF9OPkMF20h3"
                  data-form-id="PhI3jXBOXF9OPkMF20h3"
                  title="Building Clarity Pack Lead form"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default RequestAssessment;
