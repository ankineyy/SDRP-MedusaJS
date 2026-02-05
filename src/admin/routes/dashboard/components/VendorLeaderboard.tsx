import React, { useState } from "react";
import { Text } from "@medusajs/ui";

// Sample data - replace with your actual API data
const sampleData = {
  week: [
    { rank: 1, vendorName: "Tech Solutions Co.", orders: 145, growth: "+23%" },
    { rank: 2, vendorName: "Global Imports Ltd.", orders: 132, growth: "+18%" },
    { rank: 3, vendorName: "Premium Goods Inc.", orders: 118, growth: "+15%" },
    { rank: 4, vendorName: "Quality Suppliers", orders: 97, growth: "+12%" },
    { rank: 5, vendorName: "Fast Delivery Co.", orders: 89, growth: "+8%" },
    { rank: 6, vendorName: "Wholesale Partners", orders: 76, growth: "+5%" },
    { rank: 7, vendorName: "Direct Source Ltd.", orders: 68, growth: "+3%" },
    { rank: 8, vendorName: "Best Price Vendors", orders: 54, growth: "-2%" },
    { rank: 9, vendorName: "Quick Ship Inc.", orders: 47, growth: "-5%" },
    { rank: 10, vendorName: "Reliable Goods Co.", orders: 41, growth: "-8%" },
  ],
  month: [
    { rank: 1, vendorName: "Tech Solutions Co.", orders: 542, growth: "+28%" },
    { rank: 2, vendorName: "Global Imports Ltd.", orders: 498, growth: "+22%" },
    { rank: 3, vendorName: "Premium Goods Inc.", orders: 445, growth: "+19%" },
    { rank: 4, vendorName: "Quality Suppliers", orders: 387, growth: "+15%" },
    { rank: 5, vendorName: "Fast Delivery Co.", orders: 334, growth: "+11%" },
    { rank: 6, vendorName: "Wholesale Partners", orders: 289, growth: "+7%" },
    { rank: 7, vendorName: "Direct Source Ltd.", orders: 256, growth: "+4%" },
    { rank: 8, vendorName: "Best Price Vendors", orders: 213, growth: "+1%" },
    { rank: 9, vendorName: "Quick Ship Inc.", orders: 178, growth: "-3%" },
    { rank: 10, vendorName: "Reliable Goods Co.", orders: 145, growth: "-6%" },
  ],
  year: [
    { rank: 1, vendorName: "Tech Solutions Co.", orders: 6248, growth: "+32%" },
    {
      rank: 2,
      vendorName: "Global Imports Ltd.",
      orders: 5876,
      growth: "+27%",
    },
    { rank: 3, vendorName: "Premium Goods Inc.", orders: 5234, growth: "+24%" },
    { rank: 4, vendorName: "Quality Suppliers", orders: 4567, growth: "+19%" },
    { rank: 5, vendorName: "Fast Delivery Co.", orders: 3998, growth: "+15%" },
    { rank: 6, vendorName: "Wholesale Partners", orders: 3445, growth: "+11%" },
    { rank: 7, vendorName: "Direct Source Ltd.", orders: 2987, growth: "+8%" },
    { rank: 8, vendorName: "Best Price Vendors", orders: 2534, growth: "+5%" },
    { rank: 9, vendorName: "Quick Ship Inc.", orders: 2145, growth: "+2%" },
    { rank: 10, vendorName: "Reliable Goods Co.", orders: 1876, growth: "-1%" },
  ],
};

type TimePeriod = "week" | "month" | "year";

interface VendorLeaderboardProps {
  title?: string;
  description?: string;
  data?: typeof sampleData;
}

const VendorLeaderboard: React.FC<VendorLeaderboardProps> = ({
  title = "Bảng xếp hạng Vendor",
  description = "Top 10 nhà cung cấp có nhiều đơn hàng nhất",
  data = sampleData,
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>("week");

  const currentData = data[selectedPeriod];

  const getMedalEmoji = (rank: number) => {
    switch (rank) {
      case 1:
        return "🥇";
      case 2:
        return "🥈";
      case 3:
        return "🥉";
      default:
        return null;
    }
  };

  const getGrowthColor = (growth: string) => {
    if (growth.startsWith("+")) return "text-green-600 bg-green-50";
    if (growth.startsWith("-")) return "text-red-600 bg-red-50";
    return "text-gray-600 bg-gray-50";
  };

  return (
    <div className="bg-ui-bg-base dark:bg-ui-bg-base-hover border border-ui-border-base rounded-lg p-6 hover:shadow-lg transition duration-300 ease-out">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="gap-y-2xsmall flex flex-col">
          <h2 className="inter-xlarge-semibold">{title}</h2>
          <Text className="inter-base-regular text-grey-50">{description}</Text>
        </div>

        {/* Time Period Selector */}
        <div className="flex gap-2 bg-ui-bg-subtle dark:bg-ui-bg-base p-1 rounded-lg w-fit">
          <button
            onClick={() => setSelectedPeriod("week")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              selectedPeriod === "week"
                ? "bg-ui-bg-base dark:bg-ui-bg-base-hover text-ui-fg-base shadow-sm"
                : "text-ui-fg-subtle hover:text-ui-fg-base"
            }`}
          >
            Tuần
          </button>
          <button
            onClick={() => setSelectedPeriod("month")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              selectedPeriod === "month"
                ? "bg-ui-bg-base dark:bg-ui-bg-base-hover text-ui-fg-base shadow-sm"
                : "text-ui-fg-subtle hover:text-ui-fg-base"
            }`}
          >
            Tháng
          </button>
          <button
            onClick={() => setSelectedPeriod("year")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              selectedPeriod === "year"
                ? "bg-ui-bg-base dark:bg-ui-bg-base-hover text-ui-fg-base shadow-sm"
                : "text-ui-fg-subtle hover:text-ui-fg-base"
            }`}
          >
            Năm
          </button>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-ui-border-base">
              <th className="text-left py-3 px-4 text-sm font-semibold text-ui-fg-base">
                Hạng
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-ui-fg-base">
                Nhà cung cấp
              </th>
              <th className="text-right py-3 px-4 text-sm font-semibold text-ui-fg-base">
                Đơn hàng
              </th>
              <th className="text-right py-3 px-4 text-sm font-semibold text-ui-fg-base">
                Tăng trưởng
              </th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((vendor, index) => (
              <tr
                key={vendor.rank}
                className={`border-b border-ui-border-subtle hover:bg-ui-bg-subtle dark:hover:bg-ui-bg-base transition-colors ${
                  index < 3
                    ? "bg-gradient-to-r from-yellow-50/30 dark:from-yellow-900/10 to-transparent"
                    : ""
                }`}
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    {getMedalEmoji(vendor.rank) && (
                      <span className="text-2xl">
                        {getMedalEmoji(vendor.rank)}
                      </span>
                    )}
                    <span
                      className={`text-sm font-bold ${
                        vendor.rank <= 3
                          ? "text-ui-fg-base"
                          : "text-ui-fg-subtle"
                      }`}
                    >
                      #{vendor.rank}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span
                    className={`text-sm ${
                      vendor.rank <= 3
                        ? "font-semibold text-ui-fg-base"
                        : "text-ui-fg-subtle"
                    }`}
                  >
                    {vendor.vendorName}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <span className="text-sm font-semibold text-ui-fg-base">
                    {vendor.orders.toLocaleString()}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getGrowthColor(
                      vendor.growth,
                    )}`}
                  >
                    {vendor.growth}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Stats */}
      <div className="mt-6 pt-4 border-t border-ui-border-base flex flex-wrap gap-4 justify-between text-sm text-ui-fg-subtle">
        <div>
          <span className="font-medium">Tổng đơn hàng: </span>
          <span className="font-bold text-ui-fg-base">
            {currentData.reduce((sum, v) => sum + v.orders, 0).toLocaleString()}
          </span>
        </div>
        <div>
          <span className="font-medium">Trung bình: </span>
          <span className="font-bold text-ui-fg-base">
            {Math.round(
              currentData.reduce((sum, v) => sum + v.orders, 0) /
                currentData.length,
            ).toLocaleString()}
          </span>
          <span className="text-ui-fg-muted"> đơn/vendor</span>
        </div>
      </div>
    </div>
  );
};

export default VendorLeaderboard;
