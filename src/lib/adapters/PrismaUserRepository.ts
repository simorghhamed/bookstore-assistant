import { PrismaClient } from "@/generated/prisma/client";
import { UserInputCreate, UserRepository, UserWithPassHash } from "../ports/UserRepository";
import { User, toDomainUser } from "../domain/user";

export class PrismaUserRepository implements UserRepository {
    constructor(private prisma: PrismaClient) { }

    async create(data: UserInputCreate): Promise<User> {
        const { email, username, passwordHash, role } = data
        const row = await this.prisma.user.create({
            data: {
                username,
                email,
                passwordHash,
                role
            }
        })

        return toDomainUser(row)
    }

    async findByEmail(email: string): Promise<User | null> {
        const row = await this.prisma.user.findUnique({where: {email}})
        return row ? toDomainUser(row) : null
    }

    async findCredentialsByEmail(email: string): Promise<UserWithPassHash | null> {
        return await this.prisma.user.findUnique({where: {email}})
    }

    async findById(id: string): Promise<User | null> {
        const row = await this.prisma.user.findUnique({where: {id}})
        return row ? toDomainUser(row) : null
    }
}