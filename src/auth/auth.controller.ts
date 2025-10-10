import { Injectable } from "@nestjs/common";
import { Controller,Get,Post,Body,Res } from "@nestjs/common";
import { AuthService } from "./auth.service";




@Injectable()
@Controller('auth')
export class AuthController {

    constructor(private readonly authService:AuthService){}

    @Get('login/')
    login(@Body() body:any, @Res() res:any){
        var response = this.authService.login(body.name,body.password, res);
        return response;
    }

    @Post('register/')
    register(@Body() body:any, @Res() res:any){
        var response = this.authService.register(body.email,body.name,body.password, res);
        return response;
    }
}