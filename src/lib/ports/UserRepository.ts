import { Role, User } from "../domain/user";

export type UserInputCreate = { email: string, username: string, passwordHash?: string, role: Role }

export interface UserRepository {
    create(data: UserInputCreate): Promise<User>
    findByEmail(email: string): Promise<User | null>

}