import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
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
  Building2,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  Clock,
  Crown,
} from "lucide-react";

const investors = [
  { id: 1, name: "Afri Capital", type: "VC Fund", invested: 250000, deals: 8, status: "active", premium: true, avatar: "AC" },
  { id: 2, name: "TechVentures Ltd", type: "Angel Group", invested: 180000, deals: 12, status: "active", premium: true, avatar: "TV" },
  { id: 3, name: "Growth Partners", type: "Family Office", invested: 320000, deals: 6, status: "active", premium: true, avatar: "GP" },
  { id: 4, name: "East Africa Fund", type: "VC Fund", invested: 150000, deals: 5, status: "active", premium: false, avatar: "EA" },
  { id: 5, name: "Innovation Angels", type: "Angel Group", invested: 95000, deals: 15, status: "pending", premium: false, avatar: "IA" },
  { id: 6, name: "Startup Capital", type: "VC Fund", invested: 420000, deals: 10, status: "active", premium: true, avatar: "SC" },
];

const InvestorsPage = () => {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Investors Management</h1>
            <p className="text-muted-foreground mt-1">
              View and manage limited partners
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search investors..." className="pl-9 w-64" />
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
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">152</p>
                  <p className="text-xs text-muted-foreground">Total Investors</p>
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
                  <p className="text-2xl font-bold">$2.8M</p>
                  <p className="text-xs text-muted-foreground">Total Invested</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                  <Crown className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">38</p>
                  <p className="text-xs text-muted-foreground">Premium LPs</p>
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
                  <p className="text-2xl font-bold">+23%</p>
                  <p className="text-xs text-muted-foreground">This Quarter</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Investors Table */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>All Investors</CardTitle>
            <CardDescription>Platform limited partners</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Investor</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Total Invested</TableHead>
                  <TableHead>Deals</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Premium</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {investors.map((investor) => (
                  <TableRow key={investor.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback className="bg-gradient-to-br from-amber-500 to-orange-600 text-white">
                            {investor.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <p className="font-medium">{investor.name}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{investor.type}</Badge>
                    </TableCell>
                    <TableCell className="font-medium text-green-600">
                      ${investor.invested.toLocaleString()}
                    </TableCell>
                    <TableCell>{investor.deals}</TableCell>
                    <TableCell>
                      <Badge variant={investor.status === "active" ? "default" : "secondary"}>
                        {investor.status === "active" ? (
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                        ) : (
                          <Clock className="w-3 h-3 mr-1" />
                        )}
                        {investor.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {investor.premium ? (
                        <Badge className="bg-amber-100 text-amber-700">
                          <Crown className="w-3 h-3 mr-1" />
                          Premium
                        </Badge>
                      ) : (
                        <Badge variant="outline">Free</Badge>
                      )}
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
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <DollarSign className="w-4 h-4 mr-2" />
                            View Investments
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

export default InvestorsPage;

