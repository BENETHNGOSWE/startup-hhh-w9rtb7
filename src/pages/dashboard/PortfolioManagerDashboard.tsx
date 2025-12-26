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
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  FileText,
  ArrowUpRight,
  Eye,
  UserPlus,
  Megaphone,
  Building2,
  TrendingUp,
  ClipboardCheck,
  Handshake,
  Filter,
} from "lucide-react";
import {
  BarChart,
  Bar,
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

const complianceData = [
  { status: "Verified", count: 45, color: "#22c55e" },
  { status: "Pending", count: 23, color: "#f59e0b" },
  { status: "Rejected", count: 8, color: "#ef4444" },
  { status: "Incomplete", count: 12, color: "#94a3b8" },
];

const monthlyReviewData = [
  { month: "Jan", reviews: 12, approved: 10 },
  { month: "Feb", reviews: 18, approved: 15 },
  { month: "Mar", reviews: 24, approved: 20 },
  { month: "Apr", reviews: 15, approved: 12 },
  { month: "May", reviews: 28, approved: 24 },
  { month: "Jun", reviews: 32, approved: 28 },
];

const pendingCompliance = [
  {
    id: 1,
    startup: "TechFlow Solutions",
    document: "Tax Compliance Certificate",
    submittedDate: "Dec 1, 2024",
    priority: "high",
    avatar: "TS",
  },
  {
    id: 2,
    startup: "GreenGrow Agri",
    document: "Business Registration",
    submittedDate: "Dec 2, 2024",
    priority: "medium",
    avatar: "GG",
  },
  {
    id: 3,
    startup: "HealthCare Plus",
    document: "Bank Statement",
    submittedDate: "Dec 3, 2024",
    priority: "low",
    avatar: "HC",
  },
  {
    id: 4,
    startup: "EduLearn Platform",
    document: "Company Bylaws",
    submittedDate: "Dec 4, 2024",
    priority: "high",
    avatar: "EL",
  },
];

const campaignApprovals = [
  {
    id: 1,
    startup: "TechFlow Solutions",
    campaign: "Series A Fundraising",
    target: "$150,000",
    status: "pending",
    mentorApproval: true,
  },
  {
    id: 2,
    startup: "AgriTech Pro",
    campaign: "Seed Round",
    target: "$75,000",
    status: "pending",
    mentorApproval: true,
  },
  {
    id: 3,
    startup: "FinanceHub",
    campaign: "Pre-seed",
    target: "$50,000",
    status: "review",
    mentorApproval: false,
  },
];

const mentorAssignments = [
  {
    id: 1,
    startup: "HealthCare Plus",
    industry: "HealthTech",
    requestDate: "Dec 5, 2024",
    status: "unassigned",
  },
  {
    id: 2,
    startup: "LogiTrack",
    industry: "Logistics",
    requestDate: "Dec 4, 2024",
    status: "unassigned",
  },
];

const financialPartners = [
  { id: 1, name: "Afri Development Bank", type: "Loans", activeDeals: 12 },
  { id: 2, name: "TechFund Africa", type: "Grants", activeDeals: 8 },
  { id: 3, name: "EAC Finance Corp", type: "Both", activeDeals: 15 },
];

const PortfolioManagerDashboard = () => {
  return (
    <DashboardLayout role="portfolio-manager">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Portfolio Manager Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Manage startups, review compliance, and oversee campaign approvals.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter View
            </Button>
            <Button variant="accent">
              <ClipboardCheck className="w-4 h-4 mr-2" />
              Bulk Review
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Assigned Startups"
            value="88"
            change="+5"
            changeType="positive"
            icon={Rocket}
            iconColor="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
            description="under management"
          />
          <StatsCard
            title="Pending Reviews"
            value="23"
            change="-8"
            changeType="positive"
            icon={Clock}
            iconColor="bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
            description="compliance docs"
          />
          <StatsCard
            title="Campaign Approvals"
            value="6"
            change="+2"
            changeType="neutral"
            icon={Megaphone}
            iconColor="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
            description="awaiting review"
          />
          <StatsCard
            title="Success Rate"
            value="87%"
            change="+4%"
            changeType="positive"
            icon={TrendingUp}
            iconColor="bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
            description="approval rate"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Compliance Review Queue */}
          <Card className="lg:col-span-2 shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Compliance Review Queue</CardTitle>
                  <CardDescription>Documents awaiting your review</CardDescription>
                </div>
                <Tabs defaultValue="all" className="w-auto">
                  <TabsList className="h-8">
                    <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
                    <TabsTrigger value="high" className="text-xs">High Priority</TabsTrigger>
                    <TabsTrigger value="new" className="text-xs">New</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingCompliance.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:shadow-soft transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
                          {item.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold">{item.startup}</h4>
                        <p className="text-sm text-muted-foreground">{item.document}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          <Clock className="w-3 h-3 inline mr-1" />
                          Submitted: {item.submittedDate}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={
                          item.priority === "high" ? "destructive" :
                          item.priority === "medium" ? "default" : "secondary"
                        }
                      >
                        {item.priority} priority
                      </Badge>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="default" className="bg-green-600 hover:bg-green-700">
                          <CheckCircle2 className="w-4 h-4 mr-1" />
                          Approve
                        </Button>
                        <Button size="sm" variant="destructive">
                          <XCircle className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full mt-4">
                View All Pending Reviews
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* Compliance Status Distribution */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Compliance Status</CardTitle>
              <CardDescription>Document verification overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={complianceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={5}
                      dataKey="count"
                    >
                      {complianceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-4">
                {complianceData.map((item) => (
                  <div key={item.status} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span>{item.status}</span>
                    </div>
                    <span className="font-medium">{item.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Campaign Approvals & Mentor Assignments */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Campaign Approvals */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Megaphone className="w-5 h-5 text-blue-500" />
                    Campaign Approvals
                  </CardTitle>
                  <CardDescription>Crowdfunding campaigns pending approval</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaignApprovals.map((campaign) => (
                  <div key={campaign.id} className="p-4 rounded-lg bg-muted/50">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{campaign.startup}</h4>
                        <p className="text-sm text-muted-foreground">{campaign.campaign}</p>
                      </div>
                      <span className="font-bold text-green-600">{campaign.target}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {campaign.mentorApproval ? (
                          <Badge className="bg-green-100 text-green-700">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Mentor Approved
                          </Badge>
                        ) : (
                          <Badge variant="secondary">
                            <Clock className="w-3 h-3 mr-1" />
                            Awaiting Mentor
                          </Badge>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Review
                        </Button>
                        {campaign.mentorApproval && (
                          <Button size="sm" variant="accent">
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Mentor Assignments */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Handshake className="w-5 h-5 text-purple-500" />
                    Mentor Assignments
                  </CardTitle>
                  <CardDescription>Startups needing mentor assignment</CardDescription>
                </div>
                <Badge variant="destructive">{mentorAssignments.length} Pending</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mentorAssignments.map((item) => (
                  <div key={item.id} className="p-4 rounded-lg border-2 border-dashed border-amber-300 bg-amber-50 dark:bg-amber-900/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{item.startup}</h4>
                        <p className="text-sm text-muted-foreground">{item.industry}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Requested: {item.requestDate}
                        </p>
                      </div>
                      <Button variant="accent">
                        <UserPlus className="w-4 h-4 mr-2" />
                        Assign Mentor
                      </Button>
                    </div>
                  </div>
                ))}
                {mentorAssignments.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-green-500" />
                    <p>All startups have been assigned mentors!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Review Trend */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Review Activity</CardTitle>
              <CardDescription>Monthly compliance reviews and approvals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyReviewData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="reviews" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Reviews" />
                    <Bar dataKey="approved" fill="#22c55e" radius={[4, 4, 0, 0]} name="Approved" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Financial Partners */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-amber-500" />
                    Financial Partners
                  </CardTitle>
                  <CardDescription>Partner institutions for loans & grants</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  Add Partner
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {financialPartners.map((partner) => (
                  <div key={partner.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold">
                        {partner.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium">{partner.name}</p>
                        <p className="text-xs text-muted-foreground">{partner.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{partner.activeDeals}</p>
                      <p className="text-xs text-muted-foreground">Active Deals</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PortfolioManagerDashboard;

