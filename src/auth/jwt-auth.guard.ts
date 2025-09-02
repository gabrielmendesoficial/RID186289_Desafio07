import {
  Injectable,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { AuthGuard } from '@nestjs/passport';

interface AuthError {
  message?: string;
}

interface AuthInfo {
  message?: string;
}

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    console.log('🛡️ JWT Auth Guard activated');
    const request: Request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.headers.authorization;
    console.log('📤 Authorization header:', authHeader ? 'Present' : 'Missing');

    return super.canActivate(context);
  }

  handleRequest(err: AuthError | null, user: any, info: AuthInfo | null): any {
    console.log('🔐 JWT Guard - Error:', err);
    console.log('👤 JWT Guard - User:', user);
    console.log('ℹ️ JWT Guard - Info:', info);

    if (err || !user) {
      const errorMessage = err?.message || info?.message || 'No user';
      console.log('❌ JWT Guard - Unauthorized:', errorMessage);

      const unauthorizedMessage =
        err?.message || info?.message || 'Access token is missing or invalid';
      throw new UnauthorizedException(unauthorizedMessage);
    }

    console.log('✅ JWT Guard - User authorized:', user);
    return user;
  }
}
