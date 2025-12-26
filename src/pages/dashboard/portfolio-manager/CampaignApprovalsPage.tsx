import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Megaphone,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  DollarSign,
  Calendar,
} from "lucide-react";

const pendingCampaigns = [
  { id: 1, startup: "LogiTrack", name: "Pre-seed Round", target: 100000, duration: 30, avatar: "LT", submitted: "Dec 3, 2024" },
  { id: 2, startup: "CleanEnergy", name: "Seed Round", target: 250000, duration: 45, avatar: "CE", submitted: "Dec 2, 2024" },
  { id: 3, startup: "FarmConnect", name: "Bridge Round", target: 50000, duration: 20, avatar: "FC", submitted: "Dec 1, 2024" },
];

const recentDecisions = [
  { id: 1, startup: "PaymentPro", name: "Seed Extension", action: "approved", date: "Nov 30, 2024", target: 120000 },
  { id: 2, startup: "MediCare App", name: "Pre-seed Round", action: "approved", date: "Nov 28, 2024", target: 80000 },
  { id: 3, startup: "EduTech Pro", name: "Seed Round", action: "rejected", date: "Nov 25, 2024", target: 150000, reason: "Incomplete documentation" },
];

const CampaignApprovalsPage = () => {
  return (
    <DashboardLayout role="portfolio-manager">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Campaign Approvals</h1>
          <p className="text-muted-foreground mt-1">Review and approve crowdfunding campaigns</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">3</p>
                  <p className="text-xs text-muted-foreground">Pending</p>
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
                  <p className="text-2xl font-bold">42</p>
                  <p className="text-xs text-muted-foreground">Approved</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                  <XCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">5</p>
                  <p className="text-xs text-muted-foreground">Rejected</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-amber-500" />
              Pending Campaign Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingCampaigns.map((campaign) => (
                <div key={campaign.id} className="p-4 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
                          {campaign.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium">{campaign.startup}</h4>
                        <p className="text-sm text-muted-foreground">{campaign.name}</p>
                      </div>
                    </div>
                    <Badge variant="secondary">
                      <Clock className="w-3 h-3 mr-1" />
                      Pending Review
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center p-3 rounded-lg bg-muted/50">
                      <DollarSign className="w-4 h-4 mx-auto text-green-500 mb-1" />
                      <p className="font-bold">${campaign.target.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">Target</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-muted/50">
                      <Calendar className="w-4 h-4 mx-auto text-blue-500 mb-1" />
                      <p className="font-bold">{campaign.duration} days</p>
                      <p className="text-xs text-muted-foreground">Duration</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-muted/50">
                      <Clock className="w-4 h-4 mx-auto text-amber-500 mb-1" />
                      <p className="font-bold">{campaign.submitted}</p>
                      <p className="text-xs text-muted-foreground">Submitted</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      <Eye className="w-4 h-4 mr-2" />
                      Review Details
                    </Button>
                    <Button variant="outline" className="text-green-600 border-green-200 hover:bg-green-50">
                      <CheckCircle2 className="w-4 h-4 mr-1" />
                      Approve
                    </Button>
                    <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                      <XCircle className="w-4 h-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Recent Decisions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentDecisions.map((decision) => (
                <div key={decision.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div>
                    <h4 className="font-medium">{decision.startup} - {decision.name}</h4>
                    <p className="text-sm text-muted-foreground">Target: ${decision.target.toLocaleString()}</p>
                    {decision.reason && <p className="text-sm text-red-600">Reason: {decision.reason}</p>}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">{decision.date}</span>
                    <Badge variant={decision.action === "approved" ? "default" : "destructive"}>
                      {decision.action === "approved" ? <CheckCircle2 className="w-3 h-3 mr-1" /> : <XCircle className="w-3 h-3 mr-1" />}
                      {decision.action}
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

export default CampaignApprovalsPage;

