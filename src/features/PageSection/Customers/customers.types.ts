export type Customers = {
      id: number,
      name: string,
      email: string,
      phone: string,
      company: string,
      address: string,
      salesRep: string,
      createdAt: string
}

export type CreateCustomer = Omit<Customers, 'id' | 'createdAt'>
