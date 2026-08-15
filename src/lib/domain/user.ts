export type Role = "buyer" | "owner"

export function toDomainUser(raw: { id: string; email: string; username: string; role: Role }): User {
    return { id: raw.id, email: raw.email, username: raw.username, role: raw.role as Role }
}

export interface User {
    id: string
    email: string
    username: string
    role: Role
}