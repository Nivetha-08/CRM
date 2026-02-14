import { useEffect, useState } from "react"
import {
  getMonthlySalesReports,
  getSalesRepPerformance,
  getLeadConversionSummary
} from "./reports.api"

import { ReportsDashboard } from "./ReportsDashboard"

import type {
  MonthlySalesReport,
  SalesRepPerformance,
  LeadConversionSummary
} from "./reports.types"

const Reports = () => {

  const [monthlySales, setMonthlySales] = useState<MonthlySalesReport[]>([])
  const [salesRepPerf, setSalesRepPerf] = useState<SalesRepPerformance[]>([])
  const [leadSummary, setLeadSummary] = useState<LeadConversionSummary[]>([])

  useEffect(() => {
    fetchReports()
  }, [])

  const fetchReports = async () => {
    try {
      const monthly = await getMonthlySalesReports()
      const reps = await getSalesRepPerformance()
      const leads = await getLeadConversionSummary()

      setMonthlySales(monthly)
      setSalesRepPerf(reps)
      setLeadSummary(leads)

    } catch (error) {
      console.error("Error fetching reports:", error)
    }
  }

  return (
    <ReportsDashboard
      monthlySalesReports={monthlySales}
      salesRepPerformance={salesRepPerf}
      leadConversionSummary={leadSummary}
    />
  )
}
export default Reports