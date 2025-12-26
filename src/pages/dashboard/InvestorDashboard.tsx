import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatsCard from "@/components/dashboard/StatsCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  TrendingUp,
  Wallet,
  PieChart as PieChartIcon,
  Target,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Building2,
  FileText,
  Calendar,
  Crown,
  Sparkles,
  Eye,
  BookmarkPlus,
  Filter,
  Briefcase,
  CheckCircle2,
  Clock,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

const portfolioData = [
  { month: "Jan", value: 125000 },
  { month: "Feb", value: 128000 },
  { month: "Mar", value: 135000 },
  { month: "Apr", value: 132000 },
  { month: "May", value: 148000 },
  { month: "Jun", value: 165000 },
  { month: "Jul", value: 178000 },
];

const sectorAllocation = [
  { name: "FinTech", value: 35, color: "#3b82f6" },
  { name: "AgriTech", value: 25, color: "#22c55e" },
  { name: "HealthTech", value: 20, color: "#ef4444" },
  { name: "EdTech", value: 12, color: "#a855f7" },
  { name: "Other", value: 8, color: "#94a3b8" },
];

const myInvestments = [
  {
    id: 1,
    startup: "TechFlow Solutions",
    industry: "FinTech",
    invested: 25000,
    currentValue: 32500,
    change: 30,
    stage: "Seed",
    avatar: "TS",
  },
  {
    id: 2,
    startup: "GreenGrow Agri",
    industry: "AgriTech",
    invested: 15000,
    currentValue: 17250,
    change: 15,
    stage: "Pre-seed",
    avatar: "GG",
  },
  {
    id: 3,
    startup: "HealthCare Plus",
    industry: "HealthTech",
    invested: 20000,
    currentValue: 18000,
    change: -10,
    stage: "Seed",
    avatar: "HC",
  },
  {
    id: 4,
    startup: "EduLearn Platform",
    industry: "EdTech",
    invested: 10000,
    currentValue: 14500,
    change: 45,
    stage: "Series A",
    avatar: "EL",
  },
];

const dealPipeline = [
  {
    id: 1,
    startup: "LogiTrack",
    industry: "Logistics",
    target: "$120,000",
    raised: "$85,000",
    progress: 70,
    rating: 4.8,
    daysLeft: 12,
    avatar: "LT",
  },
  {
    id: 2,
    startup: "PaymentPro",
    industry: "FinTech",
    target: "$200,000",
    raised: "$150,000",
    progress: 75,
    rating: 4.9,
    daysLeft: 8,
    avatar: "PP",
  },
  {
    id: 3,
    startup: "FarmConnect",
    industry: "AgriTech",
    target: "$80,000",
    raised: "$45,000",
    progress: 56,
    rating: 4.5,
    daysLeft: 21,
    avatar: "FC",
  },
];

const recentTransactions = [
  { id: 1, type: "investment", startup: "TechFlow Solutions", amount: 5000, date: "Dec 1, 2024" },
  { id: 2, type: "dividend", startup: "EduLearn Platform", amount: 850, date: "Nov 28, 2024" },
  { id: 3, type: "investment", startup: "GreenGrow Agri", amount: 3000, date: "Nov 25, 2024" },
  { id: 4, type: "withdrawal", startup: "-", amount: 2000, date: "Nov 20, 2024" },
];

const InvestorDashboard = () => {
  const totalInvested = myInvestments.reduce((sum, inv) => sum + inv.invested, 0);
  const totalCurrentValue = myInvestments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalReturn = ((totalCurrentValue - totalInvested) / totalInvested) * 100;

  return (
    <DashboardLayout role="investor">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold">Welcome, Investor! 💰</h1>
              <Badge variant="outline" className="bg-amber-100 text-amber-700 border-amber-200">
                <Crown className="w-3 h-3 mr-1" />
                Premium LP
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">
              Your portfolio is performing well. Here's your investment overview.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter Deals
            </Button>
            <Button variant="accent">
              <Target className="w-4 h-4 mr-2" />
              Browse Opportunities
            </Button>
          </div>
        </div>

        {/* Premium Banner */}
        <Card className="shadow-soft bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white overflow-hidden relative">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
          <CardContent className="p-6 relative">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Exclusive Deal Alert!</h3>
                  <p className="text-white/80">
                    3 top-rated startups are closing their rounds this week
                  </p>
                </div>
              </div>
              <Button variant="secondary" className="bg-white text-amber-600 hover:bg-white/90">
                <ArrowUpRight className="w-4 h-4 mr-2" />
                View Deals
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Portfolio Value"
            value={`$${totalCurrentValue.toLocaleString()}`}
            change={`+${totalReturn.toFixed(1)}%`}
            changeType="positive"
            icon={PieChartIcon}
            iconColor="bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
            description="total value"
          />
          <StatsCard
            title="Total Invested"
            value={`$${totalInvested.toLocaleString()}`}
            change="4 startups"
            changeType="neutral"
            icon={Briefcase}
            iconColor="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
            description="across portfolio"
          />
          <StatsCard
            title="Wallet Balance"
            value="$45,000"
            change="Available"
            changeType="neutral"
            icon={Wallet}
            iconColor="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
            description="for investment"
          />
          <StatsCard
            title="Returns"
            value={`$${(totalCurrentValue - totalInvested).toLocaleString()}`}
            change={`+${totalReturn.toFixed(1)}%`}
            changeType="positive"
            icon={TrendingUp}
            iconColor="bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
            description="total profit"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Portfolio Performance */}
          <Card className="lg:col-span-2 shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Portfolio Performance</CardTitle>
                  <CardDescription>Your investment value over time</CardDescription>
                </div>
                <Tabs defaultValue="6m" className="w-auto">
                  <TabsList className="h-8">
                    <TabsTrigger value="1m" className="text-xs">1M</TabsTrigger>
                    <TabsTrigger value="3m" className="text-xs">3M</TabsTrigger>
                    <TabsTrigger value="6m" className="text-xs">6M</TabsTrigger>
                    <TabsTrigger value="1y" className="text-xs">1Y</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={portfolioData}>
                    <defs>
                      <linearGradient id="colorPortfolio" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, "Value"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorPortfolio)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Sector Allocation */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Sector Allocation</CardTitle>
              <CardDescription>Portfolio diversification</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sectorAllocation}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {sectorAllocation.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-4">
                {sectorAllocation.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span>{item.name}</span>
                    </div>
                    <span className="font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* My Investments */}
        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>My Investments</CardTitle>
                <CardDescription>Your current startup portfolio</CardDescription>
              </div>
              <Button variant="ghost" size="sm">
                View All
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myInvestments.map((investment) => (
                <div
                  key={investment.id}
                  className="p-4 rounded-xl border border-border bg-card hover:shadow-soft transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback className="bg-gradient-to-br from-amber-500 to-orange-600 text-white">
                          {investment.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold">{investment.startup}</h4>
                        <p className="text-sm text-muted-foreground">
                          {investment.industry} • {investment.stage}
                        </p>
                      </div>
                    </div>
                    <Badge variant={investment.change >= 0 ? "default" : "destructive"}>
                      {investment.change >= 0 ? (
                        <ArrowUpRight className="w-3 h-3 mr-1" />
                      ) : (
                        <ArrowDownRight className="w-3 h-3 mr-1" />
                      )}
                      {Math.abs(investment.change)}%
                    </Badge>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Invested</p>
                      <p className="font-semibold">${investment.invested.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Current Value</p>
                      <p className={`font-semibold ${investment.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                        ${investment.currentValue.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="w-full mt-3">
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Deal Pipeline & Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Deal Pipeline */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-amber-500" />
                    Deal Pipeline
                  </CardTitle>
                  <CardDescription>Top-rated investment opportunities</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dealPipeline.map((deal) => (
                  <div key={deal.id} className="p-4 rounded-lg bg-muted/50">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
                            {deal.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{deal.startup}</h4>
                          <p className="text-xs text-muted-foreground">{deal.industry}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="w-4 h-4 fill-amber-500" />
                        <span className="text-sm font-medium">{deal.rating}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Raised: {deal.raised}</span>
                        <span className="font-medium">Target: {deal.target}</span>
                      </div>
                      <Progress value={deal.progress} className="h-2" />
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          <Clock className="w-3 h-3 inline mr-1" />
                          {deal.daysLeft} days left
                        </span>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost">
                            <BookmarkPlus className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="accent">
                            Invest
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-500" />
                    Recent Transactions
                  </CardTitle>
                  <CardDescription>Your latest activity</CardDescription>
                </div>
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        tx.type === "investment" ? "bg-blue-100 text-blue-600" :
                        tx.type === "dividend" ? "bg-green-100 text-green-600" :
                        "bg-red-100 text-red-600"
                      }`}>
                        {tx.type === "investment" && <ArrowUpRight className="w-5 h-5" />}
                        {tx.type === "dividend" && <DollarSign className="w-5 h-5" />}
                        {tx.type === "withdrawal" && <ArrowDownRight className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="font-medium text-sm capitalize">{tx.type}</p>
                        <p className="text-xs text-muted-foreground">{tx.startup}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${
                        tx.type === "withdrawal" ? "text-red-600" : "text-green-600"
                      }`}>
                        {tx.type === "withdrawal" ? "-" : "+"}${tx.amount.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">{tx.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="shadow-soft hover:shadow-medium transition-shadow cursor-pointer group">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-medium mt-3">Browse Deals</h3>
              <p className="text-xs text-muted-foreground mt-1">Find opportunities</p>
            </CardContent>
          </Card>
          <Card className="shadow-soft hover:shadow-medium transition-shadow cursor-pointer group">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-green-100 text-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Wallet className="w-6 h-6" />
              </div>
              <h3 className="font-medium mt-3">Wallet</h3>
              <p className="text-xs text-muted-foreground mt-1">Manage funds</p>
            </CardContent>
          </Card>
          <Card className="shadow-soft hover:shadow-medium transition-shadow cursor-pointer group">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-medium mt-3">Documents</h3>
              <p className="text-xs text-muted-foreground mt-1">View contracts</p>
            </CardContent>
          </Card>
          <Card className="shadow-soft hover:shadow-medium transition-shadow cursor-pointer group">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-medium mt-3">Reports</h3>
              <p className="text-xs text-muted-foreground mt-1">Analytics</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default InvestorDashboard;

