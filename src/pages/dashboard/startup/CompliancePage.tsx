import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  FileText,
  Upload,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
  Eye,
  Trash2,
  Shield,
} from "lucide-react";

const documents = [
  { id: 1, name: "Business Registration Certificate", status: "verified", uploadDate: "Nov 15, 2024", file: "business_reg.pdf" },
  { id: 2, name: "Tax Compliance Certificate", status: "verified", uploadDate: "Nov 20, 2024", file: "tax_cert.pdf" },
  { id: 3, name: "Bank Account Statement", status: "pending", uploadDate: "Dec 1, 2024", file: "bank_statement.pdf" },
  { id: 4, name: "Company Bylaws", status: "required", uploadDate: null, file: null },
  { id: 5, name: "Directors' Resolution", status: "required", uploadDate: null, file: null },
  { id: 6, name: "Proof of Address", status: "verified", uploadDate: "Nov 18, 2024", file: "address_proof.pdf" },
];

const statusConfig: Record<string, { color: string; icon: React.ReactNode; label: string }> = {
  verified: { color: "bg-green-100 text-green-700", icon: <CheckCircle2 className="w-4 h-4" />, label: "Verified" },
  pending: { color: "bg-amber-100 text-amber-700", icon: <Clock className="w-4 h-4" />, label: "Under Review" },
  required: { color: "bg-red-100 text-red-700", icon: <AlertCircle className="w-4 h-4" />, label: "Required" },
};

const CompliancePage = () => {
  const completedDocs = documents.filter(d => d.status === "verified").length;
  const totalDocs = documents.length;
  const progress = (completedDocs / totalDocs) * 100;

  return (
    <DashboardLayout role="startup">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Compliance Documents</h1>
            <p className="text-muted-foreground mt-1">
              Upload and manage your verification documents
            </p>
          </div>
        </div>

        {/* Progress Card */}
        <Card className="shadow-soft bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Shield className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Compliance Progress</h3>
                  <p className="text-white/80">
                    {completedDocs} of {totalDocs} documents verified
                  </p>
                </div>
              </div>
              <div className="w-full md:w-64">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">{progress.toFixed(0)}% Complete</span>
                </div>
                <Progress value={progress} className="h-3 bg-white/20" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Info Banner */}
        <Card className="shadow-soft border-blue-200 bg-blue-50 dark:bg-blue-900/20">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="font-medium text-blue-900 dark:text-blue-100">
                  Complete all compliance documents to unlock features
                </p>
                <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                  Full compliance is required to launch crowdfunding campaigns and access premium features.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {documents.map((doc) => {
            const status = statusConfig[doc.status];
            return (
              <Card key={doc.id} className="shadow-soft">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        doc.status === "verified" ? "bg-green-100 text-green-600" :
                        doc.status === "pending" ? "bg-amber-100 text-amber-600" :
                        "bg-red-100 text-red-600"
                      }`}>
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-medium">{doc.name}</h4>
                        {doc.uploadDate ? (
                          <p className="text-sm text-muted-foreground">
                            Uploaded: {doc.uploadDate}
                          </p>
                        ) : (
                          <p className="text-sm text-red-600">Not uploaded</p>
                        )}
                      </div>
                    </div>
                    <Badge className={status.color} variant="secondary">
                      {status.icon}
                      <span className="ml-1">{status.label}</span>
                    </Badge>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    {doc.status === "required" ? (
                      <Button variant="accent" className="flex-1">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Document
                      </Button>
                    ) : (
                      <>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                        {doc.status !== "verified" && (
                          <Button variant="ghost" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Requirements Info */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Document Requirements</CardTitle>
            <CardDescription>Guidelines for document submission</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium">Accepted Formats</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    PDF documents (recommended)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    Images: JPG, PNG (max 5MB)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    Scanned documents must be legible
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-medium">Review Timeline</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-500" />
                    Standard review: 2-3 business days
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-500" />
                    Premium members: 24 hours
                  </li>
                  <li className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500" />
                    Incomplete documents will be rejected
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default CompliancePage;

