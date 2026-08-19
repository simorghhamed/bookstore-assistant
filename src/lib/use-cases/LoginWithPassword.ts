import { Session } from "../domain/session";
import { User, toDomainUser } from "../domain/user";
import { InvalidCredentialsError } from "../errors";
import { PasswordHasherPort } from "../ports/PasswordHasherPort";
import { SessionRepository } from "../ports/SessionRepository";
import { UserRepository } from "../ports/UserRepository";

type LoginWithPasswordInput = {
    email:string
    password:string
}

export class LoginWithPassword {
    constructor(
        private readonly userRepo:UserRepository, 
        private readonly passwordHasher:PasswordHasherPort,
        private readonly sessionRepo: SessionRepository
    ) {}
    async execute(input: LoginWithPasswordInput): Promise<{user:User; session: Session}>  {
        const user = await this.userRepo.findCredentialsByEmail(input.email);
        if(!user || !user.passwordHash) throw new InvalidCredentialsError();

        const verify = await this.passwordHasher.verify(user.passwordHash, input.password)
        if(!verify) throw new InvalidCredentialsError()

        const session = await this.sessionRepo.create(user.id)
        return {user:toDomainUser(user), session}
    }
}