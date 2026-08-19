import { Session } from "../domain/session";
import { Role, User } from "../domain/user";
import { EmailAlreadyExistsError } from "../errors";
import { PasswordHasherPort } from "../ports/PasswordHasherPort";
import { SessionRepository } from "../ports/SessionRepository";
import { UserRepository } from "../ports/UserRepository";

export type RegisterWithPasswordInput = {
    email: string
    username: string
    password: string
    role: Role
}
export class RegisterWithPassword {
    constructor(
        private readonly userRepo: UserRepository,
        private readonly passwordHasher: PasswordHasherPort,
        private readonly sessionRepo: SessionRepository
        ) { }
    async execute(input: RegisterWithPasswordInput): Promise<{user:User; session: Session}> {

        const existing = await this.userRepo.findByEmail(input.email)
        if (existing) throw new EmailAlreadyExistsError()

        const hash = await this.passwordHasher.hash(input.password)
        const user = await this.userRepo.create({ ...input, passwordHash: hash, })
        const session  = await this.sessionRepo.create(user.id)
        return {user, session}

    }
}