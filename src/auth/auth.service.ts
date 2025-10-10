import { Injectable,Inject } from "@nestjs/common";
import { CreateUserDto } from "./auth.validator";
import { response } from "helpers/response-format";
import { Response } from "express";
import { JwtService } from "@nestjs/jwt";
import { sha256 } from "hash-wasm";


@Injectable()
export class AuthService{
    constructor(){}

    private generateToken(user:CreateUserDto){
        const jwtService = new JwtService({
            secret:process.env.JWT_SECRET,
            signOptions:{expiresIn:'1h'}
        });
        const payload = {email:user.email, name:user.name};
        return jwtService.sign(payload);
    }

    private async verifyToken(token:string){
        const jwtService = new JwtService({
            secret:process.env.JWT_SECRET,
            signOptions:{expiresIn:'1h'}
        });
        try{
            const decoded = jwtService.verify(token);
            return decoded;
        }
        catch(err){
            console.log(`Error: ${err}`);
        }
    }

    async register(email:string, name:string, password:string,res: Response){
        try{
            var hashedPassword = await sha256(password);
        }
        catch(err){
            console.log(`Error: ${err}`);
            return response.serverError(res, "The issues is with us not you");
        }
        
        let newUser:CreateUserDto = {
            email,
            name,
            password:hashedPassword
        }
        return response.ok(res,{
            user:newUser,
            token:this.generateToken(newUser)
        });
    }

    async login(name:string, password:string,res: Response){
        try{
            var userPassword = "userPasswordFromDB";
            var unhashedPassword = await sha256(password);


            if(unhashedPassword === userPassword){
                var userName = "userNameFromDB";
                if(name === userName){
                    return response.ok(res,{
                        token:this.generateToken({
                            email:"userEmailFromDB",
                            name:userName,
                            password:userPassword
                        })
                    });
                }
                else{
                    return response.notFound(res, "User not found");
                }
            }
            else{
                return response.unauthorized(res, "Invalid password");
            }
        }
        catch(err){
            console.log(`Error: ${err}`);
            return response.serverError(res, "The issues is with us not you");
        }
    }
    
}