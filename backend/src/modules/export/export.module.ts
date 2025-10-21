import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Change } from '../../entities/change.entity';
import { ChangeKpi } from '../../entities/change-kpi.entity';
import { ExportService } from './export.service';
import { ExportController } from './export.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Change, ChangeKpi])],
  providers: [ExportService],
  controllers: [ExportController],
})
export class ExportModule {}
