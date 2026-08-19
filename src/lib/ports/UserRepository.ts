import { Role, User } from "../domain/user";

export type UserInputCreate = { email: string, username: string, passwordHash?: string, role: Role }
export type UserWithPassHash = { id:string, email: string, username: string, passwordHash: string | null, role: Role }
export interface UserRepository {
    create(data: UserInputCreate): Promise<User>
    findByEmail(email: string): Promise<User | null>
    findCredentialsByEmail(email: string): Promise<UserWithPassHash | null>
    findById(id: string): Promise<User | null>
}