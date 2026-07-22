import DashboardLayout from "../../components/layout/DashboardLayout";
import StatCard from "../../components/dashboard/StatCard";

import {
  CalendarCheck,
  Car,
  Wallet,
  Users,
} from "lucide-react";

export default function OwnerDashboard() {
  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="mt-2 text-slate-600">
          Here's an overview of your bookings.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Bookings"
          value="124"
          icon={CalendarCheck}
        />

        <StatCard
          title="Active Trips"
          value="8"
          icon={Car}
          color="text-green-600"
        />

        <StatCard
          title="Total Spent"
          value="₹42,500"
          icon={Wallet}
          color="text-purple-600"
        />

        <StatCard
          title="Drivers"
          value="18"
          icon={Users}
          color="text-orange-600"
        />
      </div>
    </DashboardLayout>
  );
}