import 'dotenv/config';
import { Injectable } from '@nestjs/common';
import { PrismaClient } from 'generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    const adapter = new PrismaPg({
      // url: 'postgresql://postgres:mayan@127.0.0.1:5432/nestjs',
      host: 'localhost',
      user: 'postgres',
      database: 'nestjs',
      port: 5432,
      password: 'mayan',
    });
    super({ adapter });
  }
}
