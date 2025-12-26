import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  GraduationCap,
  Calendar,
  Video,
  MessageSquare,
  Star,
  Clock,
  CheckCircle2,
  Play,
  FileText,
} from "lucide-react";

const mentor = {
  name: "Dr. Sarah Johnson",
  expertise: "Finance & Strategy",
  rating: 4.9,
  sessions: 12,
  avatar: "SJ",
};

const sessions = [
  { id: 1, topic: "Financial Planning & Projections", date: "Today, 3:00 PM", status: "upcoming", duration: "60 min" },
  { id: 2, topic: "Go-to-Market Strategy", date: "Dec 10, 10:00 AM", status: "scheduled", duration: "45 min" },
  { id: 3, topic: "Pitch Deck Review", date: "Dec 5, 2024", status: "completed", duration: "60 min" },
  { id: 4, topic: "Business Model Canvas", date: "Dec 1, 2024", status: "completed", duration: "45 min" },
];

const MentorshipPage = () => {
  return (
    <DashboardLayout role="startup">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Mentorship</h1>
            <p className="text-muted-foreground mt-1">
              Connect with your mentor and manage sessions
            </p>
          </div>
          <Button variant="accent">
            <Calendar className="w-4 h-4 mr-2" />
            Book Session
          </Button>
        </div>

        {/* Mentor Card */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-purple-500" />
              Your Assigned Mentor
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <Avatar className="h-20 w-20">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white text-xl">
                  {mentor.avatar}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-xl font-bold">{mentor.name}</h3>
                <p className="text-muted-foreground">{mentor.expertise}</p>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                    <span className="font-medium">{mentor.rating}</span>
                  </div>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{mentor.sessions} sessions completed</span>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Message
                </Button>
                <Button variant="accent">
                  <Video className="w-4 h-4 mr-2" />
                  Start Call
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sessions */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Mentorship Sessions</CardTitle>
            <CardDescription>Your scheduled and past sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className={`p-4 rounded-lg border ${
                    session.status === "upcoming"
                      ? "border-purple-200 bg-purple-50 dark:bg-purple-900/20"
                      : "border-border"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        session.status === "completed" ? "bg-green-100 text-green-600" :
                        session.status === "upcoming" ? "bg-purple-100 text-purple-600" :
                        "bg-blue-100 text-blue-600"
                      }`}>
                        {session.status === "completed" ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <Video className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium">{session.topic}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          <span>{session.date}</span>
                          <span>•</span>
                          <Clock className="w-3 h-3" />
                          <span>{session.duration}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {session.status === "upcoming" && (
                        <Button variant="accent" size="sm">
                          <Play className="w-3 h-3 mr-1" />
                          Join Now
                        </Button>
                      )}
                      {session.status === "scheduled" && (
                        <Badge variant="secondary">Scheduled</Badge>
                      )}
                      {session.status === "completed" && (
                        <>
                          <Badge className="bg-green-100 text-green-700">Completed</Badge>
                          <Button variant="ghost" size="sm">
                            <FileText className="w-4 h-4" />
                          </Button>
                        </>
                      )}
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

export default MentorshipPage;

