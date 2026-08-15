import { Role, User } from "../domain/user";

type Result<T> = { ok: true, data: T } | { ok: false, code: string }

type RegisterFetchUserInput = {
    email: string
    username: string
    password: string
    role: Role
}
export async function registerUser(input: RegisterFetchUserInput): Promise<Result<User>> {
    const res = await fetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(input),
        headers: {"Content-Type": "aplication/json"}
    })

    const body = await res.json()
    if (!res.ok) return { ok: false, code: body.error }

    return { ok: true, data: body }
}