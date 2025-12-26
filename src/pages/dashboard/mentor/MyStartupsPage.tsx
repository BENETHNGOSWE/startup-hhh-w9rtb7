import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import {
  Rocket,
  Search,
  Video,
  MessageSquare,
  Calendar,
  FileText,
  TrendingUp,
} from "lucide-react";

const startups = [
  { id: 1, name: "TechFlow Solutions", industry: "FinTech", stage: "Seed", progress: 75, sessions: 12, nextSession: "Today, 3:00 PM", avatar: "TS", status: "active" },
  { id: 2, name: "GreenGrow Agri", industry: "AgriTech", stage: "Pre-seed", progress: 45, sessions: 8, nextSession: "Tomorrow, 10:00 AM", avatar: "GG", status: "active" },
  { id: 3, name: "EduLearn Platform", industry: "EdTech", stage: "Seed", progress: 90, sessions: 15, nextSession: "Dec 8, 2:00 PM", avatar: "EL", status: "graduating" },
  { id: 4, name: "HealthCare Plus", industry: "HealthTech", stage: "Pre-seed", progress: 30, sessions: 4, nextSession: "Dec 10, 11:00 AM", avatar: "HC", status: "new" },
];

const MyStartupsPage = () => {
  return (
    <DashboardLayout role="mentor">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">My Startups</h1>
            <p className="text-muted-foreground mt-1">
              Manage your assigned startups
            </p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search startups..." className="pl-9 w-64" />
          </div>
        </div>

        {/* Startups Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {startups.map((startup) => (
            <Card key={startup.id} className="shadow-soft">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-14 w-14">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white text-lg">
                        {startup.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-lg">{startup.name}</h3>
                        {startup.status === "new" && (
                          <Badge className="bg-blue-100 text-blue-700">New</Badge>
                        )}
                        {startup.status === "graduating" && (
                          <Badge className="bg-green-100 text-green-700">Graduating</Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground">{startup.industry} • {startup.stage}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm text-muted-foreground">{startup.progress}%</span>
                    </div>
                    <Progress value={startup.progress} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{startup.sessions} sessions completed</span>
                    <span className="flex items-center gap-1 text-purple-600">
                      <Calendar className="w-4 h-4" />
                      Next: {startup.nextSession}
                    </span>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button variant="accent" className="flex-1">
                      <Video className="w-4 h-4 mr-2" />
                      Start Session
                    </Button>
                    <Button variant="outline">
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                    <Button variant="outline">
                      <FileText className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MyStartupsPage;

