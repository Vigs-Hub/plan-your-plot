import { Button } from "@/components/ui/button";
import { ArrowRight, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="section-padding gradient-dark relative overflow-hidden">
      {/* Background pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(hsl(var(--primary-foreground)) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="container-narrow relative z-10">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 mb-8">
            <Shield className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-primary-foreground/90">Protection-First Service</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-primary-foreground mb-6">
            Get a Site Feasibility <br className="hidden md:block" />
            <span className="italic text-accent">& Protection Pack</span>
          </h2>

          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto mb-10 font-body">
            Flat-fee entry service that gives you everything you need to make informed decisions. 
            The fee is credited if you proceed to design, DA, or build with us.
          </p>

          <Button variant="hero" size="xl" className="mb-6" asChild>
            <Link to="/request-assessment">
              Request Your Site Assessment
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>

          <p className="text-sm text-primary-foreground/50 font-body">
            No obligation • Professional report • Clear next steps
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
