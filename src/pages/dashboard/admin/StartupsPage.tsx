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
import {
  Rocket,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  CheckCircle2,
  Clock,
  XCircle,
  TrendingUp,
  Users,
  DollarSign,
} from "lucide-react";

const startups = [
  { id: 1, name: "TechFlow Solutions", industry: "FinTech", stage: "Seed", raised: 87500, target: 150000, status: "active", compliance: "verified", avatar: "TS" },
  { id: 2, name: "GreenGrow Agri", industry: "AgriTech", stage: "Pre-seed", raised: 45000, target: 80000, status: "active", compliance: "pending", avatar: "GG" },
  { id: 3, name: "HealthCare Plus", industry: "HealthTech", stage: "Seed", raised: 120000, target: 200000, status: "active", compliance: "verified", avatar: "HC" },
  { id: 4, name: "EduLearn Platform", industry: "EdTech", stage: "Series A", raised: 350000, target: 500000, status: "active", compliance: "verified", avatar: "EL" },
  { id: 5, name: "LogiTrack", industry: "Logistics", stage: "Pre-seed", raised: 0, target: 100000, status: "pending", compliance: "incomplete", avatar: "LT" },
  { id: 6, name: "PaymentPro", industry: "FinTech", stage: "Seed", raised: 95000, target: 120000, status: "active", compliance: "verified", avatar: "PP" },
];

const complianceColors: Record<string, string> = {
  verified: "bg-green-100 text-green-700",
  pending: "bg-amber-100 text-amber-700",
  incomplete: "bg-red-100 text-red-700",
};

const StartupsPage = () => {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Startups Management</h1>
            <p className="text-muted-foreground mt-1">
              View and manage all registered startups
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search startups..." className="pl-9 w-64" />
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
                  <Rocket className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">482</p>
                  <p className="text-xs text-muted-foreground">Total Startups</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">156</p>
                  <p className="text-xs text-muted-foreground">Active Campaigns</p>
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
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">89%</p>
                  <p className="text-xs text-muted-foreground">Compliance Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Startups Table */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>All Startups</CardTitle>
            <CardDescription>Complete list of registered startups</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Startup</TableHead>
                  <TableHead>Industry</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead>Funding Progress</TableHead>
                  <TableHead>Compliance</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {startups.map((startup) => (
                  <TableRow key={startup.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback className="bg-gradient-to-br from-green-500 to-emerald-600 text-white">
                            {startup.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{startup.name}</p>
                          <Badge variant="outline" className="text-xs">{startup.status}</Badge>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{startup.industry}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{startup.stage}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span>${startup.raised.toLocaleString()}</span>
                          <span className="text-muted-foreground">of ${startup.target.toLocaleString()}</span>
                        </div>
                        <Progress value={(startup.raised / startup.target) * 100} className="h-2" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={complianceColors[startup.compliance]} variant="secondary">
                        {startup.compliance === "verified" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                        {startup.compliance === "pending" && <Clock className="w-3 h-3 mr-1" />}
                        {startup.compliance === "incomplete" && <XCircle className="w-3 h-3 mr-1" />}
                        {startup.compliance}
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
                          <DropdownMenuItem>
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                            Review Compliance
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Users className="w-4 h-4 mr-2" />
                            Assign Mentor
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default StartupsPage;

