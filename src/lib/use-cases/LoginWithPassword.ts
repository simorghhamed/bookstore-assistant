import { User, toDomainUser } from "../domain/user";
import { InvalidCredentialsError } from "../errors";
import { PasswordHasherPort } from "../ports/PasswordHasherPort";
import { UserRepository } from "../ports/UserRepository";

type LoginWithPasswordInput = {
    email:string
    password:string
}

export class LoginWithPassword {
    constructor(private readonly userRepo:UserRepository, private readonly passwordHasher:PasswordHasherPort) {}
    async execute(input: LoginWithPasswordInput): Promise<User>  {
        const user = await this.userRepo.findCredentialsByEmail(input.email);
        if(!user || !user.passwordHash) throw new InvalidCredentialsError();

        const verify = await this.passwordHasher.verify(user.passwordHash, input.password)
        if(!verify) throw new InvalidCredentialsError()

        return toDomainUser(user)
    }
}