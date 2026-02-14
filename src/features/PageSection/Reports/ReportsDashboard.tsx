import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts"

import type {
  MonthlySalesReport,
  SalesRepPerformance,
  LeadConversionSummary
} from "./reports.types"

type Props = {
  monthlySalesReports: MonthlySalesReport[]
  salesRepPerformance: SalesRepPerformance[]
  leadConversionSummary: LeadConversionSummary[]
}

export const ReportsDashboard = ({
  monthlySalesReports,
  salesRepPerformance,
  leadConversionSummary
}: Props) => {

  const totalRevenue = monthlySalesReports.reduce(
    (sum, item) => sum + item.totalRevenue,
    0
  )

  const totalSales = monthlySalesReports.reduce(
    (sum, item) => sum + item.totalSales,
    0
  )

  const avgConversionRate =
    leadConversionSummary.length > 0
      ? leadConversionSummary.reduce(
          (sum, item) => sum + item.conversionRate,
          0
        ) / leadConversionSummary.length
      : 0

  return (
    <div className="container mt-4">

      <div className="row mb-4">

        <div className="col-md-4">
          <div className="card shadow-sm p-3 border-0">
            <h6 className="text-muted">Total Revenue</h6>
            <h4 className="fw-bold text-primary">
              ₹ {totalRevenue.toLocaleString()}
            </h4>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3 border-0">
            <h6 className="text-muted">Total Sales</h6>
            <h4 className="fw-bold text-success">
              {totalSales}
            </h4>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3 border-0">
            <h6 className="text-muted">Avg Conversion Rate</h6>
            <h4 className="fw-bold text-warning">
              {avgConversionRate.toFixed(2)}%
            </h4>
          </div>
        </div>

      </div>

      <div className="row mb-4">
        <div className="col-md-12">
          <div className="card shadow-sm p-4 border-0">
            <h5 className="mb-3">Monthly Revenue Overview</h5>

            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={monthlySalesReports}>

                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d6efd" stopOpacity={0.9}/>
                    <stop offset="95%" stopColor="#0d6efd" stopOpacity={0.3}/>
                  </linearGradient>

                  <linearGradient id="paidGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#198754" stopOpacity={0.9}/>
                    <stop offset="95%" stopColor="#198754" stopOpacity={0.3}/>
                  </linearGradient>

                  <linearGradient id="pendingGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#dc3545" stopOpacity={0.9}/>
                    <stop offset="95%" stopColor="#dc3545" stopOpacity={0.3}/>
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />

                <Bar
                  dataKey="totalRevenue"
                  fill="url(#revenueGradient)"
                  name="Total Revenue"
                  animationDuration={1500}
                />

                <Bar
                  dataKey="paidAmount"
                  fill="url(#paidGradient)"
                  name="Paid Amount"
                  animationDuration={1500}
                />

                <Bar
                  dataKey="pendingAmount"
                  fill="url(#pendingGradient)"
                  name="Pending Amount"
                  animationDuration={1500}
                />

              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="row mb-4">

        {/* Lead Conversion Chart */}
        <div className="col-md-6">
          <div className="card shadow-sm p-4 border-0">
            <h5 className="mb-3">Lead Conversion Trend</h5>

            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={leadConversionSummary}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />

                <Line
                  type="monotone"
                  dataKey="conversionRate"
                  stroke="#fd7e14"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                  activeDot={{ r: 8 }}
                  name="Conversion Rate (%)"
                  animationDuration={1500}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm p-4 border-0">
            <h5 className="mb-3">Sales Rep Performance</h5>

            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={salesRepPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="salesRep" />
                <YAxis />
                <Tooltip />
                <Legend />

                <Bar
                  dataKey="totalRevenue"
                  fill="#6f42c1"
                  name="Total Revenue"
                  animationDuration={1500}
                />

              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  )
}
