import { Routes, Route } from 'react-router-dom'
import SignIn from '../auth/SignIn'
import SignUp from '../auth/SignUp'
import AfterAuth from '../auth/AfterAuth'
import Unauthorized from '../pages/public/Unauthorized'
import HomePage from '../pages/public/HomePage'
import { ProtectedRoute } from '../auth/ProtectedRoute'
import { RoleRoute } from '../auth/RoleRoute'
import PostLoginRedirect from '../auth/PostLoginRedirect'
import Customers from '../features/PageSection/Customers/Customers'
import Leads from '../features/PageSection/Leads/Leads'
import Tasks from '../features/PageSection/Tasks/Tasks'

import Dashboard from '../features/PageSection/Dashboard/Dashboard'
import DashboardLayout from '../layout/DashboardLayout'
import Reports from '../features/PageSection/Reports/Reports'
import Users from '../features/PageSection/UserManagement/Users'
import Sales from '../features/PageSection/Sales/Sales'

export default function AppRoute() {

  return (
    <>
       <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/after-auth" element={
          <>
            <AfterAuth />
            <PostLoginRedirect />
          </>
        } />
        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route element={<ProtectedRoute />}>

          <Route element={<DashboardLayout />}>

            <Route element={<RoleRoute roles={['admin','sales','manager']} />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="customers" element={<Customers />} />
              <Route path="leads" element={<Leads />} />
              <Route path="tasks" element={<Tasks />} />
              <Route path="sales" element={< Sales />} />
            </Route>

            <Route element={<RoleRoute roles={['admin','manager']} />}>
              <Route path="reports" element={<Reports />} />
            </Route>
            
            <Route element={<RoleRoute roles={['admin']} />}>
              <Route path="user" element={<Users />} />
            </Route>

          </Route>
        </Route>

      </Routes>
    </>
  )
}
