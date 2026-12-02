import { Module } from '@nestjs/common';
import { IcecreamService } from './icecream.service.js';
import { IcecreamController } from './icecream.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [IcecreamController],
  providers: [IcecreamService],
})
export class IcecreamModule {}
