// auth/dto/login.dto.ts
import { IsEmail, IsString, IsStrongPassword } from 'class-validator';

export class LoginReqDto {
  @IsEmail()
  username: string;

  @IsString()
  @IsStrongPassword({ minLength: 6 })
  password: string;
}
