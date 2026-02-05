import { InlineTip } from "@medusajs/ui";
const TopCards = () => {
  return (
    <div className="gap-y-large flex flex-col">
      <div className=" 'p-4 gap-y-2xsmall flex flex-col"></div>
      <InlineTip label="Tip">Xem doanh thu và đơn hàng của bạn</InlineTip>
      <div className=" flex sm:flex-none gap-4 p-4">
        {/* Hàng hóa trong kho */}
        <div className="lg:col-span-2 col-span-1 bg-ui-bg-base dark:bg-ui-bg-base-hover flex justify-between w-full border border-ui-border-base p-4 rounded-lg cursor-pointer hover:shadow-lg transform hover:scale-[103%] transition duration-300 ease-out border-l-[4px] border-blue-500 dark:border-blue-400">
          <div className="flex flex-col w-full pb-4">
            <p className="text-2xl font-bold text-ui-fg-base">2,847</p>
            <p className="text-ui-fg-subtle">Hàng hóa trong kho</p>
            <p className="text-xs text-ui-fg-muted mt-1">
              342 sản phẩm sắp hết
            </p>
          </div>
          <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full h-fit">
            <svg
              className="w-6 h-6 text-blue-600 dark:text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
          </div>
        </div>

        {/* Số Vendor */}
        <div className="lg:col-span-2 col-span-1 bg-ui-bg-base dark:bg-ui-bg-base-hover flex justify-between w-full border border-ui-border-base p-4 rounded-lg cursor-pointer hover:shadow-lg transform hover:scale-[103%] transition duration-300 ease-out border-l-[4px] border-green-500 dark:border-green-400">
          <div className="flex flex-col w-full pb-4">
            <p className="text-2xl font-bold text-ui-fg-base">127</p>
            <p className="text-ui-fg-subtle">Nhà cung cấp</p>
            <p className="text-xs text-ui-fg-muted mt-1">
              89 hoạt động tháng này
            </p>
          </div>
          <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-full h-fit">
            <svg
              className="w-6 h-6 text-green-600 dark:text-green-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
          </div>
        </div>

        {/* Khách hàng */}
        <div className="bg-ui-bg-base dark:bg-ui-bg-base-hover flex justify-between w-full border border-ui-border-base p-4 rounded-lg cursor-pointer hover:shadow-lg transform hover:scale-[103%] transition duration-300 ease-out border-l-[4px] border-orange-500 dark:border-orange-400">
          <div className="flex flex-col w-full pb-4">
            <p className="text-2xl font-bold text-ui-fg-base">10,845</p>
            <p className="text-ui-fg-subtle">Khách hàng</p>
            <p className="text-xs text-ui-fg-muted mt-1">+234 tháng này</p>
          </div>
          <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded-full h-fit">
            <svg
              className="w-6 h-6 text-orange-600 dark:text-orange-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
        </div>
      </div>
      {/* Additional Insights Section - Optional */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-ui-bg-base dark:bg-ui-bg-base-hover border border-ui-border-base rounded-lg p-6 hover:shadow-lg transition duration-300 border-l-4 border-blue-500 dark:border-blue-400">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-ui-fg-subtle mb-1">Avg. Order Value</p>
              <p className="text-2xl font-bold text-ui-fg-base">$127.50</p>
            </div>
            <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full">
              <svg
                className="w-6 h-6 text-blue-600 dark:text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
          <p className="text-sm text-green-600 dark:text-green-400 mt-2">
            ↑ 12% so với tuần trước
          </p>
        </div>

        <div className="bg-ui-bg-base dark:bg-ui-bg-base-hover border border-ui-border-base rounded-lg p-6 hover:shadow-lg transition duration-300 border-l-4 border-green-500 dark:border-green-400">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-ui-fg-subtle mb-1">Tỷ lệ chuyển đổi</p>
              <p className="text-2xl font-bold text-ui-fg-base">3.24%</p>
            </div>
            <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-full">
              <svg
                className="w-6 h-6 text-green-600 dark:text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
          </div>
          <p className="text-sm text-green-600 dark:text-green-400 mt-2">
            ↑ 8% so với tuần trước
          </p>
        </div>

        <div className="bg-ui-bg-base dark:bg-ui-bg-base-hover border border-ui-border-base rounded-lg p-6 hover:shadow-lg transition duration-300 border-l-4 border-purple-500 dark:border-purple-400">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-ui-fg-subtle mb-1">
                Sản phẩm hoạt động
              </p>
              <p className="text-2xl font-bold text-ui-fg-base">1,247</p>
            </div>
            <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-full">
              <svg
                className="w-6 h-6 text-purple-600 dark:text-purple-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
            </div>
          </div>
          <p className="text-sm text-green-600 dark:text-green-400 mt-2">
            ↑ 23 tăng trưởng
          </p>
        </div>
      </div>
    </div>
  );
};

export default TopCards;
