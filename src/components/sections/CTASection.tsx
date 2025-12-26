import { Button } from "@/components/ui/button";
import { ArrowRight, Rocket } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 lg:py-32 bg-hero relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="w-20 h-20 rounded-2xl bg-accent-gradient mx-auto mb-8 flex items-center justify-center shadow-glow animate-float">
            <Rocket className="w-10 h-10 text-accent-foreground" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Launch Your
            <br />
            <span className="text-gradient">Startup Journey?</span>
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-primary-foreground/70 mb-10 max-w-2xl mx-auto">
            Join hundreds of African entrepreneurs who've successfully raised funding 
            and built thriving businesses on Startup Arena.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl" className="group">
              Start for Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="hero-outline" size="xl">
              Schedule a Demo
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 pt-8 border-t border-primary-foreground/10">
            <p className="text-sm text-primary-foreground/50 mb-4">
              Trusted by leading institutions
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
              <span className="text-primary-foreground font-semibold">Bank of Africa</span>
              <span className="text-primary-foreground font-semibold">NMB Bank</span>
              <span className="text-primary-foreground font-semibold">CRDB Bank</span>
              <span className="text-primary-foreground font-semibold">Vodacom</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
