import { DateFilterType } from "../date-filter";
import { MaterialReceiptStatus } from "../enum";

interface DateRange {
  $gte?: Date;
  $lte?: Date;
}

export interface QueryDTO {
  q?: string;
  page?: number;
  limit?: number;
  page_size?: number;
  categories_slug?: string[];
  type?: string | string[];
  method?: string | string[];
  status?: string | string[] | MaterialReceiptStatus;
  sales_channel_id?: string | string[];
  is_reported?: boolean;
  receiver_type?: string;
  created_at?: DateRange;
  updated_at?: DateRange;
  date_type?: DateFilterType;
  from_unit_id?: string;
  to_unit_id?: string;
  product_type?: string;
  formula_type?: string;
  from_date?: string | Date;
  to_date?: string | Date;
  id?: string;
}
