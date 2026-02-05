import React from "react";
import BarChart from "./BarChart";
import PieChart from "./PieChart";
import LineChart from "./LineChart";
import TopCards from "./TopCards";

/**
 * Demo page showing how to use all chart components
 * You can integrate these into your main dashboard page
 */
const ChartDemo = () => {
  // Custom data examples
  const customBarData = [
    { name: "Mon", revenue: 5200, orders: 3100 },
    { name: "Tue", revenue: 4800, orders: 2900 },
    { name: "Wed", revenue: 6100, orders: 3500 },
    { name: "Thu", revenue: 5500, orders: 3200 },
    { name: "Fri", revenue: 7200, orders: 4100 },
    { name: "Sat", revenue: 8900, orders: 5200 },
    { name: "Sun", revenue: 6700, orders: 3800 },
  ];

  const customPieData = [
    { name: "Direct Sales", value: 12500 },
    { name: "Online Store", value: 8900 },
    { name: "Marketplace", value: 6700 },
    { name: "Wholesale", value: 4200 },
  ];

  const customLineData = [
    { name: "Jan", sales: 12000, visitors: 8400, conversions: 3200 },
    { name: "Feb", sales: 15000, visitors: 10200, conversions: 4100 },
    { name: "Mar", sales: 18000, visitors: 12800, conversions: 5200 },
    { name: "Apr", sales: 16500, visitors: 11500, conversions: 4800 },
    { name: "May", sales: 21000, visitors: 15200, conversions: 6100 },
    { name: "Jun", sales: 24000, visitors: 17800, conversions: 7200 },
  ];

  return (
    <div className="gap-y-large flex flex-col p-6 bg-gray-50 min-h-screen">
      {/* Top Cards Section */}
      <TopCards />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Default Data */}
        <BarChart />

        {/* Pie Chart - Custom Data */}
        <PieChart
          title="Revenue by Channel"
          description="Breakdown of revenue sources across different sales channels"
          data={customPieData}
        />

        {/* Line Chart - Full Width */}
        <div className="lg:col-span-2">
          <LineChart
            title="6-Month Performance Overview"
            description="Comprehensive view of sales, visitors, and conversion trends"
            data={customLineData}
          />
        </div>

        {/* Bar Chart - Custom Data */}
        <div className="lg:col-span-2">
          <BarChart
            title="Weekly Performance"
            description="Daily revenue and order statistics for the current week"
            data={customBarData}
          />
        </div>
      </div>
    </div>
  );
};

export default ChartDemo;
