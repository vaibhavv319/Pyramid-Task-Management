import { Body, Controller, Get, NotImplementedException, Post, Req, UseGuards } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // Continue as Guest — matches the Figma "Continue as Guest" flow.
  @Post('guest')
  async guestLogin() {
    const user = await this.usersService.createGuest();
    const token = this.jwtService.sign({ sub: user.id, username: user.username });
    return { token, user };
  }

  // Google OAuth requires a registered client ID/secret and a callback domain.
  // Documented deviation: stubbed out for this assessment — the button is
  // rendered in the UI to match the design, but wired to this endpoint,
  // which returns 501 until real OAuth credentials are configured.
  @Post('google')
  async googleLogin(@Body() _body: { idToken?: string }) {
    throw new NotImplementedException(
      'Google OAuth is not configured for this deployment. Use "Continue as Guest".',
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async me(@Req() req: any) {
    const user = await this.usersService.findById(req.user.userId);
    return user;
  }
}
