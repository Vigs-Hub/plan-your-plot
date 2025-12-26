import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center gradient-hero overflow-hidden">
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />
      
      <div className="container-wide section-padding relative z-10">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 opacity-0 animate-fade-up">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">Protection-First Approach</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display leading-[1.1] tracking-tight text-foreground mb-6 opacity-0 animate-fade-up animation-delay-100">
            What Can You <span className="italic text-primary">Actually</span> Build on Your Site?
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 opacity-0 animate-fade-up animation-delay-200 font-body leading-relaxed">
            Before you spend $10k–$30k on architects, months in redesign loops, or discover fatal site constraints—get constraint truth, not opinions.
          </p>

          {/* Value props */}
          <div className="flex flex-wrap gap-4 mb-10 opacity-0 animate-fade-up animation-delay-300">
            {["Clear build potential", "Known constraints", "Known risks", "Your next steps"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up animation-delay-400">
            <Button variant="hero" size="xl" asChild>
              <Link to="/request-assessment">
                Request Your Site Assessment
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>

          {/* Trust note */}
          <p className="mt-8 text-sm text-muted-foreground opacity-0 animate-fade-up animation-delay-500">
            Flat-fee entry service • Credited if you proceed to design, DA, or build
          </p>
        </div>
      </div>

      {/* Decorative element */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-[120%] opacity-5 hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-l from-foreground/20 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
