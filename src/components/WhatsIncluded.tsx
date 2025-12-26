import { Zap, MapPin, Compass, FileCheck, Layers, Target } from "lucide-react";

const categories = [
  {
    title: "Site & Services Intelligence",
    icon: Zap,
    items: [
      "DBYD (Dial Before You Dig)",
      "Sewer location & depth",
      "Water main location",
      "Gas infrastructure",
      "Electrical mains",
      "NBN assets",
    ],
  },
  {
    title: "Physical & Planning Reality",
    icon: MapPin,
    items: [
      "Detailed feature & level survey",
      "Geotechnical report (buildability + cost risk)",
      "Town planning controls summary",
      "Constraint overlay review (flood, bushfire, heritage, etc.)",
    ],
  },
  {
    title: "Design Direction",
    icon: Compass,
    items: [
      "Practical architect concept options",
      "Yield ranges (not fantasy numbers)",
      "What councils will actually support",
    ],
  },
];

const WhatsIncluded = () => {
  return (
    <section id="whats-included" className="section-padding bg-primary text-primary-foreground scroll-mt-20">
      <div className="container-wide">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-accent uppercase tracking-wider mb-4 block">
            What's Included
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display">
            Protection-First Approach
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto font-body">
            Everything you need to understand your site's true potential before making major decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="relative p-8 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-6">
                <category.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-display text-primary-foreground mb-6">
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="flex items-start gap-3 text-primary-foreground/80 font-body"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatsIncluded;
