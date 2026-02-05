import React from "react";
import {
  LineChart as RechartsLineChart,
  Line,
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
  { name: "Week 1", sales: 4000, visitors: 2400, conversions: 2400 },
  { name: "Week 2", sales: 3000, visitors: 1398, conversions: 2210 },
  { name: "Week 3", sales: 2000, visitors: 9800, conversions: 2290 },
  { name: "Week 4", sales: 2780, visitors: 3908, conversions: 2000 },
  { name: "Week 5", sales: 1890, visitors: 4800, conversions: 2181 },
  { name: "Week 6", sales: 2390, visitors: 3800, conversions: 2500 },
  { name: "Week 7", sales: 3490, visitors: 4300, conversions: 2100 },
];

interface LineChartProps {
  title?: string;
  description?: string;
  data?: Array<{ name: string; [key: string]: any }>;
}

const LineChart: React.FC<LineChartProps> = ({
  title = "Performance Trends",
  description = "Monitor your key metrics and performance indicators over time",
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
        <RechartsLineChart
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
            cursor={{ stroke: "#E5E7EB", strokeWidth: 1 }}
          />
          <Legend
            wrapperStyle={{ paddingTop: "20px" }}
            iconType="line"
            formatter={(value) => (
              <span style={{ color: "#6B7280", fontSize: "14px" }}>
                {value.charAt(0).toUpperCase() + value.slice(1)}
              </span>
            )}
          />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#1F2937"
            strokeWidth={3}
            dot={{ fill: "#1F2937", r: 5 }}
            activeDot={{ r: 7, fill: "#1F2937" }}
            animationDuration={1000}
          />
          <Line
            type="monotone"
            dataKey="visitors"
            stroke="#10B981"
            strokeWidth={3}
            dot={{ fill: "#10B981", r: 5 }}
            activeDot={{ r: 7, fill: "#10B981" }}
            animationDuration={1000}
          />
          <Line
            type="monotone"
            dataKey="conversions"
            stroke="#3B82F6"
            strokeWidth={3}
            dot={{ fill: "#3B82F6", r: 5 }}
            activeDot={{ r: 7, fill: "#3B82F6" }}
            animationDuration={1000}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChart;
