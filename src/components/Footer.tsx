import { Shield } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container-wide section-padding py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            <span className="font-display text-lg text-foreground">Building Clarity Pack</span>
          </div>

          <div className="flex items-center gap-4 font-body text-sm">
            <Link to="/terms-of-service" className="text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <span className="text-border">|</span>
            <Link to="/privacy-policy" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
          </div>

          <div className="text-sm text-muted-foreground font-body text-center md:text-right space-y-1">
            <p>© 2026 Vigs IP Pty Ltd All Rights Reserved.</p>
            <p>Marketed by <a href="https://www.digitalgracemarketing.com.au" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.digitalgracemarketing.com.au</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
