import { Session } from "../domain/session";
import { User } from "../domain/user";
import { SessionRepository } from "../ports/SessionRepository";
import { UserRepository } from "../ports/UserRepository";

type GetAuthenticatedUserInput = {
    sessionId: string
}

export class GetAuthenticatedUser {
    constructor(
        private readonly userRepo: UserRepository,
        private readonly sessionRepo: SessionRepository
    ) { }

    async execute(input: GetAuthenticatedUserInput): Promise<{user: User, session: Session} | null> {
       
        const session = await this.sessionRepo.validateSession(input.sessionId)
        
        if(!session) return null;

        // use assertion for manually set User type for user becuse Cascade Session and User 
        // we dont have orphan session 
        const user = await this.userRepo.findById(session.userId) as User;

        return {user, session}
    }
}