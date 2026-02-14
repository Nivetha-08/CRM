import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { type RootState } from '../app/store'

export default function PostLoginRedirect() {
  const { user, loading } = useSelector((s: RootState) => s.auth)
  const navigate = useNavigate()

  useEffect(() => {
    
    if (loading || !user?.role) return

    if (user.role === 'admin' ||user.role === 'sales' ||user.role === 'manager')
       {
        navigate('/dashboard', { replace: true })
       }

    // if(user.role === 'admin'){
    //   navigate('/dashboard', { replace: true })
    // }
    // else if(user.role === 'manager'){
    //   navigate('/dashboard', { replace: true })
    // }
    // else if(user.role === 'sales'){
    //   navigate('/dashboard', { replace: true })
    // }
    // else {
    //   navigate('/unauthorized', { replace: true })
    // }

    // Instead of long if–else

    //   const roleRedirectMap = {
    //   admin: '/dashboard',
    //   manager: '/dashboard',
    //   sales: '/dashboard'
    //  };
    //  navigate(roleRedirectMap[user.role] || '/unauthorized', { replace: true });
    
  }, [loading, user?.role, navigate])

  return null
}

