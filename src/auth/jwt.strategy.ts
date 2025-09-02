import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface JwtPayload {
  sub: number;
  username: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get('JWT_SECRET') || 'fallback-secret',
    });
    console.log(
      '🔐 JWT Strategy initialized with secret:',
      this.configService.get('JWT_SECRET') ? 'SET' : 'FALLBACK',
    );
  }

  validate(payload: JwtPayload) {
    console.log('🔍 JWT Payload received:', payload);
    const user = { userId: payload.sub, username: payload.username };
    console.log('✅ JWT User validated:', user);
    return user;
  }
}
