import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as ExcelJS from 'exceljs';
import { Change } from '../../entities/change.entity';
import { ChangeKpi } from '../../entities/change-kpi.entity';

@Injectable()
export class ExportService {
  constructor(
    @InjectRepository(Change)
    private changeRepository: Repository<Change>,
    @InjectRepository(ChangeKpi)
    private kpiRepository: Repository<ChangeKpi>,
  ) {}

  async exportChangesToExcel(filters?: any): Promise<Buffer> {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Changes');

    worksheet.columns = [
      { header: 'CRQ ID', key: 'crqId', width: 15 },
      { header: 'Title', key: 'titleEn', width: 40 },
      { header: 'Service', key: 'service', width: 20 },
      { header: 'Site(s)', key: 'sites', width: 15 },
      { header: 'Type', key: 'changeType', width: 12 },
      { header: 'Risk', key: 'riskLevel', width: 12 },
      { header: 'Status', key: 'status', width: 12 },
      { header: 'Plan Start', key: 'planStart', width: 18 },
      { header: 'Plan End', key: 'planEnd', width: 18 },
      { header: 'Owner', key: 'owner', width: 20 },
      { header: 'Impact Class', key: 'impactClass', width: 15 },
    ];

    const changes = await this.changeRepository.find();

    changes.forEach(change => {
      worksheet.addRow({
        crqId: change.crqId,
        titleEn: change.titleEn,
        service: change.service,
        sites: change.sites?.join(', '),
        changeType: change.changeType,
        riskLevel: change.riskLevel,
        status: change.status,
        planStart: change.planStart,
        planEnd: change.planEnd,
        owner: change.owner,
        impactClass: change.impactClass,
      });
    });

    // Style header row
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF4A90E2' },
    };

    return await workbook.xlsx.writeBuffer() as Buffer;
  }

  async exportKpisToExcel(): Promise<Buffer> {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('KPIs');

    worksheet.columns = [
      { header: 'Month', key: 'month', width: 12 },
      { header: 'Service', key: 'service', width: 25 },
      { header: 'Site', key: 'site', width: 12 },
      { header: 'Total Changes', key: 'totalChanges', width: 15 },
      { header: 'Success Rate %', key: 'successRate', width: 15 },
      { header: 'Failed %', key: 'failedPct', width: 12 },
      { header: 'Backout %', key: 'backoutPct', width: 12 },
      { header: 'Emergency %', key: 'emergencyPct', width: 15 },
      { header: 'Downtime (min)', key: 'unplannedDowntimeMin', width: 15 },
      { header: 'Incidents Caused', key: 'changesCausingIncidents', width: 18 },
    ];

    const kpis = await this.kpiRepository.find({ order: { month: 'DESC' } });

    kpis.forEach(kpi => {
      worksheet.addRow(kpi);
    });

    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF4CAF50' },
    };

    return await workbook.xlsx.writeBuffer() as Buffer;
  }
}
