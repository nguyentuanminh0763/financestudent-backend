import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dtos/signup.dto';
import { LoginDto } from './dtos/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  signUp(@Body() signUpData: SignupDto) {
    return signUpData;
  }

  @Post('login')
  async login(@Body() loginData: LoginDto) {
    const user = await this.authService.login(loginData);
    console.log(user)
    
    return {
      success: true,
      data: user,
      message: 'User created successfully',
    };;
  }
}
