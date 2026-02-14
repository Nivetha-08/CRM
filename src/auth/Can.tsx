import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"
import type { ReactNode } from "react"
import { can } from "./auth.services"
import type { Userss } from "@/features/PageSection/UserManagement/users.types"

type Props = {
  action: string              // e.g. "user:create"
  record?: { salesRep?: string }
  children: ReactNode
}

export const Can = ({ action, record, children }: Props) => {
  const user = useSelector((state: RootState) => state.auth.user)

  if (!user) return null

  if (!can(user as Pick<Userss, 'id'|'role'|'permissions'|'name'>, action, record)) return null

  return <>{children}</>
}