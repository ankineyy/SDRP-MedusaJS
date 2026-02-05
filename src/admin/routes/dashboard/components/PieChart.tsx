import React from "react";
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Text } from "@medusajs/ui";

// Sample data - replace with your actual data
const data = [
  { name: "Electronics", value: 4500 },
  { name: "Clothing", value: 3200 },
  { name: "Food & Beverage", value: 2800 },
  { name: "Home & Garden", value: 2100 },
  { name: "Sports", value: 1800 },
];

const COLORS = ["#1F2937", "#10B981", "#3B82F6", "#F59E0B", "#EF4444"];

interface PieChartProps {
  title?: string;
  description?: string;
  data?: Array<{ name: string; value: number }>;
  colors?: string[];
}

const PieChart: React.FC<PieChartProps> = ({
  title = "Sales by Category",
  description = "Distribution of sales across different product categories",
  data: customData,
  colors = COLORS,
}) => {
  const chartData = customData || data;

  // Custom label renderer for better readability
  const renderCustomLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        fontSize={14}
        fontWeight="600"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="bg-ui-bg-base dark:bg-ui-bg-base-hover border border-ui-border-base rounded-lg p-6 hover:shadow-lg transition duration-300 ease-out">
      <div className="gap-y-2xsmall flex flex-col mb-4">
        <h2 className="inter-xlarge-semibold">{title}</h2>
        <Text className="inter-base-regular text-grey-50">{description}</Text>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <RechartsPieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomLabel}
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
            animationBegin={0}
            animationDuration={800}
          >
            {chartData.map((_entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
                style={{ outline: "none" }}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #E5E7EB",
              borderRadius: "8px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            }}
            formatter={(value: number) => `$${value.toLocaleString()}`}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            formatter={(value) => (
              <span style={{ color: "#6B7280", fontSize: "14px" }}>
                {value}
              </span>
            )}
          />
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PieChart;
