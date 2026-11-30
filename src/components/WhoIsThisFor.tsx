import { Building2, TrendingUp, ShoppingBag, Hammer, Home } from "lucide-react";

const audiences = [
  { icon: Home, label: "Property Owners", description: "Maximize your site's potential" },
  { icon: Building2, label: "Small Developers", description: "Validate before you commit" },
  { icon: TrendingUp, label: "Investors", description: "Assess feasibility with confidence" },
  { icon: ShoppingBag, label: "Buyers Pre-Purchase", description: "Know what you're buying" },
  { icon: Hammer, label: "Builders", description: "Scope sites for clients accurately" },
];

const WhoIsThisFor = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container-wide">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
            Who This Is For
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-foreground">
            Property Development Feasibility for <span className="italic">Everyone</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {audiences.map((audience, index) => (
            <div
              key={audience.label}
              className="group p-6 bg-background rounded-xl border border-border/50 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <audience.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-lg text-foreground mb-2">{audience.label}</h3>
              <p className="text-sm text-muted-foreground font-body">{audience.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoIsThisFor;
