import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatsCard from "@/components/dashboard/StatsCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users,
  Rocket,
  TrendingUp,
  Wallet,
  DollarSign,
  Crown,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  CheckCircle2,
  Clock,
  XCircle,
  MoreHorizontal,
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
  PieChart,
  Pie,
  Cell,
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 4000, subscriptions: 2400 },
  { month: "Feb", revenue: 3000, subscriptions: 1398 },
  { month: "Mar", revenue: 5000, subscriptions: 9800 },
  { month: "Apr", revenue: 2780, subscriptions: 3908 },
  { month: "May", revenue: 8890, subscriptions: 4800 },
  { month: "Jun", revenue: 9390, subscriptions: 3800 },
  { month: "Jul", revenue: 11490, subscriptions: 4300 },
];

const userGrowthData = [
  { month: "Jan", startups: 45, mentors: 12, investors: 8 },
  { month: "Feb", startups: 52, mentors: 15, investors: 10 },
  { month: "Mar", startups: 78, mentors: 18, investors: 15 },
  { month: "Apr", startups: 110, mentors: 22, investors: 18 },
  { month: "May", startups: 145, mentors: 28, investors: 25 },
  { month: "Jun", startups: 180, mentors: 35, investors: 32 },
  { month: "Jul", startups: 220, mentors: 42, investors: 40 },
];

const subscriptionData = [
  { name: "Freemium", value: 450, color: "#94a3b8" },
  { name: "Startup Premium", value: 180, color: "#22c55e" },
  { name: "Mentor Premium", value: 45, color: "#a855f7" },
  { name: "Investor Premium", value: 38, color: "#f59e0b" },
];

const recentUsers = [
  { id: 1, name: "TechFlow Solutions", type: "startup", status: "pending", avatar: "TS", date: "2 hours ago" },
  { id: 2, name: "Sarah Johnson", type: "mentor", status: "verified", avatar: "SJ", date: "5 hours ago" },
  { id: 3, name: "Afri Investments", type: "investor", status: "pending", avatar: "AI", date: "8 hours ago" },
  { id: 4, name: "GreenGrow Agri", type: "startup", status: "verified", avatar: "GG", date: "12 hours ago" },
  { id: 5, name: "Mark Williams", type: "mentor", status: "verified", avatar: "MW", date: "1 day ago" },
];

const pendingApprovals = [
  { id: 1, name: "FinTech Hub", type: "Compliance Review", amount: "$50,000", status: "pending" },
  { id: 2, name: "AgriTech Pro", type: "Campaign Launch", amount: "$120,000", status: "review" },
  { id: 3, name: "EduLearn Platform", type: "Mentor Assignment", amount: "-", status: "pending" },
  { id: 4, name: "HealthCare Plus", type: "Compliance Review", amount: "$75,000", status: "pending" },
];

const AdminDashboard = () => {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Welcome back! Here's what's happening on Startup Arena today.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Activity className="w-4 h-4 mr-2" />
              View Reports
            </Button>
            <Button variant="accent">
              <Crown className="w-4 h-4 mr-2" />
              Manage Subscriptions
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Users"
            value="1,284"
            change="+12.5%"
            changeType="positive"
            icon={Users}
            iconColor="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
            description="vs last month"
          />
          <StatsCard
            title="Active Startups"
            value="482"
            change="+8.2%"
            changeType="positive"
            icon={Rocket}
            iconColor="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
            description="vs last month"
          />
          <StatsCard
            title="Total Raised"
            value="$2.8M"
            change="+23.1%"
            changeType="positive"
            icon={TrendingUp}
            iconColor="bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
            description="across all campaigns"
          />
          <StatsCard
            title="Platform Revenue"
            value="$148K"
            change="+18.7%"
            changeType="positive"
            icon={DollarSign}
            iconColor="bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
            description="this month"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <Card className="lg:col-span-2 shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Revenue Overview</CardTitle>
                  <CardDescription>Monthly platform revenue & subscriptions</CardDescription>
                </div>
                <Tabs defaultValue="revenue" className="w-auto">
                  <TabsList className="h-8">
                    <TabsTrigger value="revenue" className="text-xs">Revenue</TabsTrigger>
                    <TabsTrigger value="subscriptions" className="text-xs">Subscriptions</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(value) => `$${value / 1000}k`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Subscription Distribution */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Subscription Distribution</CardTitle>
              <CardDescription>Active subscriptions by type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={subscriptionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {subscriptionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-4">
                {subscriptionData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span>{item.name}</span>
                    </div>
                    <span className="font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* User Growth Chart */}
        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>User Growth Trend</CardTitle>
                <CardDescription>New registrations by user type over time</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={userGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                  <YAxis stroke="#9ca3af" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                  />
                  <Bar dataKey="startups" fill="#22c55e" radius={[4, 4, 0, 0]} name="Startups" />
                  <Bar dataKey="mentors" fill="#a855f7" radius={[4, 4, 0, 0]} name="Mentors" />
                  <Bar dataKey="investors" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Investors" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Tables Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Registrations</CardTitle>
                  <CardDescription>New users awaiting verification</CardDescription>
                </div>
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback className={
                          user.type === "startup" ? "bg-green-500" :
                          user.type === "mentor" ? "bg-purple-500" : "bg-amber-500"
                        }>{user.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{user.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{user.type} • {user.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={user.status === "verified" ? "default" : "secondary"}>
                        {user.status === "verified" ? (
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                        ) : (
                          <Clock className="w-3 h-3 mr-1" />
                        )}
                        {user.status}
                      </Badge>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pending Approvals */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Pending Approvals</CardTitle>
                  <CardDescription>Items requiring admin action</CardDescription>
                </div>
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApprovals.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.type}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium">{item.amount}</span>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-100">
                          <CheckCircle2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-100">
                          <XCircle className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="shadow-soft bg-hero text-primary-foreground">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold">Platform Health Check</h3>
                <p className="text-primary-foreground/70 mt-1">
                  All systems operational. Last backup: 2 hours ago
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm text-primary-foreground/70">System Uptime</p>
                  <p className="text-2xl font-bold">99.98%</p>
                </div>
                <div className="w-px h-12 bg-primary-foreground/20" />
                <div className="text-right">
                  <p className="text-sm text-primary-foreground/70">Active Sessions</p>
                  <p className="text-2xl font-bold">342</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;

