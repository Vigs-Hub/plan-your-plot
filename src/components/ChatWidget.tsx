import { useState } from "react";
import { Shield, X, Phone, Calendar, MessageCircle } from "lucide-react";

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="w-80 rounded-2xl shadow-2xl overflow-hidden border border-border animate-scale-in"
        style={{ background: "hsl(var(--foreground))" }}>
        {/* Header */}
        <div className="relative p-5 pb-4" style={{ background: "hsl(var(--foreground))" }}>
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center transition-colors opacity-50 hover:opacity-100"
            style={{ color: "hsl(var(--primary-foreground))" }}
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Logo circle */}
          <div className="flex justify-center mb-3">
            <div className="w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center"
              style={{ background: "hsl(var(--foreground) / 0.4)" }}>
              <Shield className="w-7 h-7 text-primary" />
            </div>
          </div>

          <div className="text-center">
            <h3 className="font-display text-lg text-primary-foreground leading-tight">
              Welcome to Building Clarity Pack 👋
            </h3>
            <p className="text-sm mt-1 font-body" style={{ color: "hsl(var(--primary-foreground) / 0.7)" }}>
              Have any questions? Our team is here to help!
            </p>
          </div>
        </div>

        {/* CTAs */}
        <div className="p-4 space-y-3" style={{ background: "hsl(var(--foreground))" }}>
          <a
            href="/request-assessment"
            className="flex items-center justify-center gap-3 w-full px-4 py-3 rounded-full border border-primary/30 text-primary-foreground font-body text-sm font-medium hover:border-primary hover:bg-primary/10 transition-all duration-200 group"
          >
            <Calendar className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            Book Your Appointment
          </a>

          <a
            href="mailto:info@vigsprojmgt.com.au"
            className="flex items-center justify-center gap-3 w-full px-4 py-3 rounded-full border border-primary/30 text-primary-foreground font-body text-sm font-medium hover:border-primary hover:bg-primary/10 transition-all duration-200 group"
          >
            <MessageCircle className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            Talk with Sales
          </a>

          <p className="text-center text-xs font-body" style={{ color: "hsl(var(--primary-foreground) / 0.5)" }}>
            Need a free quote? We respond online!
          </p>

          <a
            href="tel:+61000000000"
            className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-full font-body text-sm font-semibold transition-all duration-200 hover:opacity-90"
            style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default ChatWidget;
