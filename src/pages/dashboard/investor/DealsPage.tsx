import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Target,
  Search,
  Filter,
  Star,
  Clock,
  DollarSign,
  BookmarkPlus,
  ArrowUpRight,
} from "lucide-react";

const deals = [
  { id: 1, name: "LogiTrack", industry: "Logistics", target: 120000, raised: 85000, rating: 4.8, daysLeft: 12, avatar: "LT", featured: true },
  { id: 2, name: "PaymentPro", industry: "FinTech", target: 200000, raised: 150000, rating: 4.9, daysLeft: 8, avatar: "PP", featured: true },
  { id: 3, name: "FarmConnect", industry: "AgriTech", target: 80000, raised: 45000, rating: 4.5, daysLeft: 21, avatar: "FC", featured: false },
  { id: 4, name: "MediCare App", industry: "HealthTech", target: 150000, raised: 90000, rating: 4.7, daysLeft: 15, avatar: "MA", featured: false },
  { id: 5, name: "EduTech Pro", industry: "EdTech", target: 100000, raised: 72000, rating: 4.6, daysLeft: 18, avatar: "EP", featured: false },
  { id: 6, name: "CleanEnergy", industry: "CleanTech", target: 250000, raised: 180000, rating: 4.8, daysLeft: 5, avatar: "CE", featured: true },
];

const DealsPage = () => {
  return (
    <DashboardLayout role="investor">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Deal Pipeline</h1>
            <p className="text-muted-foreground mt-1">
              Discover high-potential investment opportunities
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search deals..." className="pl-9 w-64" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Featured Deals */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            Featured Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {deals.filter(d => d.featured).map((deal) => (
              <Card key={deal.id} className="shadow-soft border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <Avatar className="h-14 w-14">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback className="bg-gradient-to-br from-amber-500 to-orange-600 text-white text-lg">
                        {deal.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex items-center gap-1 text-amber-600">
                      <Star className="w-4 h-4 fill-amber-500" />
                      <span className="font-medium">{deal.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-lg">{deal.name}</h3>
                  <p className="text-muted-foreground">{deal.industry}</p>
                  
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>${deal.raised.toLocaleString()} raised</span>
                      <span className="text-muted-foreground">{Math.round((deal.raised / deal.target) * 100)}%</span>
                    </div>
                    <Progress value={(deal.raised / deal.target) * 100} className="h-2" />
                    <p className="text-sm text-muted-foreground">Target: ${deal.target.toLocaleString()}</p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {deal.daysLeft} days left
                    </span>
                    <Button variant="accent" size="sm">
                      Invest Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Deals */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>All Opportunities</CardTitle>
            <CardDescription>Browse all available investment opportunities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {deals.map((deal) => (
                <div key={deal.id} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
                        {deal.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{deal.name}</h4>
                        {deal.featured && (
                          <Badge className="bg-amber-100 text-amber-700 text-xs">Featured</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{deal.industry}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <p className="font-medium">${deal.raised.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">of ${deal.target.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                      <span>{deal.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{deal.daysLeft}d left</span>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon">
                        <BookmarkPlus className="w-4 h-4" />
                      </Button>
                      <Button variant="accent" size="sm">
                        View Deal
                        <ArrowUpRight className="w-4 h-4 ml-1" />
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

export default DealsPage;

