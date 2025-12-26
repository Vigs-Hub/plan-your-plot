import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What exactly is included in a Site Feasibility Pack?",
    answer:
      "Your pack includes a comprehensive town planning assessment, geotechnical survey summary, infrastructure and services review, environmental constraints analysis, and a clear summary of all development limitations. You'll receive actionable insights specific to your property.",
  },
  {
    question: "How long does it take to receive my report?",
    answer:
      "Most Site Feasibility Packs are delivered within 5-7 business days. Complex sites with multiple constraints may take up to 10 business days. We'll confirm your timeline when you submit your request.",
  },
  {
    question: "Do I need this if I already have an architect?",
    answer:
      "Absolutely. Many clients come to us after their architect has already started—and discovered costly constraints mid-design. Getting your feasibility assessment first can save thousands in redesign fees and months of delays.",
  },
  {
    question: "What areas do you cover?",
    answer:
      "We currently provide Site Feasibility Packs for properties across Australia. Each report is tailored to your local council requirements and state-specific planning regulations.",
  },
  {
    question: "Can this replace a full planning application?",
    answer:
      "No—our pack is designed to inform your decisions before you invest in full applications. Think of it as your pre-design intelligence. It helps you understand what's possible so you can proceed with confidence, or pivot before spending more.",
  },
  {
    question: "What if my site has no major constraints?",
    answer:
      "That's great news—and valuable confirmation. You'll have documented evidence of your site's development potential, which can strengthen your position with lenders, partners, or when negotiating with builders.",
  },
];

const FAQ = () => {
  return (
    <section className="section-padding bg-accent/20">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get answers to common questions about our Site Feasibility Packs.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-border bg-background px-6 mb-3 rounded-lg shadow-sm"
            >
              <AccordionTrigger className="text-left text-foreground hover:no-underline hover:text-foreground/80 py-5 font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-foreground/70 pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
