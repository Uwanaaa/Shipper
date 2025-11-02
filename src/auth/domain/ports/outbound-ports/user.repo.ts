import { User } from "../../entities/user.entity";

export interface UserRepoPort {
    findById(id: string): User | null;
    findByName(name: string): User | null;
    save(user: User): void;
    delete(id:string):void;
    update(user: User): void;
}