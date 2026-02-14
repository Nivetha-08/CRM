import React from 'react'
import { useSelector } from 'react-redux'
import ManagerCustomers from './ManagerCustomers'
import SalesCustomers from './SalesCustomers'
import AdminCustomers from './AdminCustomers'
import { type RootState } from '../../../app/store'

const Customers = () => {

  const {user} = useSelector((s: RootState) => s.auth)
  return (
    <>
      {user?.role === 'admin' && <AdminCustomers />}
      {user?.role === 'manager' && <ManagerCustomers />}
      {user?.role === 'sales' && <SalesCustomers />}
    </>
  )
}

export default React.memo(Customers)