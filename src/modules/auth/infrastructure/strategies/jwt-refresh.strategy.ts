import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from '../../domain/entities/jwt-payload.entity';

export type RefreshJwtPayload = JwtPayload & {
  refreshToken: string;
};

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      passReqToCallback: true,
      secretOrKey: configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
    });
  }

  validate(request: Request, payload: JwtPayload): RefreshJwtPayload {
    const refreshToken = ExtractJwt.fromAuthHeaderAsBearerToken()(request);
    return {
      ...payload,
      refreshToken: refreshToken ?? '',
    };
  }
}
