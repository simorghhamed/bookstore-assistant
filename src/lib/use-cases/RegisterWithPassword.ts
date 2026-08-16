import { Role, User } from "../domain/user";
import { EmailAlreadyExistsError } from "../errors";
import { PasswordHasherPort } from "../ports/PasswordHasherPort";
import { UserRepository } from "../ports/UserRepository";

export type RegisterWithPasswordInput = {
    email: string
    username: string
    password: string
    role: Role
}
export class RegisterWithPassword {
    constructor(private readonly userRepo: UserRepository, private readonly passwordHasher: PasswordHasherPort) { }
    async execute(input: RegisterWithPasswordInput): Promise<User> {

        const existing = await this.userRepo.findByEmail(input.email)
        if (existing) throw new EmailAlreadyExistsError()

        const hash = await this.passwordHasher.hash(input.password)

        return this.userRepo.create({ ...input, passwordHash: hash, })

    }
}