export class DomainError extends Error {
    constructor(message: string, public readonly code:string){
        super(message);
        this.name = this.constructor.name
    }

}

export class EmailAlreadyExistsError  extends DomainError {
    constructor() {super("Email already exists", "EMAIL_ALREADY_EXISTS")}
}

export class InvalidCredentialsError  extends DomainError {
    constructor() {super("Invalid credentials", "INVALID_CREDENTIALS")}
}