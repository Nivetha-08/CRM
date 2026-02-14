import { Link } from "react-router-dom"

const HomePage = () => {
  return (
    <div className="min-vh-100 bg-primary text-white d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-md-6 mb-5 mb-md-0">
            <h1 className="fw-bold display-5 mb-3">
              Smart CRM for Growing Businesses
            </h1>

            <p className="fs-5 text-white-50 mb-4">
              Manage leads, customers, and sales pipelines in one powerful platform.
            </p>

            <div className="d-flex gap-3">
              <Link
                to="/sign-in"
                className="btn btn-light px-4 py-2 fw-semibold"
              >
                Get Started
              </Link>

              <Link
                to="/sign-up"
                className="btn btn-outline-light px-4 py-2 fw-semibold"
              >
                Create Account
              </Link>
            </div>
          </div>

          <div className="col-md-6 text-center">
            <div
              className="bg-white rounded-4 shadow-lg p-4 text-dark"
            >
              <h5 className="fw-bold mb-3">CRM Highlights</h5>

              <ul className="list-unstyled text-start">
                <li className="mb-2">✅ Lead Management</li>
                <li className="mb-2">✅ Customer Tracking</li>
                <li className="mb-2">✅ Sales Pipeline</li>
                <li className="mb-2">✅ Team Performance</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default HomePage
