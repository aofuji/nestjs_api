import { Role, User } from '@prisma/client';
import { UserRole } from '../../domain/entities/user-role.enum';
import { UserEntity } from '../../domain/entities/user.entity';

export class UserMapper {
  static toDomain(user: User): UserEntity {
    return new UserEntity({
      id: user.id,
      email: user.email,
      name: user.name,
      passwordHash: user.passwordHash,
      role: user.role as UserRole,
      refreshTokenHash: user.refreshTokenHash,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }

  static toPersistenceRole(role?: UserRole): Role | undefined {
    return role;
  }
}
