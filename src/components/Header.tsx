import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container-wide px-6 md:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            <span className="font-display text-xl text-foreground">Building Clarity Pack</span>
          </a>
          {/* Navigation */}
          <div className="flex items-center gap-6">
            <a 
              href="#whats-included" 
              className="hidden md:block text-sm font-body text-muted-foreground hover:text-foreground transition-colors"
            >
              See What's Included
            </a>
            <Button variant="cta" size="default" asChild>
              <Link to="/request-assessment">Get Started</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
