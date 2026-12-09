import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import RequestAssessment from "./pages/RequestAssessment";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ChatWidget from "./components/ChatWidget";
import ClientOnly from "./components/ClientOnly";
import PropertyDevelopmentFeasibilityReport from "./pages/PropertyDevelopmentFeasibilityReport";
import CanIBuildADuplexNSW from "./pages/CanIBuildADuplexNSW";

const queryClient = new QueryClient();

export const AppRoutes = () => (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/request-assessment" element={<RequestAssessment />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/property-development-feasibility-report" element={<PropertyDevelopmentFeasibilityReport />} />
            <Route path="/can-i-build-a-duplex-on-my-land-nsw" element={<CanIBuildADuplexNSW />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <ClientOnly><ChatWidget /></ClientOnly>
      </TooltipProvider>
    </QueryClientProvider>
);

const App = () => (
  <HelmetProvider>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </HelmetProvider>
);

export default App;
