import { User } from "../../entities/user.entity";

export interface TokenServicePort {
    generateToken(payload: User, expiresIn?: string): string;
    verifyToken(token: string): User | null;
}