import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import { SignUpDto } from './dto/signup-auth.dto';
import * as bcrypt from 'bcryptjs';
import { Response, Request } from 'express';
import { User } from 'src/user/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
  ) {}

  async register(data: SignUpDto) {
    const { email, password, username } = data;
    const existing = await this.userService.findOneBy('email', email);

    if (existing)
      throw new HttpException(
        'Пользователь с данной почтой уже существует',
        HttpStatus.CONFLICT,
      );

    const hash = await bcrypt.hash(password, 10);
    const user = await this.userService.create({
      email,
      username,
      password: hash,
    });
    const tokens = this.getTokens(user.id, user.email);

    return { user: { id: user.id, email: user.email }, ...tokens };
  }

  async validateUser(email: string, password: string) {
    const user = await this.userService.findOneBy('email', email);
    if (!user) return null;
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return null;
    return user;
  }

  login(user: User) {
    const tokens = this.getTokens(user.id, user.email);
    return tokens;
  }

  getTokens(userId: number, email: string) {
    const payload = { sub: userId, email };
    const accessToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_ACCESS_SECRET ?? 'access_secret',
      expiresIn: '15m',
    });
    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET ?? 'refresh_secret',
      expiresIn: '7d',
    });
    return { accessToken, refreshToken };
  }
}
