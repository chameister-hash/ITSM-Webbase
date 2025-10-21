import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Change } from '../../entities/change.entity';
import { ChangeKpi } from '../../entities/change-kpi.entity';
import { Incident } from '../../entities/incident.entity';
import { KpisService } from './kpis.service';
import { KpisController } from './kpis.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Change, ChangeKpi, Incident])],
  providers: [KpisService],
  controllers: [KpisController],
  exports: [KpisService],
})
export class KpisModule {}
