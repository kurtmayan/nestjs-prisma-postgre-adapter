import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import type { UsersCreateInput } from 'generated/prisma/models';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}
  create(createUserDto: UsersCreateInput) {
    return this.prisma.users.create({ data: createUserDto });
  }

  findAll() {
    return this.prisma.users.findMany();
  }

  findOne(id: string) {
    return this.prisma.users.findFirst({ where: { id } });
  }

  async update(id: string, updateUserDto: UsersCreateInput) {
    const lookUpUser = await this.prisma.users.findFirst({ where: { id } });
    if (!lookUpUser) throw new NotFoundException('User Not Found');
    return await this.prisma.users.update({
      data: updateUserDto,
      where: { id },
    });
  }

  async remove(id: string) {
    const lookUpUser = await this.prisma.users.findFirst({ where: { id } });
    if (!lookUpUser) throw new NotFoundException('User Not Found');
    return await this.prisma.users.delete({ where: { id } });
  }
}
