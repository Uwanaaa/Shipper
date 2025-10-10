import { IsString,IsEmail,MinLength } from "class-validator";
import { Exclude,Expose } from "class-transformer";


export class CreateUserDto {

    @Expose()
    @IsString()
    name: string;

    @Expose()
    @IsEmail()
    email:string;

    @Exclude()
    @MinLength(6)
    password:string;

}