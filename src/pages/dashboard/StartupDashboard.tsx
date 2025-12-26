import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatsCard from "@/components/dashboard/StatsCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  TrendingUp,
  Wallet,
  Users,
  Target,
  Calendar,
  FileText,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Play,
  Pause,
  Crown,
  Sparkles,
  Megaphone,
  GraduationCap,
  Building2,
  AlertCircle,
  MessageSquare,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const fundingData = [
  { day: "Mon", amount: 2400 },
  { day: "Tue", amount: 1398 },
  { day: "Wed", amount: 9800 },
  { day: "Thu", amount: 3908 },
  { day: "Fri", amount: 4800 },
  { day: "Sat", amount: 3800 },
  { day: "Sun", amount: 4300 },
];

const campaignProgress = {
  name: "Series A Fundraising",
  target: 150000,
  raised: 87500,
  investors: 23,
  daysLeft: 18,
  status: "active",
};

const mentorSessions = [
  {
    id: 1,
    mentor: "Dr. Sarah Johnson",
    topic: "Financial Planning & Projections",
    date: "Today, 3:00 PM",
    status: "upcoming",
    avatar: "SJ",
  },
  {
    id: 2,
    mentor: "Michael Chen",
    topic: "Go-to-Market Strategy",
    date: "Tomorrow, 10:00 AM",
    status: "scheduled",
    avatar: "MC",
  },
  {
    id: 3,
    mentor: "Dr. Sarah Johnson",
    topic: "Pitch Deck Review",
    date: "Dec 5, 2:00 PM",
    status: "completed",
    avatar: "SJ",
  },
];

const complianceItems = [
  { id: 1, name: "Business Registration Certificate", status: "verified", date: "Nov 15, 2024" },
  { id: 2, name: "Tax Compliance Certificate", status: "verified", date: "Nov 20, 2024" },
  { id: 3, name: "Bank Account Statement", status: "pending", date: "Pending review" },
  { id: 4, name: "Company Bylaws", status: "required", date: "Not uploaded" },
];

const recentInvestors = [
  { id: 1, name: "Afri Capital", amount: 25000, date: "2 hours ago", avatar: "AC" },
  { id: 2, name: "TechVentures Ltd", amount: 15000, date: "5 hours ago", avatar: "TV" },
  { id: 3, name: "Growth Partners", amount: 10000, date: "1 day ago", avatar: "GP" },
];

const StartupDashboard = () => {
  const progressPercentage = (campaignProgress.raised / campaignProgress.target) * 100;

  return (
    <DashboardLayout role="startup">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold">Welcome back, TechFlow! 👋</h1>
              <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">
              Your startup is making great progress. Here's your overview.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <FileText className="w-4 h-4 mr-2" />
              Upload Documents
            </Button>
            <Button variant="accent">
              <Megaphone className="w-4 h-4 mr-2" />
              Launch Campaign
            </Button>
          </div>
        </div>

        {/* Premium Banner */}
        <Card className="shadow-soft bg-gradient-to-r from-accent via-amber-500 to-orange-500 text-accent-foreground overflow-hidden relative">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
          <CardContent className="p-6 relative">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Crown className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Upgrade to Premium</h3>
                  <p className="text-accent-foreground/80">
                    Get priority campaign placement, advanced analytics, and unlimited mentorship sessions
                  </p>
                </div>
              </div>
              <Button variant="secondary" className="bg-white text-accent hover:bg-white/90">
                <Sparkles className="w-4 h-4 mr-2" />
                Upgrade Now
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Raised"
            value="$87,500"
            change="+15.2%"
            changeType="positive"
            icon={TrendingUp}
            iconColor="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
            description="this campaign"
          />
          <StatsCard
            title="Wallet Balance"
            value="$12,340"
            change="+$2,500"
            changeType="positive"
            icon={Wallet}
            iconColor="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
            description="available funds"
          />
          <StatsCard
            title="Total Investors"
            value="23"
            change="+5"
            changeType="positive"
            icon={Users}
            iconColor="bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
            description="this month"
          />
          <StatsCard
            title="Profile Views"
            value="1,284"
            change="+32%"
            changeType="positive"
            icon={Target}
            iconColor="bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
            description="last 7 days"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Campaign Progress */}
          <Card className="lg:col-span-2 shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{campaignProgress.name}</CardTitle>
                  <CardDescription>Your active fundraising campaign</CardDescription>
                </div>
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                  <Play className="w-3 h-3 mr-1" />
                  Active
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold">${campaignProgress.raised.toLocaleString()}</span>
                  <span className="text-muted-foreground">of ${campaignProgress.target.toLocaleString()}</span>
                </div>
                <Progress value={progressPercentage} className="h-3" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{progressPercentage.toFixed(1)}% funded</span>
                  <span className="text-muted-foreground">{campaignProgress.daysLeft} days left</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <p className="text-2xl font-bold text-green-600">{campaignProgress.investors}</p>
                  <p className="text-xs text-muted-foreground">Investors</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <p className="text-2xl font-bold text-blue-600">
                    ${(campaignProgress.raised / campaignProgress.investors).toFixed(0)}
                  </p>
                  <p className="text-xs text-muted-foreground">Avg. Investment</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <p className="text-2xl font-bold text-amber-600">{campaignProgress.daysLeft}</p>
                  <p className="text-xs text-muted-foreground">Days Left</p>
                </div>
              </div>

              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={fundingData}>
                    <defs>
                      <linearGradient id="colorFunding" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="day" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, "Raised"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="amount"
                      stroke="#22c55e"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorFunding)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Recent Investors */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Investors</CardTitle>
                  <CardDescription>Latest contributions</CardDescription>
                </div>
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentInvestors.map((investor) => (
                  <div key={investor.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback className="bg-amber-500">{investor.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{investor.name}</p>
                        <p className="text-xs text-muted-foreground">{investor.date}</p>
                      </div>
                    </div>
                    <span className="font-bold text-green-600">+${investor.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mentorship & Compliance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Mentorship Sessions */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-purple-500" />
                    Mentorship Sessions
                  </CardTitle>
                  <CardDescription>Your scheduled and past sessions</CardDescription>
                </div>
                <Button variant="accent" size="sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Session
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mentorSessions.map((session) => (
                  <div
                    key={session.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      session.status === "upcoming"
                        ? "border-purple-200 bg-purple-50 dark:bg-purple-900/20 dark:border-purple-800"
                        : "border-border bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback className="bg-purple-500">{session.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{session.mentor}</p>
                        <p className="text-xs text-muted-foreground">{session.topic}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          <Calendar className="w-3 h-3 inline mr-1" />
                          {session.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {session.status === "upcoming" && (
                        <Button size="sm" variant="accent">
                          <Play className="w-3 h-3 mr-1" />
                          Join
                        </Button>
                      )}
                      {session.status === "scheduled" && (
                        <Badge variant="outline">Scheduled</Badge>
                      )}
                      {session.status === "completed" && (
                        <Badge variant="secondary">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Completed
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Compliance Status */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-500" />
                    Compliance Documents
                  </CardTitle>
                  <CardDescription>Required documents for verification</CardDescription>
                </div>
                <Badge variant="outline">2/4 Complete</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {complianceItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      {item.status === "verified" && (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      )}
                      {item.status === "pending" && (
                        <Clock className="w-5 h-5 text-amber-500" />
                      )}
                      {item.status === "required" && (
                        <AlertCircle className="w-5 h-5 text-red-500" />
                      )}
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                    {item.status === "required" && (
                      <Button size="sm" variant="outline">
                        Upload
                      </Button>
                    )}
                    {item.status === "pending" && (
                      <Badge variant="secondary">Under Review</Badge>
                    )}
                    {item.status === "verified" && (
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Verified</Badge>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  <AlertCircle className="w-4 h-4 inline mr-2" />
                  Complete all compliance documents to unlock full platform features
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="shadow-soft hover:shadow-medium transition-shadow cursor-pointer group">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-green-100 text-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Megaphone className="w-6 h-6" />
              </div>
              <h3 className="font-medium mt-3">New Campaign</h3>
              <p className="text-xs text-muted-foreground mt-1">Launch fundraising</p>
            </CardContent>
          </Card>
          <Card className="shadow-soft hover:shadow-medium transition-shadow cursor-pointer group">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-medium mt-3">Contact Mentor</h3>
              <p className="text-xs text-muted-foreground mt-1">Get guidance</p>
            </CardContent>
          </Card>
          <Card className="shadow-soft hover:shadow-medium transition-shadow cursor-pointer group">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Wallet className="w-6 h-6" />
              </div>
              <h3 className="font-medium mt-3">Wallet</h3>
              <p className="text-xs text-muted-foreground mt-1">Manage funds</p>
            </CardContent>
          </Card>
          <Card className="shadow-soft hover:shadow-medium transition-shadow cursor-pointer group">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="font-medium mt-3">Exhibition</h3>
              <p className="text-xs text-muted-foreground mt-1">Showcase startup</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StartupDashboard;

