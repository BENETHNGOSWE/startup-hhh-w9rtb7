import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Building2,
  Plus,
  Phone,
  Mail,
  Globe,
  ExternalLink,
} from "lucide-react";

const partners = [
  { id: 1, name: "CRDB Bank", type: "Bank", status: "active", contact: "John Mwakipesile", email: "partners@crdb.co.tz", avatar: "CB" },
  { id: 2, name: "NMB Bank", type: "Bank", status: "active", contact: "Sarah Kimario", email: "partners@nmb.co.tz", avatar: "NM" },
  { id: 3, name: "Vodacom M-Pesa", type: "Mobile Money", status: "active", contact: "Michael Njau", email: "business@vodacom.co.tz", avatar: "VM" },
  { id: 4, name: "Tigo Pesa", type: "Mobile Money", status: "pending", contact: "Grace Makundi", email: "partners@tigo.co.tz", avatar: "TP" },
  { id: 5, name: "Equity Bank", type: "Bank", status: "active", contact: "David Mushi", email: "sme@equitybank.co.tz", avatar: "EB" },
];

const FinancialPartnersPage = () => {
  return (
    <DashboardLayout role="portfolio-manager">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Financial Partners</h1>
            <p className="text-muted-foreground mt-1">Manage relationships with financial institutions</p>
          </div>
          <Button variant="accent">
            <Plus className="w-4 h-4 mr-2" />
            Add Partner
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-xs text-muted-foreground">Total Partners</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">6</p>
                  <p className="text-xs text-muted-foreground">Active</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">2</p>
                  <p className="text-xs text-muted-foreground">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {partners.map((partner) => (
            <Card key={partner.id} className="shadow-soft">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-14 w-14">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white text-lg">
                        {partner.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-bold text-lg">{partner.name}</h3>
                      <Badge variant="secondary">{partner.type}</Badge>
                    </div>
                  </div>
                  <Badge variant={partner.status === "active" ? "default" : "secondary"}>
                    {partner.status}
                  </Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-muted-foreground">Contact: {partner.contact}</p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    {partner.email}
                  </p>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Mail className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FinancialPartnersPage;

