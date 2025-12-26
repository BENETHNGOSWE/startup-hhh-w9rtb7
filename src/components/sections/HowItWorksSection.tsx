import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Register Your Startup",
    description: "Create your profile, upload compliance documents, and choose between freemium or premium plans.",
    color: "bg-accent",
  },
  {
    number: "02",
    title: "Get Assigned a Mentor",
    description: "Portfolio managers review your application and assign an expert mentor to guide your journey.",
    color: "bg-secondary",
  },
  {
    number: "03",
    title: "Develop & Prepare",
    description: "Work with your mentor to refine your business plan, create pitch decks, and prepare for funding.",
    color: "bg-accent",
  },
  {
    number: "04",
    title: "Launch Campaign",
    description: "Once approved, launch your crowdfunding campaign and showcase your startup to investors.",
    color: "bg-secondary",
  },
  {
    number: "05",
    title: "Secure Funding",
    description: "Receive investments directly to your wallet, with automated receipts and investor communications.",
    color: "bg-accent",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 lg:py-32 bg-subtle-gradient">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            Simple Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            From Idea to
            <span className="text-gradient"> Funded Startup</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our structured process ensures every startup gets the support and visibility they need
          </p>
        </div>

        {/* Steps */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Card */}
                <div className="bg-card rounded-2xl p-6 border border-border shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-2">
                  {/* Number Badge */}
                  <div className={`w-12 h-12 rounded-xl ${step.color} flex items-center justify-center mb-4`}>
                    <span className="text-lg font-bold text-accent-foreground">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow (not on last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                    <div className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center shadow-soft">
                      <ArrowRight className="w-4 h-4 text-accent" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
