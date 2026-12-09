import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";

export function ReportArticle({ title, children }: { title: string; children: ReactNode }) {
  return <div className="min-h-screen bg-background"><Header /><main className="pt-16 md:pt-20"><article className="container-narrow section-padding text-lg leading-relaxed text-foreground/90 [&_p]:mb-6 [&_h2]:mt-14 [&_h2]:mb-6 [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-foreground md:[&_h2]:text-4xl [&_h3]:mt-8 [&_h3]:mb-4 [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:text-foreground"><h1 className="text-4xl md:text-5xl font-display text-foreground font-bold leading-tight mb-8">{title}</h1>{children}</article></main><Footer /></div>;
}

export function ReportActions() {
  return <div className="flex flex-col sm:flex-row flex-wrap gap-4 my-10"><Button variant="hero" size="xl" className="whitespace-normal h-auto min-h-14 px-6 py-3" asChild><Link to="/request-assessment">Request Your Site Assessment<ArrowRight className="w-5 h-5" /></Link></Button><Button variant="heroOutline" size="xl" className="whitespace-normal h-auto min-h-14 px-6 py-3" asChild><a href="tel:+61489901297"><Phone className="w-5 h-5" />Call 0489 901 297</a></Button></div>;
}

export function ReportFAQ({ faqs }: { faqs: readonly { question: string; answer: string }[] }) {
  return <><h2>Frequently asked questions</h2><Accordion type="single" collapsible className="w-full">{faqs.map((faq, index) => <AccordionItem key={faq.question} value={`item-${index}`} className="border-border bg-background px-6 mb-3 rounded-lg shadow-sm"><AccordionTrigger className="text-left text-foreground hover:no-underline hover:text-foreground/80 py-5 font-medium">{faq.question}</AccordionTrigger><AccordionContent forceMount className="text-foreground/70 pb-5 [[data-state=closed]_&]:hidden">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></>;
}
