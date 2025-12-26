import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  GraduationCap,
  Search,
  Plus,
  Star,
  ArrowRight,
} from "lucide-react";

const unassignedStartups = [
  { id: 1, name: "LogiTrack", industry: "Logistics", avatar: "LT", stage: "Pre-seed" },
  { id: 2, name: "CleanEnergy", industry: "CleanTech", avatar: "CE", stage: "Seed" },
];

const mentors = [
  { id: 1, name: "Dr. Sarah Johnson", expertise: "Finance & Strategy", assigned: 8, capacity: 10, rating: 4.9, avatar: "SJ" },
  { id: 2, name: "Michael Chen", expertise: "Technology & Product", assigned: 6, capacity: 8, rating: 4.8, avatar: "MC" },
  { id: 3, name: "Emily Brown", expertise: "Marketing & Sales", assigned: 5, capacity: 6, rating: 4.7, avatar: "EB" },
  { id: 4, name: "James Taylor", expertise: "Investment & Fundraising", assigned: 7, capacity: 10, rating: 4.9, avatar: "JT" },
];

const recentAssignments = [
  { id: 1, startup: "PaymentPro", mentor: "James Taylor", date: "Dec 1, 2024" },
  { id: 2, startup: "FarmConnect", mentor: "Michael Chen", date: "Nov 28, 2024" },
  { id: 3, startup: "MediCare App", mentor: "Emily Brown", date: "Nov 25, 2024" },
];

const MentorAssignmentsPage = () => {
  return (
    <DashboardLayout role="portfolio-manager">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Mentor Assignments</h1>
            <p className="text-muted-foreground mt-1">Assign mentors to startups</p>
          </div>
          <Button variant="accent">
            <Plus className="w-4 h-4 mr-2" />
            New Assignment
          </Button>
        </div>

        {unassignedStartups.length > 0 && (
          <Card className="shadow-soft border-amber-200 bg-amber-50/50">
            <CardHeader>
              <CardTitle className="text-amber-700">Unassigned Startups ({unassignedStartups.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {unassignedStartups.map((startup) => (
                  <div key={startup.id} className="flex items-center justify-between p-4 rounded-lg bg-white border border-amber-200">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-gradient-to-br from-amber-500 to-orange-600 text-white">
                          {startup.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium">{startup.name}</h4>
                        <p className="text-sm text-muted-foreground">{startup.industry}</p>
                      </div>
                    </div>
                    <Button variant="accent" size="sm">
                      Assign <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Available Mentors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mentors.map((mentor) => (
                <div key={mentor.id} className="flex items-center justify-between p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white">
                        {mentor.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-medium">{mentor.name}</h4>
                      <p className="text-sm text-muted-foreground">{mentor.expertise}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-2xl font-bold">{mentor.assigned}/{mentor.capacity}</p>
                      <p className="text-xs text-muted-foreground">Startups</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                      <span>{mentor.rating}</span>
                    </div>
                    <Badge variant={mentor.assigned < mentor.capacity ? "default" : "secondary"}>
                      {mentor.assigned < mentor.capacity ? "Available" : "At Capacity"}
                    </Badge>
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

export default MentorAssignmentsPage;

