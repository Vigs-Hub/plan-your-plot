import { Check, ArrowRight } from "lucide-react";

const outcomes = [
  {
    title: "Clear Build Potential",
    description: "Understand exactly what's possible on your site",
  },
  {
    title: "Known Constraints",
    description: "Every limitation documented and explained",
  },
  {
    title: "Known Risks",
    description: "Potential issues identified before they cost you",
  },
  {
    title: "Your Next Steps",
    description: "A clear path forward, whatever you decide",
  },
  {
    title: "Clarity on Costs",
    description: "Real numbers to plan your budget with confidence",
  },
  {
    title: "Faster Approvals",
    description: "Avoid delays with council-ready documentation",
  },
];

const WhatYouGet = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container-narrow">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-accent uppercase tracking-wider mb-4 block">
            What You Walk Away With
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-foreground">
            Certainty, Not Confusion
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {outcomes.map((outcome, index) => (
            <div
              key={index}
              className="group flex items-start gap-5 p-8 bg-background rounded-xl border border-border/50 shadow-card hover:shadow-soft transition-all duration-300 hover:border-accent/30"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                <Check className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-xl text-foreground mb-2">
                  {outcome.title}
                </h3>
                <p className="text-muted-foreground font-body">
                  {outcome.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;
