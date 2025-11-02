import { User } from "../../entities/user.entity";
import { EmailVO } from "../../value-objects/mail.vo";
import { PasswordVO } from "../../value-objects/password.vo";

export interface CreateUserUseCase {
    createUser(name: string, email: EmailVO, password: PasswordVO): User;
}