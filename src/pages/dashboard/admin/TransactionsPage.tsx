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
  Search,
  Filter,
  Download,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Clock,
  DollarSign,
  CreditCard,
  Smartphone,
  Building2,
} from "lucide-react";

const transactions = [
  { id: "TXN001234567", type: "investment", from: "Afri Capital", to: "TechFlow Solutions", amount: 25000, method: "M-Pesa", status: "completed", date: "Dec 5, 2024" },
  { id: "TXN001234566", type: "withdrawal", from: "GreenGrow Agri", to: "Bank Account", amount: 15000, method: "Bank Transfer", status: "completed", date: "Dec 4, 2024" },
  { id: "TXN001234565", type: "investment", from: "TechVentures Ltd", to: "HealthCare Plus", amount: 50000, method: "Bank Transfer", status: "pending", date: "Dec 3, 2024" },
  { id: "TXN001234564", type: "subscription", from: "EduLearn Platform", to: "Platform", amount: 49, method: "M-Pesa", status: "completed", date: "Dec 2, 2024" },
  { id: "TXN001234563", type: "deposit", from: "Growth Partners", to: "Wallet", amount: 100000, method: "Bank Transfer", status: "completed", date: "Dec 1, 2024" },
  { id: "TXN001234562", type: "investment", from: "Angel Fund", to: "PaymentPro", amount: 35000, method: "Tigo Pesa", status: "completed", date: "Nov 30, 2024" },
];

const typeColors: Record<string, string> = {
  investment: "bg-green-100 text-green-700",
  withdrawal: "bg-red-100 text-red-700",
  deposit: "bg-blue-100 text-blue-700",
  subscription: "bg-purple-100 text-purple-700",
};

const methodIcons: Record<string, React.ReactNode> = {
  "M-Pesa": <Smartphone className="w-4 h-4" />,
  "Tigo Pesa": <Smartphone className="w-4 h-4" />,
  "Airtel Money": <Smartphone className="w-4 h-4" />,
  "Bank Transfer": <Building2 className="w-4 h-4" />,
};

const TransactionsPage = () => {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Transactions</h1>
            <p className="text-muted-foreground mt-1">
              Monitor all platform financial transactions
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                  <ArrowDownRight className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">$2.8M</p>
                  <p className="text-xs text-muted-foreground">Total Investments</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">$890K</p>
                  <p className="text-xs text-muted-foreground">Withdrawals</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">$148K</p>
                  <p className="text-xs text-muted-foreground">Platform Fees</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">23</p>
                  <p className="text-xs text-muted-foreground">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Transactions Table */}
        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>All platform transactions</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search transactions..." className="pl-9 w-64" />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all">
              <TabsList className="mb-4">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="investments">Investments</TabsTrigger>
                <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
                <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
              </TabsList>
              <TabsContent value="all">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Transaction ID</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>From / To</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Method</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((tx) => (
                      <TableRow key={tx.id}>
                        <TableCell className="font-mono text-sm">{tx.id}</TableCell>
                        <TableCell>
                          <Badge className={typeColors[tx.type]} variant="secondary">
                            {tx.type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{tx.from}</p>
                            <p className="text-sm text-muted-foreground">→ {tx.to}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={`font-bold ${tx.type === "withdrawal" ? "text-red-600" : "text-green-600"}`}>
                            {tx.type === "withdrawal" ? "-" : "+"}${tx.amount.toLocaleString()}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {methodIcons[tx.method]}
                            <span>{tx.method}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={tx.status === "completed" ? "default" : "secondary"}>
                            {tx.status === "completed" ? (
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                            ) : (
                              <Clock className="w-3 h-3 mr-1" />
                            )}
                            {tx.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{tx.date}</TableCell>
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

export default TransactionsPage;

