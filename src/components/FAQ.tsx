import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";

const answerLinks: Record<string, { text: string; href: string }> = {
  "What can I build on my land?": { text: "Site Feasibility & Protection Pack", href: "/property-development-feasibility-report" },
  "Can I build a duplex on my land?": { text: "your site's planning controls", href: "/can-i-build-a-duplex-on-my-land-nsw" },
};

function linkedAnswer(faq: { question: string; answer: string }) {
  const link = answerLinks[faq.question];
  if (!link) return faq.answer;
  const index = faq.answer.indexOf(link.text);
  if (index < 0) return faq.answer;
  return <>{faq.answer.slice(0, index)}<Link to={link.href} className="text-primary hover:underline">{link.text}</Link>{faq.answer.slice(index + link.text.length)}</>;
}

export const faqs = [
  {
    question: "What can I build on my land?",
    answer:
      "It depends on your site's planning controls, overlays and constraints. Your Site Feasibility & Protection Pack shows the realistic yield, height limits and design options your site can support, based on actual planning controls, not assumptions or guesswork, along with practical architect concept options and what councils will actually support.",
  },
  {
    question: "Can I build a duplex on my land?",
    answer:
      "That depends on your site's planning controls, overlays, easements, services and buildability. The pack maps every overlay, setback, easement and heritage consideration, identifies geotechnical issues, service clashes and flood zones, and gives you yield ranges (not fantasy numbers) and what councils will actually support, so you know before you spend on design.",
  },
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
              <AccordionContent forceMount className="text-foreground/70 pb-5 [[data-state=closed]_&]:hidden">
                {linkedAnswer(faq)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p>
          Thinking of subdividing your property? Visit {" "}
          <a href="https://www.subdivisionhelp.com.au/" className="text-primary hover:underline">subdivisionhelp.com.au</a>
        </p>
      </div>
    </section>
  );
};

export default FAQ;
