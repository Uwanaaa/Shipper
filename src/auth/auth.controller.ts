import { Inject, Injectable } from "@nestjs/common";
import { Controller,Get,Post,Body,Res } from "@nestjs/common";
import { AuthService } from "../auth/domain/services/auth.service";
import { LoginDTO, RegisterDTO } from "./application/dtos/user.dto";
// import { LoginCase } from "./application/uses-cases/login.case";
import { RegisterCase } from "./application/uses-cases/register.case";
import { EmailVO } from "src/auth/domain/value-objects/mail.vo";
import { PasswordVO } from "src/auth/domain/value-objects/password.vo";



// @Injectable()
// @Controller('auth')
// export class AuthController {

//     constructor(
//         @Inject('LoginCase') private readonly loginCase: LoginCase,
//         @Inject('RegisterCase') private readonly registerCase: RegisterCase
//     ){}

//     @Get('/login')
//     login(@Body() dto:LoginDTO, @Res() res:any){
//         var response = this.loginCase.execute(dto, res);
//         return response;
//     }

    // @Post('/register')
    // register(@Body() dto:RegisterDTO, @Res() res:any){
    //     var response = this.registerCase.execute(dto.email,dto.name,dto.password, res);
    //     return response;
    // }
// }