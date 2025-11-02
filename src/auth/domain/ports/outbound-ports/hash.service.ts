
export interface HashServicePort {
    hash(password: string): Promise<string> 
    compare(password: string, hashedPassword: string): boolean 
}