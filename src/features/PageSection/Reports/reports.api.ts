import axios from "axios"

const BASE_URL = "http://localhost:3001"

export const getMonthlySalesReports = async () => {
  const res = await axios.get(`${BASE_URL}/monthlySalesReports`)
  return res.data
}

export const getSalesRepPerformance = async () => {
  const res = await axios.get(`${BASE_URL}/salesRepPerformance`)
  return res.data
}

export const getLeadConversionSummary = async () => {
  const res = await axios.get(`${BASE_URL}/leadConversionSummary`)
  return res.data
}
