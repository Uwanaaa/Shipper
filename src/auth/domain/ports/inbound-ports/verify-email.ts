import { EmailVO } from "../../value-objects/mail.vo";

export interface VerifyEmailUseCase {
    verifyEmail(email: EmailVO, code: string): boolean;
}