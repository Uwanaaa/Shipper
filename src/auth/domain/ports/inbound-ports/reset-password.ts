import { PasswordVO } from "../../value-objects/password.vo";

export interface ResetPasswordUseCase {
    resetPassword(userId: string, newPassword: PasswordVO): Promise<string>;
}