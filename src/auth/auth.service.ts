import { Injectable,Inject } from "@nestjs/common";
import { User } from "./domain/entities/user.entity";
import { EmailVO } from "./domain/value-objects/mail.vo";
import { PasswordVO } from "./domain/value-objects/password.vo";
import type { UserRepoPort } from "./domain/ports/outbound-ports/user.repo";
import type { TokenServicePort } from "./domain/ports/outbound-ports/token.service";
import type { HashServicePort } from "./domain/ports/outbound-ports/hash.service";
import { response } from "helpers/response-format";
import { Response } from "express";
import crypto from "crypto";




@Injectable()
export class AuthService{
    constructor(
        @Inject('UserRepo') private readonly userRepo: UserRepoPort,
        @Inject('TokenService') private readonly tokenService: TokenServicePort,
        @Inject('HashService') private readonly hashService: HashServicePort
    ){}

    async register(email:string, name:string, password:string,res: Response){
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
            crypto.randomUUID(), // This should be generated using a UUID library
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

    async login(name:string, password:string,res: Response){
        try{
            var password = new PasswordVO(password).value;

            var user = this.userRepo.findByName(name);
            if(!user){
                return response.notFound(res, "User not found");
            }

            var hashedPassword = await this.hashService.hash(password);
            var isPasswordValid = await this.hashService.compare(hashedPassword, user.password);
            if(!isPasswordValid){
                return response.unauthorized(res, "Invalid password");
            }

            return response.ok(res,{
                token:this.tokenService.generateToken(user)
            });
            
            
            // if(unhashedPassword === userPassword){
            //     var userName = "userNameFromDB";
            //     if(name === userName){
            //         return response.ok(res,{
            //             token:this.tokenService.generateToken({
            //                 email:"userEmailFromDB",
            //                 name:userName,
            //                 password:userPassword
            //             })
            //         });
            //     }
            //     else{
            //         return response.notFound(res, "User not found");
            //     }
            // }
            // else{
            //     return response.unauthorized(res, "Invalid password");
            // }
        }
        catch(err){
            console.log(`Error: ${err}`);
            return response.serverError(res, "The issues is with us not you");
        }
    }
    
}