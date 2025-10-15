import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-jwt';
import { Request } from 'express';
import * as jwt from 'jsonwebtoken';
import { UserPayload } from './interfaces/user-payload.interface';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor() {
    super({
      jwtFromRequest: (req: Request) => req?.cookies?.accessToken || null,
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_ACCESS_SECRET ?? 'access_secret',
      passReqToCallback: true,
    });
  }

  async validate(req: Request, payload: any): Promise<UserPayload> {
    const accessToken = req.cookies?.accessToken;
    const refreshToken = req.cookies?.refreshToken;

    try {
      if (accessToken) {
        const decoded = jwt.verify(
          accessToken,
          process.env.JWT_ACCESS_SECRET ?? 'access_secret',
        ) as UserPayload;
        req.user = { ...decoded, tokenType: 'access' };
        return req.user;
      }

      if (refreshToken) {
        const decoded = jwt.verify(
          refreshToken,
          process.env.JWT_REFRESH_SECRET ?? 'refresh_secret',
        ) as UserPayload;
        req.user = { ...decoded, tokenType: 'refresh' };
        return req.user;
      }

      throw new UnauthorizedException('No token provided');
    } catch (err) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
