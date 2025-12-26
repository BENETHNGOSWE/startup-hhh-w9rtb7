import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Rocket,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  Clock,
  Users,
  TrendingUp,
} from "lucide-react";

const startups = [
  { id: 1, name: "TechFlow Solutions", industry: "FinTech", mentor: "Dr. Sarah Johnson", progress: 75, compliance: "verified", status: "active", avatar: "TS" },
  { id: 2, name: "GreenGrow Agri", industry: "AgriTech", mentor: "Michael Chen", progress: 60, compliance: "pending", status: "active", avatar: "GG" },
  { id: 3, name: "HealthCare Plus", industry: "HealthTech", mentor: "Emily Brown", progress: 45, compliance: "verified", status: "active", avatar: "HC" },
  { id: 4, name: "EduLearn Platform", industry: "EdTech", mentor: "James Taylor", progress: 90, compliance: "verified", status: "graduating", avatar: "EL" },
  { id: 5, name: "LogiTrack", industry: "Logistics", mentor: null, progress: 15, compliance: "incomplete", status: "new", avatar: "LT" },
];

const complianceColors: Record<string, string> = {
  verified: "bg-green-100 text-green-700",
  pending: "bg-amber-100 text-amber-700",
  incomplete: "bg-red-100 text-red-700",
};

const StartupsPage = () => {
  return (
    <DashboardLayout role="portfolio-manager">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Assigned Startups</h1>
            <p className="text-muted-foreground mt-1">
              Manage your assigned startup portfolio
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
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Rocket className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">24</p>
                  <p className="text-xs text-muted-foreground">Total Startups</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">18</p>
                  <p className="text-xs text-muted-foreground">Compliant</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">22</p>
                  <p className="text-xs text-muted-foreground">With Mentors</p>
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
                  <p className="text-2xl font-bold">3</p>
                  <p className="text-xs text-muted-foreground">Graduating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Startups List */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Startup Portfolio</CardTitle>
            <CardDescription>Your assigned startups for review</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {startups.map((startup) => (
                <div key={startup.id} className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
                          {startup.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{startup.name}</h4>
                          {startup.status === "new" && (
                            <Badge className="bg-blue-100 text-blue-700">New</Badge>
                          )}
                          {startup.status === "graduating" && (
                            <Badge className="bg-green-100 text-green-700">Graduating</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{startup.industry}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Mentor</p>
                        <p className="font-medium">{startup.mentor || "Unassigned"}</p>
                      </div>
                      <div className="w-32">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{startup.progress}%</span>
                        </div>
                        <Progress value={startup.progress} className="h-2" />
                      </div>
                      <Badge className={complianceColors[startup.compliance]} variant="secondary">
                        {startup.compliance}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        Review
                      </Button>
                    </div>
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

export default StartupsPage;

