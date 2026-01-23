export enum DateFilterType {
  TODAY = "today",
  YESTERDAY = "yesterday",
  THIS_WEEK = "this_week",
  LAST_WEEK = "last_week",
  LAST_7_DAYS = "last_7_days",
  THIS_MONTH = "this_month",
  LAST_MONTH = "last_month",
  THIS_LUNAR_MONTH = "this_lunar_month",
  LAST_LUNAR_MONTH = "last_lunar_month",
  LAST_30_DAYS = "last_30_days",
  THIS_QUARTER = "this_quarter",
  LAST_QUARTER = "last_quarter",
  THIS_YEAR = "this_year",
  LAST_YEAR = "last_year",
  THIS_LUNAR_YEAR = "this_lunar_year",
  LAST_LUNAR_YEAR = "last_lunar_year",
  CUSTOM = "custom",
}

export interface DateRange {
  start_date: Date;
  end_date: Date;
}

export function getDateRange(type: DateFilterType): DateRange {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  switch (type) {
    case DateFilterType.TODAY:
      return {
        start_date: today,
        end_date: new Date(
          today.getTime() + 23 * 60 * 60 * 1000 + 59 * 60 * 1000 + 59 * 1000
        ),
      };

    case DateFilterType.YESTERDAY: {
      const start_date = new Date(today.getTime() - 24 * 60 * 60 * 1000);
      const end_date = new Date(
        start_date.getFullYear(),
        start_date.getMonth(),
        start_date.getDate(),
        23,
        59,
        59,
        999
      );

      return { start_date, end_date };
    }

    case DateFilterType.THIS_WEEK: {
      const first = today.getDate() - today.getDay();
      return {
        start_date: new Date(today.setDate(first)),
        end_date: new Date(today.setDate(first + 7)),
      };
    }

    case DateFilterType.LAST_WEEK: {
      const first = today.getDate() - today.getDay() - 7;
      return {
        start_date: new Date(today.setDate(first)),
        end_date: new Date(today.setDate(first + 7)),
      };
    }

    case DateFilterType.LAST_7_DAYS:
      return {
        start_date: new Date(today.getTime() - 6 * 24 * 60 * 60 * 1000), // 6 ngày trước
        end_date: new Date(
          today.getTime() + 23 * 60 * 60 * 1000 + 59 * 60 * 1000 + 59 * 1000
        ), // 23:59:59 của hôm nay
      };

    case DateFilterType.THIS_MONTH:
      return {
        start_date: new Date(now.getFullYear(), now.getMonth(), 1),
        end_date: new Date(now.getFullYear(), now.getMonth() + 1, 0),
      };

    case DateFilterType.LAST_MONTH:
      return {
        start_date: new Date(now.getFullYear(), now.getMonth() - 1, 1),
        end_date: new Date(now.getFullYear(), now.getMonth(), 0),
      };

    case DateFilterType.LAST_30_DAYS:
      return {
        start_date: new Date(today.getTime() - 29 * 24 * 60 * 60 * 1000), // 29 ngày trước (bao gồm hôm nay)
        end_date: new Date(
          today.getTime() + 23 * 60 * 60 * 1000 + 59 * 60 * 1000 + 59 * 1000
        ), // 23:59:59 của hôm nay
      };

    case DateFilterType.THIS_QUARTER: {
      const quarter = Math.floor(now.getMonth() / 3);
      return {
        start_date: new Date(now.getFullYear(), quarter * 3, 1),
        end_date: new Date(now.getFullYear(), (quarter + 1) * 3, 0),
      };
    }

    case DateFilterType.LAST_QUARTER: {
      const quarter = Math.floor(now.getMonth() / 3) - 1;
      return {
        start_date: new Date(now.getFullYear(), quarter * 3, 1),
        end_date: new Date(now.getFullYear(), (quarter + 1) * 3, 0),
      };
    }

    case DateFilterType.THIS_YEAR:
      return {
        start_date: new Date(now.getFullYear(), 0, 1),
        end_date: new Date(now.getFullYear(), 11, 31),
      };

    case DateFilterType.LAST_YEAR:
      return {
        start_date: new Date(now.getFullYear() - 1, 0, 1),
        end_date: new Date(now.getFullYear() - 1, 11, 31),
      };

    case DateFilterType.THIS_LUNAR_YEAR: {
      const now = new Date();
      const year = now.getFullYear();

      // Tết âm lịch thường rơi vào khoảng cuối tháng 1 đến giữa tháng 2
      return {
        start_date: new Date(year, 0, 25), // Khoảng 25/1
        end_date: new Date(year + 1, 0, 24, 23, 59, 59, 999), // Đến 24/1 năm sau
      };
    }

    case DateFilterType.LAST_LUNAR_YEAR: {
      const now = new Date();
      const year = now.getFullYear() - 1;

      return {
        start_date: new Date(year, 0, 25), // Khoảng 25/1 năm trước
        end_date: new Date(year + 1, 0, 24, 23, 59, 59, 999), // Đến 24/1 năm nay
      };
    }

    default:
      return {
        start_date: today,
        end_date: today,
      };
  }
}

export function getDateRangeToday(type: DateFilterType): DateRange {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  switch (type) {
    case DateFilterType.TODAY:
      return {
        start_date: today,
        end_date: new Date(
          today.getTime() + 23 * 60 * 60 * 1000 + 59 * 60 * 1000 + 59 * 1000
        ),
      };

    case DateFilterType.YESTERDAY: {
      const start_date = new Date(today.getTime() - 24 * 60 * 60 * 1000);
      const end_date = new Date(
        start_date.getFullYear(),
        start_date.getMonth(),
        start_date.getDate(),
        23,
        59,
        59,
        999
      );

      return { start_date, end_date };
    }

    case DateFilterType.THIS_WEEK: {
      const first = today.getDate() - today.getDay();
      return {
        start_date: new Date(today.getFullYear(), today.getMonth(), first),
        end_date: new Date(today.getFullYear(), today.getMonth(), first + 6),
      };
    }

    case DateFilterType.LAST_WEEK: {
      const first = today.getDate() - today.getDay() - 7;
      return {
        start_date: new Date(today.getFullYear(), today.getMonth(), first),
        end_date: new Date(today.getFullYear(), today.getMonth(), first + 6),
      };
    }

    case DateFilterType.LAST_7_DAYS:
      return {
        start_date: new Date(today.getTime() - 6 * 24 * 60 * 60 * 1000), // 6 ngày trước
        end_date: new Date(
          today.getTime() + 23 * 60 * 60 * 1000 + 59 * 60 * 1000 + 59 * 1000
        ), // 23:59:59 của hôm nay
      };

    case DateFilterType.THIS_MONTH:
      return {
        start_date: new Date(now.getFullYear(), now.getMonth(), 1),
        end_date: new Date(now.getFullYear(), now.getMonth() + 1, 0),
      };

    case DateFilterType.LAST_MONTH:
      return {
        start_date: new Date(now.getFullYear(), now.getMonth() - 1, 1),
        end_date: new Date(now.getFullYear(), now.getMonth(), 0),
      };

    case DateFilterType.LAST_30_DAYS:
      return {
        start_date: new Date(today.getTime() - 29 * 24 * 60 * 60 * 1000), // 29 ngày trước (bao gồm hôm nay)
        end_date: new Date(
          today.getTime() + 23 * 60 * 60 * 1000 + 59 * 60 * 1000 + 59 * 1000
        ), // 23:59:59 của hôm nay
      };

    case DateFilterType.THIS_QUARTER: {
      const quarter = Math.floor(now.getMonth() / 3);
      return {
        start_date: new Date(now.getFullYear(), quarter * 3, 1),
        end_date: new Date(now.getFullYear(), (quarter + 1) * 3, 0),
      };
    }

    case DateFilterType.LAST_QUARTER: {
      let quarter = Math.floor(now.getMonth() / 3) - 1;
      let year = now.getFullYear();

      if (quarter < 0) {
        quarter = 3;
        year -= 1;
      }

      return {
        start_date: new Date(year, quarter * 3, 1),
        end_date: new Date(year, (quarter + 1) * 3, 0),
      };
    }

    case DateFilterType.THIS_YEAR:
      return {
        start_date: new Date(now.getFullYear(), 0, 1),
        end_date: new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999),
      };

    case DateFilterType.LAST_YEAR:
      return {
        start_date: new Date(now.getFullYear() - 1, 0, 1),
        end_date: new Date(now.getFullYear() - 1, 11, 31),
      };

    case DateFilterType.THIS_LUNAR_YEAR: {
      const now = new Date();
      const year = now.getFullYear();

      // Tết âm lịch thường rơi vào khoảng cuối tháng 1 đến giữa tháng 2
      return {
        start_date: new Date(year, 0, 25), // Khoảng 25/1
        end_date: new Date(year + 1, 0, 24, 23, 59, 59, 999), // Đến 24/1 năm sau
      };
    }

    case DateFilterType.LAST_LUNAR_YEAR: {
      const now = new Date();
      const year = now.getFullYear() - 1;

      return {
        start_date: new Date(year, 0, 25), // Khoảng 25/1 năm trước
        end_date: new Date(year + 1, 0, 24, 23, 59, 59, 999), // Đến 24/1 năm nay
      };
    }

    default:
      return {
        start_date: today,
        end_date: today,
      };
  }
}
