import { UserRole } from '../../../users/domain/entities/user-role.enum';

export type JwtPayload = {
  sub: string;
  email: string;
  role: UserRole;
};
