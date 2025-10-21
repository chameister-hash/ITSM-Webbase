import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CostAllocation } from '../../entities/cost-allocation.entity';
import { CostService } from './cost.service';
import { CostController } from './cost.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CostAllocation])],
  providers: [CostService],
  controllers: [CostController],
})
export class CostModule {}
