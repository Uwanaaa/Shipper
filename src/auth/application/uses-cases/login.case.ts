// import { AuthService } from "../../domain/services/auth.service";
// import { Injectable,Inject } from "@nestjs/common";
// import { LoginDTO } from "../dtos/user.dto";
// import { PasswordVO } from "src/auth/domain/value-objects/password.vo";


// @Injectable()
// export class LoginCase{
//     constructor(@Inject('AuthService') private readonly authService:AuthService){}

//     async execute(dto:LoginDTO,res:any){
//         var password = new PasswordVO(dto.password).value;
//         var response = await this.authService.login(dto.name,dto.password,res);
//         return response;
//     }
// }