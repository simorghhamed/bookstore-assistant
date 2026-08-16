import { Role, User } from "../domain/user";

type Result<T> = { ok: true, data: T } | { ok: false, code: string }

type RegisterFetchUserInput = {
    email: string
    username: string
    password: string
    role: Role
}

type LoginFetchUserInput = {
    email: string
    password: string
}
export async function registerUser(input: RegisterFetchUserInput): Promise<Result<User>> {
    const res = await fetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(input),
        headers: { "Content-Type": "application/json" }
    })

    const body = await res.json()
    if (!res.ok) return { ok: false, code: body.error }

    return { ok: true, data: body }
}

export async function loginUser(input: LoginFetchUserInput): Promise<Result<User>> {
    const res = await fetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(input),
        headers: { "Content-Type": "application/json" }
    })

    const body = await res.json()
    if (!res.ok) return { ok: false, code: body.error }

    return { ok: true, data: body }
}