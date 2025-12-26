import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Crown,
  Search,
  Users,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  Clock,
  Rocket,
  GraduationCap,
  Building2,
  Settings,
} from "lucide-react";

const subscriptions = [
  { id: 1, user: "TechFlow Solutions", type: "Startup Premium", plan: "yearly", amount: 499, status: "active", nextBilling: "Nov 15, 2025" },
  { id: 2, user: "Dr. Sarah Johnson", type: "Mentor Premium", plan: "monthly", amount: 29, status: "active", nextBilling: "Jan 10, 2025" },
  { id: 3, user: "Afri Capital", type: "Investor Premium", plan: "yearly", amount: 999, status: "active", nextBilling: "Jun 1, 2025" },
  { id: 4, user: "GreenGrow Agri", type: "Startup Premium", plan: "monthly", amount: 49, status: "active", nextBilling: "Jan 5, 2025" },
  { id: 5, user: "Michael Chen", type: "Mentor Premium", plan: "yearly", amount: 299, status: "cancelled", nextBilling: "-" },
  { id: 6, user: "TechVentures Ltd", type: "Investor Premium", plan: "yearly", amount: 999, status: "active", nextBilling: "Mar 15, 2025" },
];

const typeColors: Record<string, string> = {
  "Startup Premium": "bg-green-100 text-green-700",
  "Mentor Premium": "bg-purple-100 text-purple-700",
  "Investor Premium": "bg-amber-100 text-amber-700",
};

const typeIcons: Record<string, React.ReactNode> = {
  "Startup Premium": <Rocket className="w-4 h-4" />,
  "Mentor Premium": <GraduationCap className="w-4 h-4" />,
  "Investor Premium": <Building2 className="w-4 h-4" />,
};

const SubscriptionsPage = () => {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Subscriptions</h1>
            <p className="text-muted-foreground mt-1">
              Manage premium subscriptions and pricing
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Pricing Settings
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Crown className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">263</p>
                  <p className="text-xs text-muted-foreground">Active Subscribers</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">$48K</p>
                  <p className="text-xs text-muted-foreground">Monthly Revenue</p>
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
                  <p className="text-2xl font-bold">+18%</p>
                  <p className="text-xs text-muted-foreground">Growth Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">4.2%</p>
                  <p className="text-xs text-muted-foreground">Churn Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-soft border-green-200">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-green-600" />
                <CardTitle className="text-lg">Startup Premium</CardTitle>
              </div>
              <CardDescription>For startups ready to scale</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold">$49<span className="text-sm font-normal text-muted-foreground">/month</span></p>
                <p className="text-sm text-muted-foreground">or $499/year (save 15%)</p>
                <p className="text-sm font-medium text-green-600">180 active subscribers</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft border-purple-200">
            <CardHeader>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-purple-600" />
                <CardTitle className="text-lg">Mentor Premium</CardTitle>
              </div>
              <CardDescription>For professional mentors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold">$29<span className="text-sm font-normal text-muted-foreground">/month</span></p>
                <p className="text-sm text-muted-foreground">or $299/year (save 14%)</p>
                <p className="text-sm font-medium text-purple-600">45 active subscribers</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft border-amber-200">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-amber-600" />
                <CardTitle className="text-lg">Investor Premium</CardTitle>
              </div>
              <CardDescription>For limited partners</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold">$99<span className="text-sm font-normal text-muted-foreground">/month</span></p>
                <p className="text-sm text-muted-foreground">or $999/year (save 16%)</p>
                <p className="text-sm font-medium text-amber-600">38 active subscribers</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Subscriptions Table */}
        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle>All Subscriptions</CardTitle>
                <CardDescription>Manage subscriber accounts</CardDescription>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search subscribers..." className="pl-9 w-64" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subscriber</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Billing</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Next Billing</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subscriptions.map((sub) => (
                  <TableRow key={sub.id}>
                    <TableCell className="font-medium">{sub.user}</TableCell>
                    <TableCell>
                      <Badge className={typeColors[sub.type]} variant="secondary">
                        {typeIcons[sub.type]}
                        <span className="ml-1">{sub.type}</span>
                      </Badge>
                    </TableCell>
                    <TableCell className="capitalize">{sub.plan}</TableCell>
                    <TableCell className="font-medium">${sub.amount}</TableCell>
                    <TableCell>
                      <Badge variant={sub.status === "active" ? "default" : "secondary"}>
                        {sub.status === "active" ? (
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                        ) : (
                          <Clock className="w-3 h-3 mr-1" />
                        )}
                        {sub.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{sub.nextBilling}</TableCell>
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

export default SubscriptionsPage;

