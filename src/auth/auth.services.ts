type RecordWithOWNer = {
  salesRep?: string;
};

type User = {
  id: number;
  name:string
  role: "admin" | "manager" | "sales";
  permissions: string[];
};

export function can(
  user: User,
  action: string,
  record?: RecordWithOWNer,
): boolean {
  const serverState = action.split(":")[0];
  const actionType = action.split(":")[1];

  if (!user) return false;

  if (user.role === "admin") return true;

  // allowed all permissions
  if (user.permissions.includes(`${serverState}:*`)) {
    return true;
  }

  // OWN CREATE permission
  if(actionType === 'CREATE') {
    if (
      (user.permissions.includes(`${serverState}:CREATE`) ||
      user.permissions.includes(`${serverState}:CREATE:OWN`))
    ) {
      return true;
    }
  }

  // OWN READ permission
  if(actionType === 'READ') {
    if (
      user.permissions.includes(`${action}:READ:OWN`) &&
      record &&
      record.salesRep === user?.name
    ) {
      return true;
    }
  }

  // OWN UPDATE permission
  if(actionType === 'UPDATE') {
    if (
      (user.permissions.includes(`${serverState}:UPDATE`) ||
      user.permissions.includes(`${serverState}:UPDATE:OWN`)) &&
      record &&
      record.salesRep === user?.name
    ) {
      return true;
    }
  }

  // OWN DELETE permission
  if(actionType === 'DELETE') {
    if (
      user.permissions.includes(`${serverState}:DELETE:OWN`) &&
      record &&
     record.salesRep === user?.name
    ) {
      return true;
    }
  }

  return false;
}