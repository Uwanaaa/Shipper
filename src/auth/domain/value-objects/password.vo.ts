
export class PasswordVO {
  private readonly password: string;

  constructor(password: string) {
    if (!this.isValid(password)) {
      throw new Error("Password must be at least 6 characters long");
    }
    this.password = password;
  }

  private isValid(password: string): boolean {
    return password.length >= 6;
  }

  get value(): string {
    return this.password;
  }
}
