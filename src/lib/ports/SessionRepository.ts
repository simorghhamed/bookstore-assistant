import { Session } from "../domain/session";

export interface SessionRepository {
    create(userId: string): Promise<Session>
    validateSession(sessionId: string): Promise<Session | null>
    logout(sessionId: string): Promise<void>
}