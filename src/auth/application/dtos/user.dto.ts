import { EmailVO } from "src/auth/domain/value-objects/mail.vo";
import { PasswordVO } from "src/auth/domain/value-objects/password.vo";

export class LoginDTO{
    name:string;
    password:PasswordVO;
}

export class RegisterDTO{
    email:EmailVO;
    name:string;
    password:PasswordVO;
}


export class UserDTO{
    id:string;
    email:EmailVO;
    name:string;
    role:string;
}

export class UpdateUserDTO{
    email?:EmailVO;
    name?:string;
    password?:PasswordVO;
}

export class ChangePasswordDTO{
    oldPassword:PasswordVO;
    newPassword:PasswordVO;
}

export class ForgotPasswordDTO{
    email:EmailVO;
}

export class ResetPasswordDTO{
    token:string;
    newPassword:PasswordVO;
}

export class VerifyEmailDTO{
    token:string;
}

export class ResendVerificationEmailDTO{
    email:EmailVO;
}

export class AuthResponseDTO{
    user:UserDTO;
    token:string;
}