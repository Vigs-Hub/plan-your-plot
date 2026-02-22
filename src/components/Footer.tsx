import { Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container-wide section-padding py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            <span className="font-display text-lg text-foreground">Building Clarity Pack</span>
          </div>

          <p className="text-sm text-muted-foreground font-body text-center md:text-right">
            © 2026 Vigs IP Pty Ltd All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
