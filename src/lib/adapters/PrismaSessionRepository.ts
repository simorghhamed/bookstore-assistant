import { randomBytes } from "crypto";
import { PrismaClient } from "@/generated/prisma/client";
import { SessionRepository } from "../ports/SessionRepository";
import { Session } from "../domain/session";

export class PrismaSessionRepository implements SessionRepository {
    constructor(private prisma: PrismaClient){ }
    async create(userId: string): Promise<Session> {
        const sessionId = randomBytes(32).toString("hex")
        const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7)
        const row = await this.prisma.session.create({
            data: { userId, sessionId, expiresAt }
        })
        return {sessionId: row.sessionId, userId: row.userId, expiresAt: row.expiresAt}
    }

    async validateSession(sessionId: string): Promise<Session | null> {
        const row = await this.prisma.session.findUnique({where: {sessionId}})
        
        if(!row || row.expiresAt <= new Date()) return null

        return {sessionId: row.sessionId, userId: row.userId, expiresAt: row.expiresAt}
    }

    async logout(sessionId: string): Promise<void> {
        await this.prisma.session.deleteMany({where: {sessionId}})
    }
}