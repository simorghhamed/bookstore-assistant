import { Argon2PasswordHasher } from "@/lib/adapters/Argon2PasswordHasher"
import { PrismaSessionRepository } from "@/lib/adapters/PrismaSessionRepository"
import { PrismaUserRepository } from "@/lib/adapters/PrismaUserRepository"
import { prisma } from "@/lib/db/client"
import { LoginWithPassword } from "@/lib/use-cases/LoginWithPassword"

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
        const result = await useCase.execute({...body})
        return Response.json(result)
    } catch (error) {
        console.error(error);
        
        return Response.json({error: "INTERNAL_ERROR"}, {status: 500})
    }
}