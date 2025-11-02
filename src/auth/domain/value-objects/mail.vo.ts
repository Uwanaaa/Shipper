export class EmailVO {
    private readonly email: string;

    constructor(email: string) {
        if (!this.validateEmail(email)) {
            throw new Error('Invalid email format');
        }
        this.email = email;
    }

    private validateEmail(email: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    get value(): string {
        return this.email;
    }

}