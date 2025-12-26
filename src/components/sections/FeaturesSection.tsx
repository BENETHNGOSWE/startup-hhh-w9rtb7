import { 
  Lightbulb, 
  Users, 
  Wallet, 
  Shield, 
  TrendingUp, 
  GraduationCap,
  Building2,
  LineChart
} from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "Startup Registration",
    description: "Quick onboarding with compliance verification. Upload documents and get started within 24 hours.",
  },
  {
    icon: GraduationCap,
    title: "Expert Mentorship",
    description: "Connect with industry experts who guide you through business planning, pitch decks, and growth strategies.",
  },
  {
    icon: TrendingUp,
    title: "Crowdfunding Campaigns",
    description: "Launch public or private funding campaigns with real-time tracking and automated investor updates.",
  },
  {
    icon: Wallet,
    title: "Digital Wallet",
    description: "Integrated wallet system supporting M-Pesa, Tigo Pesa, and Airtel Money for seamless transactions.",
  },
  {
    icon: Users,
    title: "Investor Network",
    description: "Access a curated network of verified investors actively looking for promising African startups.",
  },
  {
    icon: Shield,
    title: "Compliance & Security",
    description: "Bank-grade security with 2FA, encryption, and role-based access to protect your data.",
  },
  {
    icon: Building2,
    title: "Financial Partnerships",
    description: "Access loans and grants through our partner financial institutions with streamlined applications.",
  },
  {
    icon: LineChart,
    title: "Analytics Dashboard",
    description: "Track your campaign performance, investor interest, and business metrics in real-time.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            Platform Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything You Need to
            <span className="text-gradient"> Succeed</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive suite of tools designed to help startups launch, grow, and secure funding
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-card-gradient border border-border hover:border-accent/30 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
