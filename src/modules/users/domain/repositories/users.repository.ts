import { UserRole } from '../entities/user-role.enum';
import { UserEntity } from '../entities/user.entity';

export const USERS_REPOSITORY = Symbol('USERS_REPOSITORY');

export type CreateUserData = {
  email: string;
  name: string;
  passwordHash: string;
  role?: UserRole;
};

export interface UsersRepository {
  create(data: CreateUserData): Promise<UserEntity>;
  findAll(): Promise<UserEntity[]>;
  findByEmail(email: string): Promise<UserEntity | null>;
  findById(id: string): Promise<UserEntity | null>;
  updateRefreshToken(
    userId: string,
    refreshTokenHash: string | null,
  ): Promise<void>;
}
