import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

// Dashboard Pages
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import StartupDashboard from "./pages/dashboard/StartupDashboard";
import MentorDashboard from "./pages/dashboard/MentorDashboard";
import PortfolioManagerDashboard from "./pages/dashboard/PortfolioManagerDashboard";
import InvestorDashboard from "./pages/dashboard/InvestorDashboard";

// Admin Sub-Pages
import AdminUsersPage from "./pages/dashboard/admin/UsersPage";
import AdminStartupsPage from "./pages/dashboard/admin/StartupsPage";
import AdminMentorsPage from "./pages/dashboard/admin/MentorsPage";
import AdminInvestorsPage from "./pages/dashboard/admin/InvestorsPage";
import AdminCampaignsPage from "./pages/dashboard/admin/CampaignsPage";
import AdminTransactionsPage from "./pages/dashboard/admin/TransactionsPage";
import AdminSubscriptionsPage from "./pages/dashboard/admin/SubscriptionsPage";
import AdminReportsPage from "./pages/dashboard/admin/ReportsPage";
import AdminSettingsPage from "./pages/dashboard/admin/SettingsPage";

// Startup Sub-Pages
import StartupProfilePage from "./pages/dashboard/startup/ProfilePage";
import StartupCompliancePage from "./pages/dashboard/startup/CompliancePage";
import StartupCampaignsPage from "./pages/dashboard/startup/CampaignsPage";
import StartupMentorshipPage from "./pages/dashboard/startup/MentorshipPage";
import StartupAnalyticsPage from "./pages/dashboard/startup/AnalyticsPage";

// Mentor Sub-Pages
import MentorMyStartupsPage from "./pages/dashboard/mentor/MyStartupsPage";
import MentorSessionsPage from "./pages/dashboard/mentor/SessionsPage";
import MentorTrainingPage from "./pages/dashboard/mentor/TrainingPage";
import MentorEarningsPage from "./pages/dashboard/mentor/EarningsPage";
import MentorReportsPage from "./pages/dashboard/mentor/ReportsPage";

// Portfolio Manager Sub-Pages
import PMStartupsPage from "./pages/dashboard/portfolio-manager/StartupsPage";
import PMComplianceReviewPage from "./pages/dashboard/portfolio-manager/ComplianceReviewPage";
import PMMentorAssignmentsPage from "./pages/dashboard/portfolio-manager/MentorAssignmentsPage";
import PMCampaignApprovalsPage from "./pages/dashboard/portfolio-manager/CampaignApprovalsPage";
import PMFinancialPartnersPage from "./pages/dashboard/portfolio-manager/FinancialPartnersPage";

// Investor Sub-Pages
import InvestorDealsPage from "./pages/dashboard/investor/DealsPage";
import InvestorPortfolioPage from "./pages/dashboard/investor/PortfolioPage";
import InvestorDocumentsPage from "./pages/dashboard/investor/DocumentsPage";

// Common Pages
import SettingsPage from "./pages/dashboard/common/SettingsPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Admin Dashboard Routes */}
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/dashboard/admin/users" element={<AdminUsersPage />} />
          <Route path="/dashboard/admin/startups" element={<AdminStartupsPage />} />
          <Route path="/dashboard/admin/mentors" element={<AdminMentorsPage />} />
          <Route path="/dashboard/admin/investors" element={<AdminInvestorsPage />} />
          <Route path="/dashboard/admin/campaigns" element={<AdminCampaignsPage />} />
          <Route path="/dashboard/admin/transactions" element={<AdminTransactionsPage />} />
          <Route path="/dashboard/admin/subscriptions" element={<AdminSubscriptionsPage />} />
          <Route path="/dashboard/admin/reports" element={<AdminReportsPage />} />
          <Route path="/dashboard/admin/settings" element={<AdminSettingsPage />} />
          
          {/* Startup Dashboard Routes */}
          <Route path="/dashboard/startup" element={<StartupDashboard />} />
          <Route path="/dashboard/startup/profile" element={<StartupProfilePage />} />
          <Route path="/dashboard/startup/compliance" element={<StartupCompliancePage />} />
          <Route path="/dashboard/startup/campaigns" element={<StartupCampaignsPage />} />
          <Route path="/dashboard/startup/mentorship" element={<StartupMentorshipPage />} />
          <Route path="/dashboard/startup/analytics" element={<StartupAnalyticsPage />} />
          <Route path="/dashboard/startup/settings" element={<SettingsPage role="startup" />} />
          
          {/* Mentor Dashboard Routes */}
          <Route path="/dashboard/mentor" element={<MentorDashboard />} />
          <Route path="/dashboard/mentor/startups" element={<MentorMyStartupsPage />} />
          <Route path="/dashboard/mentor/sessions" element={<MentorSessionsPage />} />
          <Route path="/dashboard/mentor/training" element={<MentorTrainingPage />} />
          <Route path="/dashboard/mentor/earnings" element={<MentorEarningsPage />} />
          <Route path="/dashboard/mentor/reports" element={<MentorReportsPage />} />
          <Route path="/dashboard/mentor/settings" element={<SettingsPage role="mentor" />} />
          
          {/* Portfolio Manager Dashboard Routes */}
          <Route path="/dashboard/portfolio-manager" element={<PortfolioManagerDashboard />} />
          <Route path="/dashboard/portfolio-manager/startups" element={<PMStartupsPage />} />
          <Route path="/dashboard/portfolio-manager/compliance" element={<PMComplianceReviewPage />} />
          <Route path="/dashboard/portfolio-manager/mentors" element={<PMMentorAssignmentsPage />} />
          <Route path="/dashboard/portfolio-manager/campaigns" element={<PMCampaignApprovalsPage />} />
          <Route path="/dashboard/portfolio-manager/partners" element={<PMFinancialPartnersPage />} />
          <Route path="/dashboard/portfolio-manager/settings" element={<SettingsPage role="portfolio-manager" />} />
          
          {/* Investor Dashboard Routes */}
          <Route path="/dashboard/investor" element={<InvestorDashboard />} />
          <Route path="/dashboard/investor/deals" element={<InvestorDealsPage />} />
          <Route path="/dashboard/investor/portfolio" element={<InvestorPortfolioPage />} />
          <Route path="/dashboard/investor/documents" element={<InvestorDocumentsPage />} />
          <Route path="/dashboard/investor/settings" element={<SettingsPage role="investor" />} />
          
          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
