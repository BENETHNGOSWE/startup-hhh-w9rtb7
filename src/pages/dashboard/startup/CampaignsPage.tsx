import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Megaphone,
  Plus,
  Play,
  Pause,
  CheckCircle2,
  Clock,
  Users,
  DollarSign,
  Calendar,
  Eye,
  Edit,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const fundingData = [
  { day: "Mon", amount: 5000 },
  { day: "Tue", amount: 8000 },
  { day: "Wed", amount: 12000 },
  { day: "Thu", amount: 18000 },
  { day: "Fri", amount: 25000 },
  { day: "Sat", amount: 35000 },
  { day: "Sun", amount: 45000 },
];

const campaigns = [
  {
    id: 1,
    name: "Series A Fundraising",
    target: 150000,
    raised: 87500,
    investors: 23,
    daysLeft: 18,
    status: "active",
    startDate: "Nov 15, 2024",
  },
  {
    id: 2,
    name: "Seed Round",
    target: 50000,
    raised: 50000,
    investors: 15,
    daysLeft: 0,
    status: "completed",
    startDate: "Sep 1, 2024",
  },
];

const statusConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  active: { color: "bg-green-100 text-green-700", icon: <Play className="w-3 h-3" /> },
  paused: { color: "bg-amber-100 text-amber-700", icon: <Pause className="w-3 h-3" /> },
  completed: { color: "bg-blue-100 text-blue-700", icon: <CheckCircle2 className="w-3 h-3" /> },
  pending: { color: "bg-gray-100 text-gray-700", icon: <Clock className="w-3 h-3" /> },
};

const CampaignsPage = () => {
  const activeCampaign = campaigns.find(c => c.status === "active");

  return (
    <DashboardLayout role="startup">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Campaigns</h1>
            <p className="text-muted-foreground mt-1">
              Manage your crowdfunding campaigns
            </p>
          </div>
          <Button variant="accent">
            <Plus className="w-4 h-4 mr-2" />
            Create Campaign
          </Button>
        </div>

        {/* Active Campaign Overview */}
        {activeCampaign && (
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Megaphone className="w-5 h-5 text-green-500" />
                    {activeCampaign.name}
                  </CardTitle>
                  <CardDescription>Active Campaign</CardDescription>
                </div>
                <Badge className={statusConfig[activeCampaign.status].color}>
                  {statusConfig[activeCampaign.status].icon}
                  <span className="ml-1 capitalize">{activeCampaign.status}</span>
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-3xl font-bold">${activeCampaign.raised.toLocaleString()}</span>
                        <span className="text-muted-foreground">of ${activeCampaign.target.toLocaleString()}</span>
                      </div>
                      <Progress value={(activeCampaign.raised / activeCampaign.target) * 100} className="h-3" />
                      <p className="text-sm text-muted-foreground mt-2">
                        {((activeCampaign.raised / activeCampaign.target) * 100).toFixed(1)}% funded
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 rounded-lg bg-muted/50 text-center">
                        <Users className="w-5 h-5 mx-auto text-blue-500" />
                        <p className="text-2xl font-bold mt-2">{activeCampaign.investors}</p>
                        <p className="text-xs text-muted-foreground">Investors</p>
                      </div>
                      <div className="p-4 rounded-lg bg-muted/50 text-center">
                        <Calendar className="w-5 h-5 mx-auto text-amber-500" />
                        <p className="text-2xl font-bold mt-2">{activeCampaign.daysLeft}</p>
                        <p className="text-xs text-muted-foreground">Days Left</p>
                      </div>
                      <div className="p-4 rounded-lg bg-muted/50 text-center">
                        <DollarSign className="w-5 h-5 mx-auto text-green-500" />
                        <p className="text-2xl font-bold mt-2">${Math.round(activeCampaign.raised / activeCampaign.investors).toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Avg. Investment</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Daily Progress</h4>
                  <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={fundingData}>
                        <defs>
                          <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="day" stroke="#9ca3af" fontSize={10} />
                        <YAxis stroke="#9ca3af" fontSize={10} tickFormatter={(v) => `$${v / 1000}k`} />
                        <Tooltip />
                        <Area
                          type="monotone"
                          dataKey="amount"
                          stroke="#22c55e"
                          fillOpacity={1}
                          fill="url(#colorAmount)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  View Public Page
                </Button>
                <Button variant="outline">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Campaign
                </Button>
                <Button variant="outline">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Analytics
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* All Campaigns */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>All Campaigns</CardTitle>
            <CardDescription>Your campaign history</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {campaigns.map((campaign) => (
                <div key={campaign.id} className="p-4 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-medium">{campaign.name}</h4>
                      <p className="text-sm text-muted-foreground">Started: {campaign.startDate}</p>
                    </div>
                    <Badge className={statusConfig[campaign.status].color}>
                      {statusConfig[campaign.status].icon}
                      <span className="ml-1 capitalize">{campaign.status}</span>
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>${campaign.raised.toLocaleString()} raised</span>
                      <span className="text-muted-foreground">of ${campaign.target.toLocaleString()}</span>
                    </div>
                    <Progress value={(campaign.raised / campaign.target) * 100} className="h-2" />
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {campaign.investors} investors
                      </span>
                      {campaign.daysLeft > 0 && (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {campaign.daysLeft} days left
                        </span>
                      )}
                    </div>
                    <Button variant="ghost" size="sm">
                      View Details
                      <ArrowUpRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default CampaignsPage;

