import { Button } from "@/components/ui/button";
import { ArrowRight, Rocket, GraduationCap, TrendingUp, Check } from "lucide-react";

const roles = [
  {
    icon: Rocket,
    title: "For Startups",
    subtitle: "Launch & Grow",
    description: "Register your startup, get expert mentorship, and access crowdfunding to bring your vision to life.",
    features: [
      "Business plan templates",
      "Pitch deck training",
      "Crowdfunding campaigns",
      "Investor matching",
      "Digital wallet",
    ],
    cta: "Register Startup",
    featured: false,
  },
  {
    icon: GraduationCap,
    title: "For Mentors",
    subtitle: "Guide & Earn",
    description: "Share your expertise, guide promising startups, and earn while making an impact on the ecosystem.",
    features: [
      "Mentor dashboard",
      "Startup matching",
      "Training modules",
      "Certificate program",
      "Performance analytics",
    ],
    cta: "Become a Mentor",
    featured: true,
  },
  {
    icon: TrendingUp,
    title: "For Investors",
    subtitle: "Invest & Grow",
    description: "Discover vetted startups, build a diversified portfolio, and track your investments in real-time.",
    features: [
      "Deal pipeline access",
      "Due diligence reports",
      "Portfolio analytics",
      "Digital contracts",
      "Priority notifications",
    ],
    cta: "Start Investing",
    featured: false,
  },
];

const UserRolesSection = () => {
  return (
    <section id="for-startups" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            Join Our Community
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Built for
            <span className="text-gradient"> Everyone</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Whether you're building, mentoring, or investing – there's a place for you
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {roles.map((role) => (
            <div
              key={role.title}
              className={`relative rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                role.featured
                  ? "bg-hero text-primary-foreground shadow-strong"
                  : "bg-card border border-border shadow-medium hover:shadow-strong"
              }`}
            >
              {role.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent-gradient text-accent-foreground text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                role.featured ? "bg-primary-foreground/10" : "bg-accent/10"
              }`}>
                <role.icon className={`w-8 h-8 ${role.featured ? "text-accent" : "text-accent"}`} />
              </div>

              <p className={`text-sm font-medium mb-1 ${role.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {role.subtitle}
              </p>
              <h3 className={`text-2xl font-bold mb-3 ${role.featured ? "text-primary-foreground" : "text-foreground"}`}>
                {role.title}
              </h3>
              <p className={`text-sm mb-6 leading-relaxed ${role.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {role.description}
              </p>

              <ul className="space-y-3 mb-8">
                {role.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      role.featured ? "bg-accent" : "bg-accent/20"
                    }`}>
                      <Check className={`w-3 h-3 ${role.featured ? "text-accent-foreground" : "text-accent"}`} />
                    </div>
                    <span className={`text-sm ${role.featured ? "text-primary-foreground/80" : "text-foreground"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant={role.featured ? "hero" : "accent"}
                className="w-full group"
                size="lg"
              >
                {role.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserRolesSection;
