import { EmailVO } from "../../value-objects/mail.vo";


export interface EmailServicePort {
    sendEmail(to: EmailVO, subject: string, body: string): Promise<void>;
}
