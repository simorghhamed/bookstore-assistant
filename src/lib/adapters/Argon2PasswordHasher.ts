import argon2 from "argon2"
import { PasswordHasherPort } from "../ports/PasswordHasherPort";

export class Argon2PasswordHasher implements PasswordHasherPort {
    async hash(plain: string): Promise<string> {
        return await argon2.hash(plain)
    }

    async verify(hash: string, plain: string): Promise<boolean> {
        return await argon2.verify(hash, plain)
    }
}