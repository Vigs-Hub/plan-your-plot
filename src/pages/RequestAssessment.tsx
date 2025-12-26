import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Shield, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const RequestAssessment = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Request Submitted",
        description: "We'll be in touch within 24 hours to discuss your site assessment.",
      });
    }, 1000);
  };

  return (
    <>
      <Helmet>
        <title>Request Site Assessment | SiteCertainty</title>
        <meta name="description" content="Request your Site Feasibility & Protection Pack. Get clarity on what you can build before spending thousands on architects." />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-50">
          <div className="container-wide px-6 md:px-8 lg:px-12">
            <div className="flex items-center justify-between h-16 md:h-20">
              <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span className="font-body text-sm">Back to Home</span>
              </Link>
              <div className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-accent" />
                <span className="font-display text-xl text-foreground">SiteCertainty</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="section-padding">
          <div className="container-narrow">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Left Column - Info */}
              <div>
                <span className="text-sm font-medium text-accent uppercase tracking-wider mb-4 block">
                  Get Started
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-display text-foreground mb-6">
                  Request Your Site Assessment
                </h1>
                <p className="text-lg text-muted-foreground font-body mb-8">
                  Fill out the form and our team will be in touch within 24 hours to discuss your site and how we can help.
                </p>

                <div className="space-y-4 mb-8">
                  {[
                    "Professional site feasibility analysis",
                    "All constraints mapped and explained",
                    "Risk identification before costly mistakes",
                    "Clear roadmap for your next steps",
                    "Fee credited if you proceed with us"
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80 font-body">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="p-6 rounded-xl bg-card border-2 border-border">
                  <p className="text-sm text-muted-foreground font-body">
                    <span className="font-medium text-foreground">Flat-fee service:</span> Know exactly what you're paying upfront. No hidden costs, no hourly billing surprises.
                  </p>
                </div>
              </div>

              {/* Right Column - Form */}
              <div className="bg-card rounded-2xl border-2 border-border p-8 lg:p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Smith" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@example.com" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="0400 000 000" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Site Address</Label>
                    <Input id="address" placeholder="123 Example Street, Suburb VIC 3000" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="goals">What are your goals for this site?</Label>
                    <Textarea 
                      id="goals" 
                      placeholder="E.g., I'm looking to develop townhouses, or I want to understand what's possible before purchasing..."
                      rows={4}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    variant="hero" 
                    size="xl" 
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Request"}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center font-body">
                    By submitting, you agree to be contacted about your site assessment request.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default RequestAssessment;
