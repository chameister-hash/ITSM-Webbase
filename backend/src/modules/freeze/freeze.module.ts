import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FreezeWindow } from '../../entities/freeze-window.entity';
import { FreezeService } from './freeze.service';
import { FreezeController } from './freeze.controller';

@Module({
  imports: [TypeOrmModule.forFeature([FreezeWindow])],
  providers: [FreezeService],
  controllers: [FreezeController],
})
export class FreezeModule {}
