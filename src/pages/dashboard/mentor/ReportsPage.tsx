import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  Plus,
  CheckCircle2,
  Clock,
  Eye,
  Download,
  Calendar,
} from "lucide-react";

const reports = [
  { id: 1, startup: "TechFlow Solutions", period: "November 2024", status: "approved", submittedDate: "Dec 1, 2024" },
  { id: 2, startup: "GreenGrow Agri", period: "November 2024", status: "submitted", submittedDate: "Dec 2, 2024" },
  { id: 3, startup: "EduLearn Platform", period: "November 2024", status: "approved", submittedDate: "Nov 30, 2024" },
  { id: 4, startup: "HealthCare Plus", period: "November 2024", status: "draft", submittedDate: null },
  { id: 5, startup: "TechFlow Solutions", period: "October 2024", status: "approved", submittedDate: "Nov 1, 2024" },
];

const statusConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  approved: { color: "bg-green-100 text-green-700", icon: <CheckCircle2 className="w-3 h-3" /> },
  submitted: { color: "bg-blue-100 text-blue-700", icon: <Clock className="w-3 h-3" /> },
  draft: { color: "bg-gray-100 text-gray-700", icon: <FileText className="w-3 h-3" /> },
};

const ReportsPage = () => {
  return (
    <DashboardLayout role="mentor">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Mentorship Reports</h1>
            <p className="text-muted-foreground mt-1">
              Submit and track your progress reports
            </p>
          </div>
          <Button variant="accent">
            <Plus className="w-4 h-4 mr-2" />
            New Report
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">24</p>
                  <p className="text-xs text-muted-foreground">Approved</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">2</p>
                  <p className="text-xs text-muted-foreground">Pending Review</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">1</p>
                  <p className="text-xs text-muted-foreground">Drafts</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reports List */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>All Reports</CardTitle>
            <CardDescription>Your submitted mentorship reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reports.map((report) => {
                const status = statusConfig[report.status];
                return (
                  <div key={report.id} className="flex items-center justify-between p-4 rounded-lg border border-border">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <FileText className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <h4 className="font-medium">{report.startup}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          <span>{report.period}</span>
                          {report.submittedDate && (
                            <>
                              <span>•</span>
                              <span>Submitted: {report.submittedDate}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={status.color} variant="secondary">
                        {status.icon}
                        <span className="ml-1 capitalize">{report.status}</span>
                      </Badge>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon">
                          <Eye className="w-4 h-4" />
                        </Button>
                        {report.status === "approved" && (
                          <Button variant="ghost" size="icon">
                            <Download className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ReportsPage;

