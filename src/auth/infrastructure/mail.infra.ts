import { EmailServicePort } from "../domain/ports/outbound-ports/email.service";
import { EmailVO } from "../domain/value-objects/mail.vo";


export class MailInfra implements EmailServicePort {
    async sendEmail(to: EmailVO, subject: string, body: string): Promise<void> {
        // Implement email sending logic here using an email service provider
        console.log(`Sending email to ${to} with subject "${subject}" and body "${body}"`);
        // For demonstration purposes, we'll just log the email details
    }
}