import { Module } from '@nestjs/common';
import { UserModule } from 'src/modules/user/user.module';
import { PrismaProvider } from 'src/shared/providers/prisma.provider';

@Module({
  imports: [UserModule],
  controllers: [],
  providers: [PrismaProvider],
})
export class AppModule {}
