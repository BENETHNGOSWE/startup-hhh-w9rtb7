import { ReactNode, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Rocket,
  LayoutDashboard,
  Users,
  Briefcase,
  TrendingUp,
  Wallet,
  FileText,
  Settings,
  Bell,
  LogOut,
  Moon,
  Sun,
  CreditCard,
  Target,
  GraduationCap,
  Building2,
  PieChart,
  UserCog,
  Megaphone,
  ClipboardList,
  Handshake,
  Crown,
  ChevronUp,
  Search,
} from "lucide-react";
import { Input } from "@/components/ui/input";

interface DashboardLayoutProps {
  children: ReactNode;
  role: "admin" | "portfolio-manager" | "mentor" | "startup" | "investor";
}

const roleConfig = {
  admin: {
    title: "Admin",
    color: "bg-red-500",
    menuItems: [
      { title: "Overview", icon: LayoutDashboard, href: "/dashboard/admin" },
      { title: "Users Management", icon: Users, href: "/dashboard/admin/users" },
      { title: "Startups", icon: Rocket, href: "/dashboard/admin/startups" },
      { title: "Mentors", icon: GraduationCap, href: "/dashboard/admin/mentors" },
      { title: "Investors", icon: Building2, href: "/dashboard/admin/investors" },
      { title: "Campaigns", icon: Megaphone, href: "/dashboard/admin/campaigns" },
      { title: "Transactions", icon: CreditCard, href: "/dashboard/admin/transactions" },
      { title: "Subscriptions", icon: Crown, href: "/dashboard/admin/subscriptions" },
      { title: "Reports", icon: PieChart, href: "/dashboard/admin/reports" },
      { title: "Settings", icon: Settings, href: "/dashboard/admin/settings" },
    ],
  },
  "portfolio-manager": {
    title: "Portfolio Manager",
    color: "bg-blue-500",
    menuItems: [
      { title: "Overview", icon: LayoutDashboard, href: "/dashboard/portfolio-manager" },
      { title: "Assigned Startups", icon: Rocket, href: "/dashboard/portfolio-manager/startups" },
      { title: "Compliance Review", icon: ClipboardList, href: "/dashboard/portfolio-manager/compliance" },
      { title: "Mentor Assignments", icon: Handshake, href: "/dashboard/portfolio-manager/mentors" },
      { title: "Campaign Approvals", icon: Megaphone, href: "/dashboard/portfolio-manager/campaigns" },
      { title: "Financial Partners", icon: Building2, href: "/dashboard/portfolio-manager/partners" },
      { title: "Settings", icon: Settings, href: "/dashboard/portfolio-manager/settings" },
    ],
  },
  mentor: {
    title: "Mentor",
    color: "bg-purple-500",
    menuItems: [
      { title: "Overview", icon: LayoutDashboard, href: "/dashboard/mentor" },
      { title: "My Startups", icon: Rocket, href: "/dashboard/mentor/startups" },
      { title: "Sessions", icon: GraduationCap, href: "/dashboard/mentor/sessions" },
      { title: "Reports", icon: FileText, href: "/dashboard/mentor/reports" },
      { title: "Training", icon: Target, href: "/dashboard/mentor/training" },
      { title: "Earnings", icon: Wallet, href: "/dashboard/mentor/earnings" },
      { title: "Settings", icon: Settings, href: "/dashboard/mentor/settings" },
    ],
  },
  startup: {
    title: "Startup",
    color: "bg-green-500",
    menuItems: [
      { title: "Overview", icon: LayoutDashboard, href: "/dashboard/startup" },
      { title: "My Profile", icon: Briefcase, href: "/dashboard/startup/profile" },
      { title: "Compliance", icon: ClipboardList, href: "/dashboard/startup/compliance" },
      { title: "Mentorship", icon: GraduationCap, href: "/dashboard/startup/mentorship" },
      { title: "Campaigns", icon: Megaphone, href: "/dashboard/startup/campaigns" },
      { title: "Wallet", icon: Wallet, href: "/dashboard/startup/wallet" },
      { title: "Analytics", icon: TrendingUp, href: "/dashboard/startup/analytics" },
      { title: "Settings", icon: Settings, href: "/dashboard/startup/settings" },
    ],
  },
  investor: {
    title: "Investor",
    color: "bg-amber-500",
    menuItems: [
      { title: "Overview", icon: LayoutDashboard, href: "/dashboard/investor" },
      { title: "Deal Pipeline", icon: Target, href: "/dashboard/investor/deals" },
      { title: "My Portfolio", icon: PieChart, href: "/dashboard/investor/portfolio" },
      { title: "Documents", icon: FileText, href: "/dashboard/investor/documents" },
      { title: "Settings", icon: Settings, href: "/dashboard/investor/settings" },
    ],
  },
};

const DashboardLayout = ({ children, role }: DashboardLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const config = roleConfig[role];

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <SidebarProvider>
      <Sidebar className="border-r border-sidebar-border">
        <SidebarHeader className="p-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-accent-gradient flex items-center justify-center shadow-medium group-hover:shadow-glow transition-shadow duration-300">
              <Rocket className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <span className="text-lg font-bold text-sidebar-foreground">
                Startup<span className="text-gradient">Arena</span>
              </span>
              <Badge variant="outline" className={`ml-2 ${config.color} text-white border-0 text-[10px]`}>
                {config.title}
              </Badge>
            </div>
          </Link>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {config.menuItems.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={location.pathname === item.href}
                      tooltip={item.title}
                    >
                      <Link to={item.href}>
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="p-4 border-t border-sidebar-border">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-sidebar-accent transition-colors">
                <Avatar className="h-9 w-9">
                  <AvatarImage src="/placeholder.svg" alt="User" />
                  <AvatarFallback className={config.color}>
                    {role.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium text-sidebar-foreground">Demo User</p>
                  <p className="text-xs text-sidebar-foreground/60">demo@example.com</p>
                </div>
                <ChevronUp className="w-4 h-4 text-sidebar-foreground/60" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to={`/dashboard/${role}/settings`}>
                  <UserCog className="w-4 h-4 mr-2" />
                  Profile Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={toggleDarkMode}>
                {darkMode ? <Sun className="w-4 h-4 mr-2" /> : <Moon className="w-4 h-4 mr-2" />}
                {darkMode ? "Light Mode" : "Dark Mode"}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                <LogOut className="w-4 h-4 mr-2" />
                Log Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        {/* Top Bar */}
        <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-6 bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="w-72 pl-9 h-9 bg-muted/50"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg" alt="User" />
                    <AvatarFallback className={config.color}>
                      {role.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span>Demo User</span>
                    <span className="text-xs font-normal text-muted-foreground">demo@example.com</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to={`/dashboard/${role}/settings`}>
                    <UserCog className="w-4 h-4 mr-2" />
                    Profile Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={toggleDarkMode}>
                  {darkMode ? <Sun className="w-4 h-4 mr-2" /> : <Moon className="w-4 h-4 mr-2" />}
                  {darkMode ? "Light Mode" : "Dark Mode"}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                  <LogOut className="w-4 h-4 mr-2" />
                  Log Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto bg-subtle-gradient min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashboardLayout;

