import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import * as jwt from 'jsonwebtoken';
import { UserPayload } from '../interfaces/user-payload.interface';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();
    const accessToken = req.cookies?.accessToken;
    const refreshToken = req.cookies?.refreshToken;

    try {
      let payload: UserPayload;

      if (accessToken) {
        payload = jwt.verify(
          accessToken,
          process.env.JWT_ACCESS_SECRET ?? 'access_secret',
        ) as UserPayload;
        req.user = { ...payload, tokenType: 'access' };
        return true;
      }

      if (refreshToken) {
        payload = jwt.verify(
          refreshToken,
          process.env.JWT_REFRESH_SECRET ?? 'refresh_secret',
        ) as UserPayload;
        req.user = { ...payload, tokenType: 'refresh' };
        return true;
      }

      throw new UnauthorizedException('No token provided');
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
