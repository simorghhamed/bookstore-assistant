import { Argon2PasswordHasher } from "@/lib/adapters/Argon2PasswordHasher"
import { PrismaUserRepository } from "@/lib/adapters/PrismaUserRepository"
import { prisma } from "@/lib/db/client"
import { EmailAlreadyExistsError } from "@/lib/errors"
import { RegisterWithPassword } from "@/lib/use-cases/RegisterWithPassword"

export async function POST(req: Request) {
    const body = await req.json()

    if(!body.email || !body.password) {
        return Response.json({error: "INVALID_INPUT"}, { status: 400})
    }

    const userRepo = new PrismaUserRepository(prisma)
    const passdHasher = new Argon2PasswordHasher()
    const userCase = new RegisterWithPassword(userRepo, passdHasher)

    try {
        const result = await userCase.execute({...body, role:"buyer"});
        return Response.json(result)
    } catch (error) {

        if(error instanceof EmailAlreadyExistsError) {
            return Response.json({error: error.code}, {status: 409})
        }
        console.error(error);
        
        return Response.json({error: "INTERNAL_ERROR"}, {status: 500})
    }
}