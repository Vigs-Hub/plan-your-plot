import { Check, ArrowRight } from "lucide-react";

const outcomes = [
  {
    title: "Clear Build Potential",
    description: "Know the realistic yield, height limits, and design options your site can support—based on actual planning controls, not assumptions or guesswork.",
  },
  {
    title: "Known Constraints",
    description: "Every overlay, setback, easement, and heritage consideration mapped and explained so there are no surprises during design or approval.",
  },
  {
    title: "Known Risks",
    description: "Geotechnical issues, service clashes, flood zones, and buildability concerns identified upfront—before they become expensive problems.",
  },
  {
    title: "Your Next Steps",
    description: "A practical roadmap tailored to your goals, whether you proceed to design, seek DA approval, or decide to hold off.",
  },
  {
    title: "Clarity on Costs",
    description: "Understand the true cost drivers of your site including servicing, earthworks, and structural requirements—so your budget reflects reality.",
  },
  {
    title: "Faster Approvals",
    description: "Enter the DA process with professionally prepared reports and surveys that councils expect, reducing back-and-forth and approval delays.",
  },
];

const WhatYouGet = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container-narrow">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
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
              className="group flex items-start gap-5 p-8 bg-background rounded-xl border-2 border-border shadow-card hover:shadow-soft transition-all duration-300 hover:border-primary"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <Check className="w-6 h-6 text-primary" />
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
