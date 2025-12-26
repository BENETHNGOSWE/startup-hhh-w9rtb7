import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Send,
  CreditCard,
  Smartphone,
  Building2,
  Clock,
  CheckCircle2,
  AlertCircle,
  Copy,
  QrCode,
  TrendingUp,
  History,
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

interface WalletPageProps {
  userRole: string;
}

const balanceHistory = [
  { date: "Nov 1", balance: 8500 },
  { date: "Nov 8", balance: 9200 },
  { date: "Nov 15", balance: 10500 },
  { date: "Nov 22", balance: 11200 },
  { date: "Nov 29", balance: 10800 },
  { date: "Dec 1", balance: 12340 },
  { date: "Dec 5", balance: 14850 },
];

const transactions = [
  {
    id: 1,
    type: "deposit",
    method: "M-Pesa",
    amount: 5000,
    status: "completed",
    date: "Dec 5, 2024",
    time: "2:34 PM",
    reference: "TXN001234567",
  },
  {
    id: 2,
    type: "withdrawal",
    method: "Bank Transfer",
    amount: 2000,
    status: "completed",
    date: "Dec 3, 2024",
    time: "10:15 AM",
    reference: "TXN001234566",
  },
  {
    id: 3,
    type: "transfer",
    method: "Internal",
    amount: 1500,
    status: "completed",
    date: "Dec 1, 2024",
    time: "4:22 PM",
    reference: "TXN001234565",
    recipient: "TechFlow Solutions",
  },
  {
    id: 4,
    type: "deposit",
    method: "Tigo Pesa",
    amount: 3000,
    status: "pending",
    date: "Nov 30, 2024",
    time: "11:45 AM",
    reference: "TXN001234564",
  },
  {
    id: 5,
    type: "deposit",
    method: "Airtel Money",
    amount: 2500,
    status: "completed",
    date: "Nov 28, 2024",
    time: "9:30 AM",
    reference: "TXN001234563",
  },
];

const paymentMethods = [
  { id: "mpesa", name: "M-Pesa", icon: Smartphone, color: "bg-green-500" },
  { id: "tigopesa", name: "Tigo Pesa", icon: Smartphone, color: "bg-blue-500" },
  { id: "airtelmoney", name: "Airtel Money", icon: Smartphone, color: "bg-red-500" },
  { id: "bank", name: "Bank Transfer", icon: Building2, color: "bg-purple-500" },
  { id: "card", name: "Debit/Credit Card", icon: CreditCard, color: "bg-amber-500" },
];

const WalletPage = ({ userRole }: WalletPageProps) => {
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [transferRecipient, setTransferRecipient] = useState("");

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Wallet</h1>
          <p className="text-muted-foreground mt-1">
            Manage your funds, deposits, and withdrawals
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Send className="w-4 h-4 mr-2" />
                Transfer
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Transfer Funds</DialogTitle>
                <DialogDescription>
                  Send money to another user on the platform
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label>Recipient</Label>
                  <Input
                    placeholder="Enter email or username"
                    value={transferRecipient}
                    onChange={(e) => setTransferRecipient(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Amount (USD)</Label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(e.target.value)}
                  />
                </div>
                <Button className="w-full" variant="accent">
                  Send Transfer
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="accent">
                <Plus className="w-4 h-4 mr-2" />
                Add Funds
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Add Funds to Wallet</DialogTitle>
                <DialogDescription>
                  Choose your preferred payment method
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label>Amount (USD)</Label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Payment Method</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {paymentMethods.map((method) => (
                      <div
                        key={method.id}
                        onClick={() => setSelectedMethod(method.id)}
                        className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedMethod === method.id
                            ? "border-accent bg-accent/5"
                            : "border-border hover:border-accent/50"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-lg ${method.color} flex items-center justify-center`}>
                            <method.icon className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-sm font-medium">{method.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <Button className="w-full" variant="accent" disabled={!depositAmount || !selectedMethod}>
                  Continue to Payment
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-soft bg-gradient-to-br from-accent via-amber-500 to-orange-500 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <Wallet className="w-6 h-6" />
              </div>
              <Badge variant="secondary" className="bg-white/20 text-white border-0">
                Active
              </Badge>
            </div>
            <p className="text-white/80 text-sm">Available Balance</p>
            <h2 className="text-4xl font-bold mt-1">$14,850.00</h2>
            <div className="mt-4 flex items-center gap-2 text-white/80 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>+12.5% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                <ArrowDownRight className="w-6 h-6" />
              </div>
            </div>
            <p className="text-muted-foreground text-sm">Total Deposits</p>
            <h2 className="text-3xl font-bold mt-1 text-green-600">$25,500.00</h2>
            <p className="mt-4 text-sm text-muted-foreground">
              12 transactions this month
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
                <ArrowUpRight className="w-6 h-6" />
              </div>
            </div>
            <p className="text-muted-foreground text-sm">Total Withdrawals</p>
            <h2 className="text-3xl font-bold mt-1 text-red-600">$10,650.00</h2>
            <p className="mt-4 text-sm text-muted-foreground">
              8 transactions this month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Chart & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-soft">
          <CardHeader>
            <CardTitle>Balance History</CardTitle>
            <CardDescription>Your wallet balance over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={balanceHistory}>
                  <defs>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
                  <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, "Balance"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="balance"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorBalance)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common wallet operations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full justify-start">
                  <Plus className="w-4 h-4 mr-2 text-green-600" />
                  Deposit Funds
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Deposit Funds</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Select Method</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose payment method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mpesa">M-Pesa</SelectItem>
                        <SelectItem value="tigo">Tigo Pesa</SelectItem>
                        <SelectItem value="airtel">Airtel Money</SelectItem>
                        <SelectItem value="bank">Bank Transfer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Amount</Label>
                    <Input type="number" placeholder="Enter amount" />
                  </div>
                  <Button className="w-full" variant="accent">Proceed</Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full justify-start">
                  <ArrowUpRight className="w-4 h-4 mr-2 text-red-600" />
                  Withdraw Funds
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Withdraw Funds</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Withdraw To</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose destination" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mpesa">M-Pesa</SelectItem>
                        <SelectItem value="bank">Bank Account</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Amount</Label>
                    <Input type="number" placeholder="Enter amount" />
                  </div>
                  <Button className="w-full" variant="accent">Withdraw</Button>
                </div>
              </DialogContent>
            </Dialog>

            <Button variant="outline" className="w-full justify-start">
              <Send className="w-4 h-4 mr-2 text-blue-600" />
              Transfer to User
            </Button>

            <Button variant="outline" className="w-full justify-start">
              <QrCode className="w-4 h-4 mr-2 text-purple-600" />
              Show QR Code
            </Button>

            <Button variant="outline" className="w-full justify-start">
              <History className="w-4 h-4 mr-2 text-amber-600" />
              Transaction History
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Transactions Table */}
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your latest wallet activity</CardDescription>
            </div>
            <Tabs defaultValue="all">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="deposits">Deposits</TabsTrigger>
                <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      tx.type === "deposit"
                        ? "bg-green-100 text-green-600"
                        : tx.type === "withdrawal"
                        ? "bg-red-100 text-red-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {tx.type === "deposit" && <ArrowDownRight className="w-6 h-6" />}
                    {tx.type === "withdrawal" && <ArrowUpRight className="w-6 h-6" />}
                    {tx.type === "transfer" && <Send className="w-6 h-6" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium capitalize">{tx.type}</p>
                      <Badge variant="outline" className="text-xs">
                        {tx.method}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {tx.date} at {tx.time}
                    </p>
                    {tx.recipient && (
                      <p className="text-xs text-muted-foreground">To: {tx.recipient}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p
                      className={`font-bold ${
                        tx.type === "withdrawal" || tx.type === "transfer"
                          ? "text-red-600"
                          : "text-green-600"
                      }`}
                    >
                      {tx.type === "withdrawal" || tx.type === "transfer" ? "-" : "+"}$
                      {tx.amount.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Copy className="w-3 h-3" />
                      {tx.reference}
                    </div>
                  </div>
                  <Badge
                    variant={tx.status === "completed" ? "default" : "secondary"}
                    className={
                      tx.status === "completed"
                        ? "bg-green-100 text-green-700 hover:bg-green-100"
                        : ""
                    }
                  >
                    {tx.status === "completed" ? (
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                    ) : (
                      <Clock className="w-3 h-3 mr-1" />
                    )}
                    {tx.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
          <Button variant="ghost" className="w-full mt-4">
            View All Transactions
          </Button>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Linked Payment Methods</CardTitle>
              <CardDescription>Your connected accounts for deposits and withdrawals</CardDescription>
            </div>
            <Button variant="outline">
              <Plus className="w-4 h-4 mr-2" />
              Add New
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg border border-green-200 bg-green-50 dark:bg-green-900/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium">M-Pesa</p>
                  <p className="text-xs text-muted-foreground">+255 712 345 678</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-700">Primary</Badge>
            </div>

            <div className="p-4 rounded-lg border border-border bg-muted/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium">CRDB Bank</p>
                  <p className="text-xs text-muted-foreground">****4532</p>
                </div>
              </div>
              <Badge variant="secondary">Verified</Badge>
            </div>

            <div className="p-4 rounded-lg border-2 border-dashed border-border hover:border-accent cursor-pointer transition-colors flex items-center justify-center">
              <div className="text-center">
                <Plus className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm font-medium">Add Payment Method</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WalletPage;

