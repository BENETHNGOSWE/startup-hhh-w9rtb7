import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Megaphone,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  CheckCircle2,
  Clock,
  XCircle,
  Play,
  Pause,
  TrendingUp,
  DollarSign,
  Calendar,
} from "lucide-react";

const campaigns = [
  { id: 1, startup: "TechFlow Solutions", name: "Series A Fundraising", target: 150000, raised: 87500, investors: 23, daysLeft: 18, status: "active", avatar: "TS" },
  { id: 2, startup: "GreenGrow Agri", name: "Seed Round", target: 80000, raised: 45000, investors: 15, daysLeft: 25, status: "active", avatar: "GG" },
  { id: 3, startup: "HealthCare Plus", name: "Expansion Fund", target: 200000, raised: 200000, investors: 45, daysLeft: 0, status: "completed", avatar: "HC" },
  { id: 4, startup: "EduLearn Platform", name: "Series A", target: 500000, raised: 350000, investors: 62, daysLeft: 10, status: "active", avatar: "EL" },
  { id: 5, startup: "LogiTrack", name: "Pre-seed Round", target: 100000, raised: 0, investors: 0, daysLeft: 30, status: "pending", avatar: "LT" },
  { id: 6, startup: "PaymentPro", name: "Bridge Round", target: 120000, raised: 95000, investors: 28, daysLeft: 5, status: "active", avatar: "PP" },
];

const statusColors: Record<string, string> = {
  active: "bg-green-100 text-green-700",
  pending: "bg-amber-100 text-amber-700",
  completed: "bg-blue-100 text-blue-700",
  paused: "bg-gray-100 text-gray-700",
};

const CampaignsPage = () => {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Campaigns Management</h1>
            <p className="text-muted-foreground mt-1">
              Oversee all crowdfunding campaigns
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search campaigns..." className="pl-9 w-64" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                  <Play className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">42</p>
                  <p className="text-xs text-muted-foreground">Active Campaigns</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">128</p>
                  <p className="text-xs text-muted-foreground">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">$2.8M</p>
                  <p className="text-xs text-muted-foreground">Total Raised</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">78%</p>
                  <p className="text-xs text-muted-foreground">Success Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Campaigns Table */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>All Campaigns</CardTitle>
            <CardDescription>Manage crowdfunding campaigns</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all">
              <TabsList className="mb-4">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="pending">Pending</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
              </TabsList>
              <TabsContent value="all">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Campaign</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Investors</TableHead>
                      <TableHead>Time Left</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {campaigns.map((campaign) => (
                      <TableRow key={campaign.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src="/placeholder.svg" />
                              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
                                {campaign.avatar}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{campaign.name}</p>
                              <p className="text-sm text-muted-foreground">{campaign.startup}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1 w-40">
                            <div className="flex items-center justify-between text-sm">
                              <span className="font-medium">${campaign.raised.toLocaleString()}</span>
                              <span className="text-muted-foreground text-xs">
                                {Math.round((campaign.raised / campaign.target) * 100)}%
                              </span>
                            </div>
                            <Progress value={(campaign.raised / campaign.target) * 100} className="h-2" />
                            <p className="text-xs text-muted-foreground">
                              of ${campaign.target.toLocaleString()}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-medium">{campaign.investors}</span>
                        </TableCell>
                        <TableCell>
                          {campaign.daysLeft > 0 ? (
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4 text-muted-foreground" />
                              <span>{campaign.daysLeft} days</span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">Ended</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge className={statusColors[campaign.status]} variant="secondary">
                            {campaign.status === "active" && <Play className="w-3 h-3 mr-1" />}
                            {campaign.status === "pending" && <Clock className="w-3 h-3 mr-1" />}
                            {campaign.status === "completed" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                            {campaign.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              {campaign.status === "pending" && (
                                <DropdownMenuItem>
                                  <CheckCircle2 className="w-4 h-4 mr-2" />
                                  Approve Campaign
                                </DropdownMenuItem>
                              )}
                              {campaign.status === "active" && (
                                <DropdownMenuItem>
                                  <Pause className="w-4 h-4 mr-2" />
                                  Pause Campaign
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem className="text-red-600">
                                <XCircle className="w-4 h-4 mr-2" />
                                Reject
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default CampaignsPage;

