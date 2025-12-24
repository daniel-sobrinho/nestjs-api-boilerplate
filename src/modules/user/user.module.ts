import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { PrismaProvider } from 'src/shared/providers/prisma.provider';
import { UserService } from './user.service';

@Module({
  imports: [],
  controllers: [UserController],
  providers: [PrismaProvider, UserService],
})
export class UserModule {}
