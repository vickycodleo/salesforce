import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";

export default function Dashboard() {
  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <StatCard title="Total Leads" value="1,245" />
        <StatCard title="Active Deals" value="320" />
        <StatCard title="Closed Deals" value="89" />
        <StatCard title="Revenue" value="$125,000" />
      </div>

      <RevenueChart />
    </Layout>
  );
}