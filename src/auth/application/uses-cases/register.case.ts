import { Response } from "express";
import crypto from "crypto";
import { Injectable, Inject } from "@nestjs/common";
import type { UserRepoPort } from "../../domain/ports/outbound-ports/user.repo";
import type { TokenServicePort } from "../../domain/ports/outbound-ports/token.service";
import type { HashServicePort } from "../../domain/ports/outbound-ports/hash.service";
import { User } from "../../domain/entities/user.entity";
import { EmailVO } from "../../domain/value-objects/mail.vo";
import { PasswordVO } from "../../domain/value-objects/password.vo";
import { response } from "../../../../helpers/response-format";



@Injectable()
export class RegisterCase{
    constructor(
        @Inject('UserRepoPort')private readonly userRepo: UserRepoPort,
        @Inject('TokenServicePort') private readonly tokenService: TokenServicePort,
        @Inject('HashServicePort') private readonly hashService: HashServicePort
    ){}

    async execute(email:string, name:string, password:string,res: Response){
        try{
            email = new EmailVO(email).value;
            password = new PasswordVO(password).value;
            var hashedPassword = this.hashService.hash(password);
        }
        catch(err){
            console.log(`Error: ${err}`);
            return response.serverError(res, "The issues is with us not you");
        }
        
        let newUser = new User(
            crypto.randomUUID(), 
            email,
            await hashedPassword,
            name,
            "user",
            true,
        )

        await this.userRepo.save(newUser);
    
        return response.ok(res,{
            user:newUser,
            token:this.tokenService.generateToken(newUser)
        });
    }
}