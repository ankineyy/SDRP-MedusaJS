import React from "react";
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Text } from "@medusajs/ui";

// Sample data - replace with your actual data
const data = [
  { name: "Jan", revenue: 4000, orders: 2400 },
  { name: "Feb", revenue: 3000, orders: 1398 },
  { name: "Mar", revenue: 2000, orders: 9800 },
  { name: "Apr", revenue: 2780, orders: 3908 },
  { name: "May", revenue: 1890, orders: 4800 },
  { name: "Jun", revenue: 2390, orders: 3800 },
  { name: "Jul", revenue: 3490, orders: 4300 },
];

interface BarChartProps {
  title?: string;
  description?: string;
  data?: Array<{ name: string; [key: string]: any }>;
}

const BarChart: React.FC<BarChartProps> = ({
  title = "Monthly Revenue & Orders",
  description = "Track your revenue and order trends over time",
  data: customData,
}) => {
  const chartData = customData || data;

  return (
    <div className="bg-ui-bg-base dark:bg-ui-bg-base-hover border border-ui-border-base rounded-lg p-6 hover:shadow-lg transition duration-300 ease-out">
      <div className="gap-y-2xsmall flex flex-col mb-4">
        <h2 className="inter-xlarge-semibold">{title}</h2>
        <Text className="inter-base-regular text-grey-50">{description}</Text>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <RechartsBarChart
          data={chartData}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="name"
            tick={{ fill: "#6B7280", fontSize: 12 }}
            axisLine={{ stroke: "#E5E7EB" }}
          />
          <YAxis
            tick={{ fill: "#6B7280", fontSize: 12 }}
            axisLine={{ stroke: "#E5E7EB" }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #E5E7EB",
              borderRadius: "8px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            }}
            cursor={{ fill: "rgba(31, 41, 55, 0.05)" }}
          />
          <Legend
            wrapperStyle={{ paddingTop: "20px" }}
            iconType="circle"
            formatter={(value) => (
              <span style={{ color: "#6B7280", fontSize: "14px" }}>
                {value.charAt(0).toUpperCase() + value.slice(1)}
              </span>
            )}
          />
          <Bar
            dataKey="revenue"
            fill="#1F2937"
            radius={[8, 8, 0, 0]}
            maxBarSize={60}
          />
          <Bar
            dataKey="orders"
            fill="#10B981"
            radius={[8, 8, 0, 0]}
            maxBarSize={60}
          />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChart;
