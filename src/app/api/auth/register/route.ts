import { Argon2PasswordHasher } from "@/lib/adapters/Argon2PasswordHasher"
import { PrismaSessionRepository } from "@/lib/adapters/PrismaSessionRepository"
import { PrismaUserRepository } from "@/lib/adapters/PrismaUserRepository"
import { prisma } from "@/lib/db/client"
import { EmailAlreadyExistsError } from "@/lib/errors"
import { RegisterWithPassword } from "@/lib/use-cases/RegisterWithPassword"
import { cookies } from "next/headers"
export async function POST(req: Request) {
    const body = await req.json()

    if(!body.email || !body.password) {
        return Response.json({error: "INVALID_INPUT"}, { status: 400})
    }

    
    const userRepo = new PrismaUserRepository(prisma)
    const passdHasher = new Argon2PasswordHasher()
    const sessionRepo = new PrismaSessionRepository(prisma)
    const userCase = new RegisterWithPassword(userRepo, passdHasher, sessionRepo)

    try {
        const {user, session} = await userCase.execute({...body, role:"buyer"});

        const cookieStorage = await cookies()
        // expiresAt is absolute time on db Max-age is relative duration on cookie on http request
        const maxAge = Math.floor((session.expiresAt.getTime() - Date.now()) / 1000) 
        cookieStorage.set({
            name: "session_id",
            value: session.sessionId,
            path: "/",
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge,
        })

        return Response.json(user, {status: 200})
    } catch (error) {

        if(error instanceof EmailAlreadyExistsError) {
            return Response.json({error: error.code}, {status: 409})
        }
        console.error(error);
        
        return Response.json({error: "INTERNAL_ERROR"}, {status: 500})
    }
}