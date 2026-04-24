import { useState } from "react";
import { Shield, X, Phone, Calendar, MessageCircle, ArrowLeft } from "lucide-react";

declare global {
  interface Window {
    LeadConnector?: { open: () => void };
  }
}

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [salesMode, setSalesMode] = useState(false);

  const handleTalkWithSales = () => {
    setSalesMode(true);
    // Reveal the GHL widget by adding class to body
    document.body.classList.add("ghl-widget-active");
    // Click the chat-widget launcher button inside shadow DOM
    setTimeout(() => {
      const chatWidget = document.querySelector("chat-widget");
      if (chatWidget?.shadowRoot) {
        const btn = chatWidget.shadowRoot.querySelector<HTMLElement>("button");
        if (btn) btn.click();
      }
    }, 200);
  };

  const handleBackToMenu = () => {
    setSalesMode(false);
    setIsOpen(true);
    // Hide the GHL widget again
    document.body.classList.remove("ghl-widget-active");
    const closeBtn = document.querySelector<HTMLElement>(
      '[data-widget-id="69a5a58de7bf961dfc3aa315"] [aria-label*="close"], .lc-close-button'
    );
    if (closeBtn) closeBtn.click();
  };

  // Sales mode: show only the "back to menu" button near the GHL widget
  if (salesMode) {
    return (
      <div className="fixed bottom-24 right-6 z-50">
        <button
          onClick={handleBackToMenu}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full shadow-lg font-body text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95"
          style={{ background: "hsl(var(--foreground))", color: "hsl(var(--primary-foreground))" }}
        >
          <ArrowLeft className="w-4 h-4 text-primary" />
          Back to menu
        </button>
      </div>
    );
  }

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div
        className="w-64 rounded-2xl shadow-2xl overflow-hidden border border-border animate-scale-in"
        style={{ background: "hsl(var(--foreground))" }}
      >
        {/* Header */}
        <div className="relative p-4 pb-3" style={{ background: "hsl(var(--foreground))" }}>
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full flex items-center justify-center transition-colors opacity-50 hover:opacity-100"
            style={{ color: "hsl(var(--primary-foreground))" }}
            aria-label="Close"
          >
            <X className="w-3 h-3" />
          </button>

          {/* Logo circle */}
          <div className="flex justify-center mb-2">
            <div
              className="w-11 h-11 rounded-full border-2 border-primary flex items-center justify-center"
              style={{ background: "hsl(var(--foreground) / 0.4)" }}
            >
              <Shield className="w-5 h-5 text-primary" />
            </div>
          </div>

          <div className="text-center">
            <h3 className="font-display text-base text-primary-foreground leading-tight">
              Welcome to Building Clarity Pack 👋
            </h3>
            <p className="text-xs mt-1 font-body" style={{ color: "hsl(var(--primary-foreground) / 0.7)" }}>
              Have any questions? Our team is here to help!
            </p>
          </div>
        </div>

        {/* CTAs */}
        <div className="p-3 space-y-2" style={{ background: "hsl(var(--foreground))" }}>
          <a
            href="https://go.vigsprojectmanagement.com.au/widget/bookings/riley-baird-personal-calendar-vvi5rrfo09906u4brvgte"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full px-3 py-2 rounded-full border border-primary/30 text-primary-foreground font-body text-xs font-medium hover:border-primary hover:bg-primary/10 transition-all duration-200 group"
          >
            <Calendar className="w-3.5 h-3.5 text-primary group-hover:scale-110 transition-transform" />
            Book Your Appointment
          </a>

          <button
            onClick={handleTalkWithSales}
            className="flex items-center justify-center gap-2 w-full px-3 py-2 rounded-full border border-primary/30 text-primary-foreground font-body text-xs font-medium hover:border-primary hover:bg-primary/10 transition-all duration-200 group"
          >
            <MessageCircle className="w-3.5 h-3.5 text-primary group-hover:scale-110 transition-transform" />
            Talk with Sales
          </button>

          <p className="text-center text-xs font-body" style={{ color: "hsl(var(--primary-foreground) / 0.5)" }}>
            Need a free quote? We respond online!
          </p>

          <a
            href="tel:+61450509215"
            className="flex items-center justify-center gap-2 w-full px-3 py-2 rounded-full font-body text-xs font-semibold transition-all duration-200 hover:opacity-90"
            style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}
          >
            <Phone className="w-3.5 h-3.5" />
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default ChatWidget;
