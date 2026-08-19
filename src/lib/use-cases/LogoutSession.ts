import { SessionRepository } from "../ports/SessionRepository";

export class LogoutSession {
    constructor (
         private readonly sessionRepo:SessionRepository) { }
    async execute(sessionId: string) {
        const result = await this.sessionRepo.logout(sessionId)
    }
}