import { Injectable } from '@nestjs/common';
import { PrismaProvider } from 'src/shared/providers/prisma.provider';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaProvider) {}

  async getUsers() {
    return this.prisma.user.findMany();
  }
}
