import { useState } from "react";
import { Shield, X, Phone, Calendar, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat Panel */}
      {isOpen && (
        <div className="w-80 rounded-2xl shadow-2xl overflow-hidden border border-border animate-scale-in"
          style={{ background: "hsl(var(--foreground))" }}>
          {/* Header */}
          <div className="relative p-5 pb-4" style={{ background: "hsl(var(--foreground))" }}>
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              style={{ background: "hsl(var(--foreground) / 0.3)" }}
            >
              <X className="w-3.5 h-3.5" />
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
              className="flex items-center gap-3 w-full px-4 py-3 rounded-full border border-primary/30 text-primary-foreground font-body text-sm font-medium hover:border-primary hover:bg-primary/10 transition-all duration-200 group"
            >
              <Calendar className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
              Book Your Appointment
            </a>

            <a
              href="mailto:info@vigsprojmgt.com.au"
              className="flex items-center gap-3 w-full px-4 py-3 rounded-full border border-primary/30 text-primary-foreground font-body text-sm font-medium hover:border-primary hover:bg-primary/10 transition-all duration-200 group"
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
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
        style={{ background: "hsl(var(--primary))" }}
        aria-label="Open chat"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-primary-foreground" />
        ) : (
          <Shield className="w-7 h-7 text-primary-foreground" />
        )}
      </button>
    </div>
  );
};

export default ChatWidget;
