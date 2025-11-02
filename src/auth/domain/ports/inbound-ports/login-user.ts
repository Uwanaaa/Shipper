import { EmailVO } from "../../value-objects/mail.vo";
import { PasswordVO } from "../../value-objects/password.vo";

export interface LoginUserUseCase {
    login(email: EmailVO, password: PasswordVO): Promise<string>; // returns a JWT token
}