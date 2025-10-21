import { Controller, Get, Query, Res, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { Response } from 'express';
import { ExportService } from './export.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Export')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('export')
export class ExportController {
  constructor(private exportService: ExportService) {}

  @Get('changes/excel')
  @ApiOperation({ summary: 'Export changes to Excel' })
  async exportChangesExcel(@Query() filters: any, @Res() res: Response) {
    const buffer = await this.exportService.exportChangesToExcel(filters);

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=changes-export.xlsx');

    res.send(buffer);
  }

  @Get('kpis/excel')
  @ApiOperation({ summary: 'Export KPIs to Excel' })
  async exportKpisExcel(@Res() res: Response) {
    const buffer = await this.exportService.exportKpisToExcel();

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=kpis-export.xlsx');

    res.send(buffer);
  }
}
