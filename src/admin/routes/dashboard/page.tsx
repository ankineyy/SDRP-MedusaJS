import { defineRouteConfig } from "@medusajs/admin-sdk";
import { ChartPie } from "@medusajs/icons";
import TopCards from "./components/TopCards";
import BarChart from "./components/BarChart";
import PieChart from "./components/PieChart";
import LineChart from "./components/LineChart";
import VendorLeaderboard from "./components/VendorLeaderboard";

const Dashboard = () => {
  // Sample data for demonstration - replace with your actual API data
  const weeklyData = [
    { name: "Mon", revenue: 5200, orders: 3100 },
    { name: "Tue", revenue: 4800, orders: 2900 },
    { name: "Wed", revenue: 6100, orders: 3500 },
    { name: "Thu", revenue: 5500, orders: 3200 },
    { name: "Fri", revenue: 7200, orders: 4100 },
    { name: "Sat", revenue: 8900, orders: 5200 },
    { name: "Sun", revenue: 6700, orders: 3800 },
  ];

  const categoryData = [
    { name: "Electronics", value: 12500 },
    { name: "Clothing", value: 8900 },
    { name: "Food & Beverage", value: 6700 },
    { name: "Home & Garden", value: 4200 },
    { name: "Sports", value: 3800 },
  ];

  const performanceData = [
    { name: "Jan", sales: 12000, visitors: 8400, conversions: 3200 },
    { name: "Feb", sales: 15000, visitors: 10200, conversions: 4100 },
    { name: "Mar", sales: 18000, visitors: 12800, conversions: 5200 },
    { name: "Apr", sales: 16500, visitors: 11500, conversions: 4800 },
    { name: "May", sales: 21000, visitors: 15200, conversions: 6100 },
    { name: "Jun", sales: 24000, visitors: 17800, conversions: 7200 },
  ];

  return (
    <div className="flex flex-col gap-6 p-6 bg-ui-bg-subtle dark:bg-ui-bg-base min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-ui-fg-base">
          Báo cáo tổng quan
        </h1>
      </div>

      {/* Top Cards - Key Metrics */}
      <TopCards />

      {/* Charts Grid - 2 Column Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Weekly Revenue & Orders */}
        <BarChart
          title="Doanh thu và đơn hàng trong tuần"
          description="Thống kê doanh thu và đơn hàng hàng ngày trong tuần"
          data={weeklyData}
        />

        {/* Sales by Category */}
        <PieChart
          title="Doanh thu theo danh mục"
          description="Phân bổ doanh thu theo danh mục sản phẩm"
          data={categoryData}
        />
      </div>

      {/* Vendor Leaderboard & Line Chart - 2 Column Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Vendor Leaderboard */}
        <VendorLeaderboard />

        {/* Line Chart */}
        <LineChart
          title="Xu hướng hiệu suất 6 tháng"
          description="Tổng quan về doanh thu, lượt truy cập và tỷ lệ chuyển đổi theo thời gian"
          data={performanceData}
        />
      </div>
    </div>
  );
};

export const config = defineRouteConfig({
  label: "Tổng quan",
  icon: ChartPie,
  rank: 1,
});

export default Dashboard;
