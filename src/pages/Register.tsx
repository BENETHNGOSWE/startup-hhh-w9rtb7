import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Rocket, Eye, EyeOff, ArrowRight, UserPlus, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "",
    companyName: "",
    country: "tanzania"
  });
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    
    setIsLoading(true);
    
    // Simulate registration
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success("Account created successfully! Please log in.");
    navigate("/login");
    
    setIsLoading(false);
  };

  const roleDescriptions: Record<string, { icon: string; title: string; description: string; features: string[] }> = {
    startup: {
      icon: "🚀",
      title: "Startup Founder",
      description: "Launch and grow your startup with mentorship and funding",
      features: ["Create fundraising campaigns", "Access mentorship", "Business tools & templates", "Investor network"]
    },
    mentor: {
      icon: "👨‍🏫",
      title: "Mentor",
      description: "Guide startups and earn from your expertise",
      features: ["Mentor assigned startups", "Access premium tools", "Earn mentorship fees", "Build your portfolio"]
    },
    "portfolio-manager": {
      icon: "📊",
      title: "Portfolio Manager",
      description: "Review and manage startup portfolios",
      features: ["Review compliance", "Assign mentors", "Approve campaigns", "Manage relationships"]
    },
    investor: {
      icon: "💰",
      title: "Limited Partner",
      description: "Invest in high-potential African startups",
      features: ["Deal pipeline access", "Investment analytics", "Digital contracts", "Priority access"]
    }
  };

  return (
    <div className="min-h-screen bg-hero flex flex-col relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />
      </div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Logo */}
      <div className="relative z-10 p-6">
        <Link to="/" className="flex items-center gap-2 group w-fit">
          <div className="w-10 h-10 rounded-xl bg-accent-gradient flex items-center justify-center shadow-medium group-hover:shadow-glow transition-shadow duration-300">
            <Rocket className="w-5 h-5 text-accent-foreground" />
          </div>
          <span className="text-xl font-bold text-primary-foreground">
            Startup<span className="text-gradient">Arena</span>
          </span>
        </Link>
      </div>

      {/* Register Form */}
      <div className="flex-1 flex items-center justify-center px-4 py-8 relative z-10">
        <div className="w-full max-w-4xl">
          <Card className="border-primary-foreground/10 bg-card/80 backdrop-blur-xl shadow-strong">
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-accent-gradient flex items-center justify-center shadow-glow">
                <UserPlus className="w-8 h-8 text-accent-foreground" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold">Join Startup Arena</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Create your account and start your journey
                </CardDescription>
              </div>
              
              {/* Progress Steps */}
              <div className="flex items-center justify-center gap-4 pt-4">
                <div className={`flex items-center gap-2 ${step >= 1 ? 'text-accent' : 'text-muted-foreground'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 1 ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}>
                    {step > 1 ? <CheckCircle2 className="w-5 h-5" /> : "1"}
                  </div>
                  <span className="hidden sm:inline text-sm font-medium">Role</span>
                </div>
                <div className={`w-16 h-0.5 ${step >= 2 ? 'bg-accent' : 'bg-muted'}`} />
                <div className={`flex items-center gap-2 ${step >= 2 ? 'text-accent' : 'text-muted-foreground'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 2 ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}>
                    {step > 2 ? <CheckCircle2 className="w-5 h-5" /> : "2"}
                  </div>
                  <span className="hidden sm:inline text-sm font-medium">Details</span>
                </div>
                <div className={`w-16 h-0.5 ${step >= 3 ? 'bg-accent' : 'bg-muted'}`} />
                <div className={`flex items-center gap-2 ${step >= 3 ? 'text-accent' : 'text-muted-foreground'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 3 ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}>
                    3
                  </div>
                  <span className="hidden sm:inline text-sm font-medium">Security</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit}>
                {/* Step 1: Choose Role */}
                {step === 1 && (
                  <div className="space-y-6">
                    <p className="text-center text-muted-foreground">Select how you want to use Startup Arena</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(roleDescriptions).map(([key, role]) => (
                        <div
                          key={key}
                          onClick={() => handleChange("role", key)}
                          className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:shadow-medium ${
                            formData.role === key
                              ? 'border-accent bg-accent/5 shadow-glow'
                              : 'border-border hover:border-accent/50 bg-background/50'
                          }`}
                        >
                          <div className="flex items-start gap-4">
                            <div className="text-4xl">{role.icon}</div>
                            <div className="flex-1">
                              <h3 className="font-bold text-lg">{role.title}</h3>
                              <p className="text-sm text-muted-foreground mt-1">{role.description}</p>
                              <ul className="mt-3 space-y-1">
                                {role.features.map((feature, i) => (
                                  <li key={i} className="text-xs text-muted-foreground flex items-center gap-2">
                                    <CheckCircle2 className="w-3 h-3 text-accent" />
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button
                      type="button"
                      variant="accent"
                      className="w-full h-12 text-base font-semibold"
                      disabled={!formData.role}
                      onClick={() => setStep(2)}
                    >
                      Continue
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>
                )}

                {/* Step 2: Personal Details */}
                {step === 2 && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          placeholder="John"
                          value={formData.firstName}
                          onChange={(e) => handleChange("firstName", e.target.value)}
                          required
                          className="h-12 bg-background/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          placeholder="Doe"
                          value={formData.lastName}
                          onChange={(e) => handleChange("lastName", e.target.value)}
                          required
                          className="h-12 bg-background/50"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        required
                        className="h-12 bg-background/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+255 123 456 789"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        required
                        className="h-12 bg-background/50"
                      />
                    </div>

                    {(formData.role === "startup" || formData.role === "investor") && (
                      <div className="space-y-2">
                        <Label htmlFor="companyName">
                          {formData.role === "startup" ? "Startup Name" : "Company/Organization"}
                        </Label>
                        <Input
                          id="companyName"
                          placeholder={formData.role === "startup" ? "My Awesome Startup" : "Investment Company Ltd"}
                          value={formData.companyName}
                          onChange={(e) => handleChange("companyName", e.target.value)}
                          className="h-12 bg-background/50"
                        />
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="country">Country</Label>
                      <Select value={formData.country} onValueChange={(v) => handleChange("country", v)}>
                        <SelectTrigger className="h-12 bg-background/50">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tanzania">🇹🇿 Tanzania</SelectItem>
                          <SelectItem value="kenya">🇰🇪 Kenya</SelectItem>
                          <SelectItem value="uganda">🇺🇬 Uganda</SelectItem>
                          <SelectItem value="rwanda">🇷🇼 Rwanda</SelectItem>
                          <SelectItem value="nigeria">🇳🇬 Nigeria</SelectItem>
                          <SelectItem value="southafrica">🇿🇦 South Africa</SelectItem>
                          <SelectItem value="ghana">🇬🇭 Ghana</SelectItem>
                          <SelectItem value="other">🌍 Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        className="flex-1 h-12"
                        onClick={() => setStep(1)}
                      >
                        Back
                      </Button>
                      <Button
                        type="button"
                        variant="accent"
                        className="flex-1 h-12 font-semibold"
                        onClick={() => setStep(3)}
                        disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.phone}
                      >
                        Continue
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Security */}
                {step === 3 && (
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="password">Create Password</Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={formData.password}
                          onChange={(e) => handleChange("password", e.target.value)}
                          required
                          className="h-12 pr-12 bg-background/50"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground">Must be at least 8 characters</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={(e) => handleChange("confirmPassword", e.target.value)}
                        required
                        className="h-12 bg-background/50"
                      />
                    </div>

                    <div className="space-y-4 p-4 rounded-lg bg-muted/50">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" required className="mt-1 rounded border-border" />
                        <span className="text-sm text-muted-foreground">
                          I agree to the{" "}
                          <Link to="/terms" className="text-accent hover:underline">Terms of Service</Link>
                          {" "}and{" "}
                          <Link to="/privacy" className="text-accent hover:underline">Privacy Policy</Link>
                        </span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" className="mt-1 rounded border-border" />
                        <span className="text-sm text-muted-foreground">
                          Send me updates about new features and investment opportunities
                        </span>
                      </label>
                    </div>

                    <div className="flex gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        className="flex-1 h-12"
                        onClick={() => setStep(2)}
                      >
                        Back
                      </Button>
                      <Button
                        type="submit"
                        variant="accent"
                        className="flex-1 h-12 font-semibold group"
                        disabled={isLoading || !formData.password || formData.password !== formData.confirmPassword}
                      >
                        {isLoading ? (
                          <div className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                        ) : (
                          <>
                            Create Account
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                )}
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link to="/login" className="text-accent font-medium hover:underline">
                    Sign in
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Register;

