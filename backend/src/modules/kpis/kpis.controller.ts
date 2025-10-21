import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { KpisService } from './kpis.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('KPIs')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('kpis')
export class KpisController {
  constructor(private kpisService: KpisService) {}

  @Get('current')
  @ApiOperation({ summary: 'Get current month KPIs' })
  getCurrentKpis() {
    return this.kpisService.getCurrentKpis();
  }

  @Get('period')
  @ApiOperation({ summary: 'Get KPIs by period (daily/weekly/monthly)' })
  getKpisByPeriod(@Query('period') period: string, @Query() filters: any) {
    return this.kpisService.getKpisByPeriod(period, filters);
  }

  @Get('breakdown')
  @ApiOperation({ summary: 'Get KPI breakdown by dimension (service/site/type/risk)' })
  getKpiBreakdown(@Query('dimension') dimension: string) {
    return this.kpisService.getKpiBreakdown(dimension);
  }
}
