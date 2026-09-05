import { Argon2PasswordHasher } from "@/lib/adapters/Argon2PasswordHasher"
import { PrismaSessionRepository } from "@/lib/adapters/PrismaSessionRepository"
import { PrismaUserRepository } from "@/lib/adapters/PrismaUserRepository"
import { prisma } from "@/lib/db/client"
import { LoginWithPassword } from "@/lib/use-cases/LoginWithPassword"
import { cookies } from "next/headers"

export async function POST(req: Request) {
    const body = await req.json()
    if(!body.email || !body.password) {
        return Response.json({error: "INVALID_INPUT"}, {status: 400})
    }

    const userRepo = new PrismaUserRepository(prisma)
    const passdHasher =  new Argon2PasswordHasher();
    const sessionRepo = new PrismaSessionRepository(prisma)
    const useCase = new LoginWithPassword(userRepo, passdHasher, sessionRepo)

    try {
        const {user, session} = await useCase.execute({...body})
        const cookieStorage = await cookies()
        // calculate difference expiresAt and current time and convert milisecond to second for max-age
        const maxAge = Math.floor((session.expiresAt.getTime() - Date.now()) / 1000) 
        cookieStorage.set({
            name: "session_id",
            value: session.sessionId,
            path: "/",
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge
        })
        return Response.json(user, {status: 200})
    } catch (error) {
        console.error(error);
        
        return Response.json({error: "INTERNAL_ERROR"}, {status: 500})
    }
}