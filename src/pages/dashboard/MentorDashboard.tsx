import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatsCard from "@/components/dashboard/StatsCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Users,
  Wallet,
  Calendar,
  Clock,
  Star,
  TrendingUp,
  FileText,
  CheckCircle2,
  ArrowUpRight,
  Play,
  Video,
  BookOpen,
  Award,
  Target,
  Crown,
  Sparkles,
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
  BarChart,
  Bar,
} from "recharts";

const earningsData = [
  { month: "Jan", earnings: 1200 },
  { month: "Feb", earnings: 1800 },
  { month: "Mar", earnings: 2400 },
  { month: "Apr", earnings: 2100 },
  { month: "May", earnings: 2800 },
  { month: "Jun", earnings: 3200 },
  { month: "Jul", earnings: 3800 },
];

const sessionsData = [
  { week: "W1", sessions: 8 },
  { week: "W2", sessions: 12 },
  { week: "W3", sessions: 10 },
  { week: "W4", sessions: 15 },
];

const assignedStartups = [
  {
    id: 1,
    name: "TechFlow Solutions",
    industry: "FinTech",
    stage: "Seed",
    progress: 75,
    nextSession: "Today, 3:00 PM",
    avatar: "TS",
    status: "active",
  },
  {
    id: 2,
    name: "GreenGrow Agri",
    industry: "AgriTech",
    stage: "Pre-seed",
    progress: 45,
    nextSession: "Tomorrow, 10:00 AM",
    avatar: "GG",
    status: "active",
  },
  {
    id: 3,
    name: "EduLearn Platform",
    industry: "EdTech",
    stage: "Seed",
    progress: 90,
    nextSession: "Dec 8, 2:00 PM",
    avatar: "EL",
    status: "graduating",
  },
  {
    id: 4,
    name: "HealthCare Plus",
    industry: "HealthTech",
    stage: "Pre-seed",
    progress: 30,
    nextSession: "Dec 10, 11:00 AM",
    avatar: "HC",
    status: "new",
  },
];

const upcomingSessions = [
  {
    id: 1,
    startup: "TechFlow Solutions",
    topic: "Financial Planning & Projections",
    time: "Today, 3:00 PM",
    duration: "60 min",
    type: "video",
  },
  {
    id: 2,
    startup: "GreenGrow Agri",
    topic: "Go-to-Market Strategy",
    time: "Tomorrow, 10:00 AM",
    duration: "45 min",
    type: "video",
  },
  {
    id: 3,
    startup: "HealthCare Plus",
    topic: "Business Model Canvas Review",
    time: "Dec 10, 11:00 AM",
    duration: "60 min",
    type: "in-person",
  },
];

const trainingModules = [
  { id: 1, title: "Advanced Mentorship Techniques", progress: 100, status: "completed" },
  { id: 2, title: "Financial Analysis for Startups", progress: 65, status: "in-progress" },
  { id: 3, title: "Investment Readiness Assessment", progress: 0, status: "not-started" },
];

const recentReports = [
  { id: 1, startup: "TechFlow Solutions", date: "Dec 1, 2024", status: "submitted" },
  { id: 2, startup: "GreenGrow Agri", date: "Nov 28, 2024", status: "submitted" },
  { id: 3, startup: "EduLearn Platform", date: "Nov 25, 2024", status: "approved" },
];

const MentorDashboard = () => {
  return (
    <DashboardLayout role="mentor">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold">Welcome, Dr. Sarah! 👩‍🏫</h1>
              <Badge variant="outline" className="bg-purple-100 text-purple-700 border-purple-200">
                <Star className="w-3 h-3 mr-1" />
                Top Mentor
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">
              You have 3 sessions scheduled this week. Keep up the great work!
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <FileText className="w-4 h-4 mr-2" />
              Submit Report
            </Button>
            <Button variant="accent">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Session
            </Button>
          </div>
        </div>

        {/* Premium Banner */}
        <Card className="shadow-soft bg-gradient-to-r from-purple-500 via-purple-600 to-indigo-600 text-white overflow-hidden relative">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
          <CardContent className="p-6 relative">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Crown className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Premium Mentor Status</h3>
                  <p className="text-white/80">
                    Access advanced tools, earn higher fees, and get priority matching
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-white/70">Your Rating</p>
                  <p className="text-2xl font-bold flex items-center gap-1">
                    4.9 <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  </p>
                </div>
                <Button variant="secondary" className="bg-white text-purple-600 hover:bg-white/90">
                  <Award className="w-4 h-4 mr-2" />
                  View Certificate
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Active Startups"
            value="4"
            change="+1"
            changeType="positive"
            icon={Users}
            iconColor="bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
            description="under mentorship"
          />
          <StatsCard
            title="Sessions This Month"
            value="18"
            change="+5"
            changeType="positive"
            icon={Video}
            iconColor="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
            description="vs last month"
          />
          <StatsCard
            title="Total Earnings"
            value="$3,800"
            change="+18%"
            changeType="positive"
            icon={Wallet}
            iconColor="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
            description="this month"
          />
          <StatsCard
            title="Success Rate"
            value="92%"
            change="+3%"
            changeType="positive"
            icon={TrendingUp}
            iconColor="bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
            description="startups funded"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Assigned Startups */}
          <Card className="lg:col-span-2 shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>My Startups</CardTitle>
                  <CardDescription>Startups under your mentorship</CardDescription>
                </div>
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assignedStartups.map((startup) => (
                  <div
                    key={startup.id}
                    className="flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:shadow-soft transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white">
                          {startup.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">{startup.name}</h4>
                          {startup.status === "new" && (
                            <Badge className="bg-blue-100 text-blue-700 text-[10px]">New</Badge>
                          )}
                          {startup.status === "graduating" && (
                            <Badge className="bg-green-100 text-green-700 text-[10px]">Graduating</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {startup.industry} • {startup.stage}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          <Calendar className="w-3 h-3 inline mr-1" />
                          Next: {startup.nextSession}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">{startup.progress}%</p>
                        <Progress value={startup.progress} className="w-24 h-2" />
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost">
                          <MessageSquare className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="accent">
                          <Video className="w-4 h-4 mr-1" />
                          Meet
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Sessions */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Upcoming Sessions</CardTitle>
                  <CardDescription>Your schedule</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingSessions.map((session, index) => (
                  <div
                    key={session.id}
                    className={`p-4 rounded-lg ${
                      index === 0
                        ? "bg-purple-50 border border-purple-200 dark:bg-purple-900/20 dark:border-purple-800"
                        : "bg-muted/50"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-sm">{session.startup}</p>
                        <p className="text-xs text-muted-foreground mt-1">{session.topic}</p>
                      </div>
                      <Badge variant={session.type === "video" ? "default" : "secondary"}>
                        {session.type === "video" ? (
                          <Video className="w-3 h-3 mr-1" />
                        ) : (
                          <Users className="w-3 h-3 mr-1" />
                        )}
                        {session.type}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-muted-foreground">
                        <Clock className="w-3 h-3 inline mr-1" />
                        {session.time} • {session.duration}
                      </span>
                      {index === 0 && (
                        <Button size="sm" variant="accent">
                          <Play className="w-3 h-3 mr-1" />
                          Join Now
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts & Training */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Earnings Chart */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Earnings Overview</CardTitle>
              <CardDescription>Your monthly mentorship earnings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={earningsData}>
                    <defs>
                      <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(v) => `$${v}`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, "Earnings"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="earnings"
                      stroke="#a855f7"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorEarnings)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Training Modules */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-500" />
                    Training Modules
                  </CardTitle>
                  <CardDescription>Continue your professional development</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trainingModules.map((module) => (
                  <div key={module.id} className="p-4 rounded-lg bg-muted/50">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">{module.title}</h4>
                      {module.status === "completed" && (
                        <Badge className="bg-green-100 text-green-700">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Completed
                        </Badge>
                      )}
                      {module.status === "in-progress" && (
                        <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>
                      )}
                      {module.status === "not-started" && (
                        <Badge variant="secondary">Not Started</Badge>
                      )}
                    </div>
                    <Progress value={module.progress} className="h-2" />
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">{module.progress}% complete</span>
                      {module.status !== "completed" && (
                        <Button size="sm" variant="ghost">
                          {module.status === "not-started" ? "Start" : "Continue"}
                          <ArrowUpRight className="w-3 h-3 ml-1" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Reports */}
        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Reports</CardTitle>
                <CardDescription>Mentorship progress reports submitted</CardDescription>
              </div>
              <Button variant="accent">
                <FileText className="w-4 h-4 mr-2" />
                New Report
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recentReports.map((report) => (
                <div key={report.id} className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm">{report.startup}</p>
                    {report.status === "approved" ? (
                      <Badge className="bg-green-100 text-green-700">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Approved
                      </Badge>
                    ) : (
                      <Badge variant="secondary">Submitted</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    <Calendar className="w-3 h-3 inline mr-1" />
                    {report.date}
                  </p>
                  <Button variant="ghost" size="sm" className="mt-2 w-full">
                    View Report
                    <ArrowUpRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default MentorDashboard;

