export type Userss = {
      id: number,
      clerkUserId: string,
      name:string,
      email: string,
      role: 'admin'|'manager'|'sales',
      isActive: boolean,
      createdAt: string,
      permissions: string[]
}