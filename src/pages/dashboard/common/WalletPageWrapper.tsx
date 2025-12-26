import DashboardLayout from "@/components/dashboard/DashboardLayout";
import WalletPage from "@/pages/dashboard/WalletPage";

interface WalletPageWrapperProps {
  role: "admin" | "portfolio-manager" | "mentor" | "startup" | "investor";
}

const WalletPageWrapper = ({ role }: WalletPageWrapperProps) => {
  return (
    <DashboardLayout role={role}>
      <WalletPage userRole={role} />
    </DashboardLayout>
  );
};

export default WalletPageWrapper;

