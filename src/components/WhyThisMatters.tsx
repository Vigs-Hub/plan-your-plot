import { AlertTriangle, XCircle } from "lucide-react";

const problems = [
  {
    problem: "Consultants 'discovering' problems later",
    reality: "Expensive delays and scope changes",
  },
  {
    problem: "Designs that can't be approved",
    reality: "Wasted architect fees and time",
  },
  {
    problem: "Structural or servicing cost blowouts",
    reality: "Budget overruns that kill projects",
  },
  {
    problem: "False feasibility assumptions",
    reality: "Bad investment decisions",
  },
];

const WhyThisMatters = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
              Why This Matters
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-foreground mb-6">
              Stop Problems <span className="italic">Before</span> They Start
            </h2>
            <p className="text-lg text-muted-foreground font-body leading-relaxed">
              Without proper upfront investigation, you're gambling with your investment. 
              Our protection-first approach reveals constraints before they become costly surprises.
            </p>
          </div>

          <div className="space-y-4">
            {problems.map((item, index) => (
              <div
                key={index}
                className="group p-6 bg-card rounded-xl border border-border/50 shadow-card hover:shadow-soft transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                    <XCircle className="w-5 h-5 text-destructive" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-foreground mb-1">
                      {item.problem}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body">
                      {item.reality}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyThisMatters;
