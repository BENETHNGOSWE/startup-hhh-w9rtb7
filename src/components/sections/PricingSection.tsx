import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";

const plans = [
  {
    name: "Freemium",
    price: "Free",
    period: "Forever",
    description: "Perfect for getting started and exploring the platform",
    features: [
      { name: "Basic registration & profile", included: true },
      { name: "Upload compliance documents", included: true },
      { name: "Sample project templates", included: true },
      { name: "1-2 introductory mentorship sessions", included: true },
      { name: "Limited training materials", included: true },
      { name: "Wallet account creation", included: true },
      { name: "Full mentorship package", included: false },
      { name: "Priority campaign placement", included: false },
      { name: "Advanced analytics", included: false },
    ],
    cta: "Get Started Free",
    featured: false,
  },
  {
    name: "Premium",
    price: "$49",
    period: "/month",
    description: "For serious entrepreneurs ready to scale",
    features: [
      { name: "Everything in Freemium", included: true },
      { name: "Full mentorship package", included: true },
      { name: "Priority onboarding", included: true },
      { name: "Enhanced project templates", included: true },
      { name: "Pitch deck training & polishing", included: true },
      { name: "Multiple campaign launches", included: true },
      { name: "Advanced analytics dashboard", included: true },
      { name: "Priority exhibition placement", included: true },
      { name: "Financial planning tools", included: true },
    ],
    cta: "Upgrade to Premium",
    featured: true,
  },
  {
    name: "Investor",
    price: "$1,000",
    period: "one-time + annual fee",
    description: "For limited partners ready to invest",
    features: [
      { name: "Full platform access", included: true },
      { name: "Deal pipeline notifications", included: true },
      { name: "Priority startup access", included: true },
      { name: "Investment performance analytics", included: true },
      { name: "Digital contracts", included: true },
      { name: "Automated reporting", included: true },
      { name: "Due diligence reports", included: true },
      { name: "Exclusive investor events", included: true },
      { name: "Direct founder access", included: true },
    ],
    cta: "Become an Investor",
    featured: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 lg:py-32 bg-subtle-gradient">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            Pricing Plans
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Choose Your
            <span className="text-gradient"> Path</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Start free and upgrade as you grow. Transparent pricing with no hidden fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                plan.featured
                  ? "bg-hero text-primary-foreground shadow-strong scale-105"
                  : "bg-card border border-border shadow-medium"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent-gradient text-accent-foreground text-sm font-semibold">
                  Recommended
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-xl font-semibold mb-2 ${plan.featured ? "text-primary-foreground" : "text-foreground"}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl font-bold ${plan.featured ? "text-primary-foreground" : "text-foreground"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {plan.period}
                  </span>
                </div>
                <p className={`mt-3 text-sm ${plan.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature.name} className="flex items-start gap-3">
                    {feature.included ? (
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.featured ? "bg-accent" : "bg-accent/20"
                      }`}>
                        <Check className={`w-3 h-3 ${plan.featured ? "text-accent-foreground" : "text-accent"}`} />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                        <X className="w-3 h-3 text-muted-foreground" />
                      </div>
                    )}
                    <span className={`text-sm ${
                      feature.included
                        ? plan.featured
                          ? "text-primary-foreground/80"
                          : "text-foreground"
                        : "text-muted-foreground line-through"
                    }`}>
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.featured ? "hero" : "accent"}
                className="w-full"
                size="lg"
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
