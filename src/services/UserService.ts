export type User = {
  id: number
  email: string
  name: string
  lastname: string
}

export type NewUser = Omit<User, 'id'>

export type UserRepository = {
  findAll: () => Promise<User[]>
  findById: (id: number) => Promise<User | undefined>
  create: (user: NewUser) => Promise<User>
  update: (id: number, changes: Partial<NewUser>) => Promise<User | undefined>
  remove: (id: number) => Promise<boolean>
}

export class UserService implements UserRepository {
  private readonly users: User[]
  private nextUserId: number

  constructor(initialUsers: NewUser[] = []) {
    this.users = initialUsers.map((user, index) => ({ id: index + 1, ...user }))
    this.nextUserId = this.users.length + 1
  }

  async findAll(): Promise<User[]> {
    return this.users.map((user) => ({ ...user }))
  }

  async findById(id: number): Promise<User | undefined> {
    const user = this.users.find((item) => item.id === id)
    return user ? { ...user } : undefined
  }

  async create(user: NewUser): Promise<User> {
    const created: User = { id: this.nextUserId++, ...user }
    this.users.push(created)
    return { ...created }
  }

  async update(id: number, changes: Partial<NewUser>): Promise<User | undefined> {
    const index = this.users.findIndex((item) => item.id === id)
    if (index === -1) return undefined

    this.users[index] = { ...this.users[index], ...changes, id }
    return { ...this.users[index] }
  }

  async remove(id: number): Promise<boolean> {
    const index = this.users.findIndex((item) => item.id === id)
    if (index === -1) return false

    this.users.splice(index, 1)
    return true
  }
}
