import { UsersCreateInput } from 'generated/prisma/models';
export class CreateUserDto implements UsersCreateInput {
  email: string;
  name: string;
}
