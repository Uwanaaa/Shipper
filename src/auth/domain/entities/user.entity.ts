
export class User {

    constructor(
        public readonly id: string,
        public readonly email: string,
        public password: string,
        public name: string,
        public role: 'admin' | 'user',
        public isActive: boolean
    ) {}


    resetPassword(hashedPassword: string) {
        // Logic for resetting user password
        this.password = hashedPassword;
    }

    comparePassword(hashedPassword: string): boolean {
        // Logic for comparing passwords
        return this.password === hashedPassword;
    }

    changeRole(newRole: 'admin' | 'user') {
        // Logic for changing user role
        if (newRole !== 'admin' && newRole !== 'user') {
            throw new Error('Role change not allowed');
        }
        this.role = newRole;
    }   

    deactivateAccount() {
        // Logic for deactivating user account
        this.isActive = false;
    }
    
    reactivateAccount() {
        // Logic for reactivating user account
        this.isActive = true;
    }

    getProfile() {
        // Logic for retrieving user profile
        return {
            id: this.id,
            email: this.email,
            name: this.name,
            role: this.role,
        };
    }

}