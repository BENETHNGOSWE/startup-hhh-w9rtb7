import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BookOpen,
  Play,
  CheckCircle2,
  Clock,
  Award,
  ArrowRight,
  Video,
} from "lucide-react";

const modules = [
  { id: 1, title: "Advanced Mentorship Techniques", lessons: 12, duration: "4 hours", progress: 100, status: "completed" },
  { id: 2, title: "Financial Analysis for Startups", lessons: 8, duration: "3 hours", progress: 65, status: "in-progress" },
  { id: 3, title: "Investment Readiness Assessment", lessons: 10, duration: "3.5 hours", progress: 0, status: "not-started" },
  { id: 4, title: "Pitch Deck Mastery", lessons: 6, duration: "2 hours", progress: 0, status: "not-started" },
  { id: 5, title: "Go-to-Market Strategy", lessons: 9, duration: "3 hours", progress: 0, status: "not-started" },
];

const TrainingPage = () => {
  return (
    <DashboardLayout role="mentor">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Training Modules</h1>
            <p className="text-muted-foreground mt-1">
              Enhance your mentorship skills
            </p>
          </div>
          <Badge className="bg-purple-100 text-purple-700 w-fit">
            <Award className="w-3 h-3 mr-1" />
            1 Certificate Earned
          </Badge>
        </div>

        {/* Progress Overview */}
        <Card className="shadow-soft bg-gradient-to-r from-purple-500 to-indigo-600 text-white">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                  <BookOpen className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Training Progress</h3>
                  <p className="text-white/80">1 of 5 modules completed</p>
                </div>
              </div>
              <div className="w-full md:w-64">
                <div className="flex justify-between mb-2 text-sm">
                  <span>Overall Progress</span>
                  <span>33%</span>
                </div>
                <Progress value={33} className="h-3 bg-white/20" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((module) => (
            <Card key={module.id} className="shadow-soft">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    module.status === "completed" ? "bg-green-100 text-green-600" :
                    module.status === "in-progress" ? "bg-purple-100 text-purple-600" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    {module.status === "completed" ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <Video className="w-6 h-6" />
                    )}
                  </div>
                  <Badge variant={
                    module.status === "completed" ? "default" :
                    module.status === "in-progress" ? "secondary" : "outline"
                  }>
                    {module.status === "completed" && "Completed"}
                    {module.status === "in-progress" && "In Progress"}
                    {module.status === "not-started" && "Not Started"}
                  </Badge>
                </div>

                <h3 className="font-bold text-lg mb-2">{module.title}</h3>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    {module.lessons} lessons
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {module.duration}
                  </span>
                </div>

                {module.status !== "not-started" && (
                  <div className="mb-4">
                    <div className="flex justify-between mb-1 text-sm">
                      <span>Progress</span>
                      <span>{module.progress}%</span>
                    </div>
                    <Progress value={module.progress} className="h-2" />
                  </div>
                )}

                <Button 
                  variant={module.status === "completed" ? "outline" : "accent"} 
                  className="w-full"
                >
                  {module.status === "completed" && "Review Module"}
                  {module.status === "in-progress" && (
                    <>
                      Continue Learning
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                  {module.status === "not-started" && (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Start Module
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TrainingPage;

