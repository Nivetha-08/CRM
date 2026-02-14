export interface MonthlySalesReport {
  id: number
  month: string
  year: number
  totalRevenue: number
  totalSales: number
  paidAmount: number
  pendingAmount: number
}

export interface SalesRepPerformance {
  id: number
  salesRep: string
  totalDeals: number
  totalRevenue: number
  paidRevenue: number
  pendingRevenue: number
}

export interface LeadConversionSummary {
  id: number
  month: string
  year: number
  totalLeads: number
  convertedLeads: number
  lostLeads: number
  conversionRate: number
}
