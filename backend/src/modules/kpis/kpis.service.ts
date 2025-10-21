import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import * as moment from 'moment-timezone';
import { Change } from '../../entities/change.entity';
import { ChangeKpi } from '../../entities/change-kpi.entity';
import { Incident } from '../../entities/incident.entity';

@Injectable()
export class KpisService {
  constructor(
    @InjectRepository(Change)
    private changeRepository: Repository<Change>,
    @InjectRepository(ChangeKpi)
    private kpiRepository: Repository<ChangeKpi>,
    @InjectRepository(Incident)
    private incidentRepository: Repository<Incident>,
  ) {}

  async getCurrentKpis(): Promise<any> {
    const now = moment().tz('Asia/Bangkok');
    const monthStart = now.clone().startOf('month').toDate();
    const monthEnd = now.clone().endOf('month').toDate();

    const changes = await this.changeRepository.find({
      where: {
        planStart: Between(monthStart, monthEnd),
      },
    });

    const totalChanges = changes.length;
    const completedChanges = changes.filter(c => c.status === 'Completed');
    const failedChanges = changes.filter(c => c.status === 'Failed');
    const backedOutChanges = changes.filter(c => c.backoutFlag);
    const emergencyChanges = changes.filter(c => c.changeType === 'Emergency');

    const successRate = totalChanges > 0 ? (completedChanges.length / totalChanges) * 100 : 0;
    const failedPct = totalChanges > 0 ? (failedChanges.length / totalChanges) * 100 : 0;
    const backoutPct = totalChanges > 0 ? (backedOutChanges.length / totalChanges) * 100 : 0;
    const emergencyPct = totalChanges > 0 ? (emergencyChanges.length / totalChanges) * 100 : 0;

    const unplannedDowntime = changes.reduce((sum, c) => sum + (c.downtimeMinutes || 0), 0);

    const changesCausingIncidents = await this.incidentRepository.count({
      where: { causedByChange: true },
    });

    const cabPending = await this.changeRepository.count({
      where: { cabStatus: 'Pending' },
    });

    const freezeViolations = await this.changeRepository.count({
      where: { hasFreezeConflict: true, freezeException: false },
    });

    return {
      successRate: parseFloat(successRate.toFixed(2)),
      failedPct: parseFloat(failedPct.toFixed(2)),
      backoutPct: parseFloat(backoutPct.toFixed(2)),
      emergencyPct: parseFloat(emergencyPct.toFixed(2)),
      changesCausingIncidents,
      unplannedDowntime,
      cabPending,
      freezeCompliance: freezeViolations,
      totalChanges,
    };
  }

  async getKpisByPeriod(period: string, filters?: any): Promise<any[]> {
    const groupBy = period === 'daily' ? 'day' : period === 'weekly' ? 'week' : 'month';

    // Simplified for demo - in production, use proper SQL grouping
    return this.kpiRepository.find({
      order: { month: 'DESC' },
      take: 12,
    });
  }

  async getKpiBreakdown(dimension: string): Promise<any[]> {
    const changes = await this.changeRepository.find();

    const groupField = dimension === 'service' ? 'service' :
                       dimension === 'site' ? 'sites' :
                       dimension === 'type' ? 'changeType' :
                       dimension === 'risk' ? 'riskLevel' : 'service';

    const grouped = changes.reduce((acc, change) => {
      const key = change[groupField] || 'Unknown';
      if (!acc[key]) {
        acc[key] = { total: 0, success: 0, failed: 0 };
      }
      acc[key].total++;
      if (change.status === 'Completed') acc[key].success++;
      if (change.status === 'Failed') acc[key].failed++;
      return acc;
    }, {});

    return Object.entries(grouped).map(([key, stats]: [string, any]) => ({
      name: key,
      ...stats,
      successRate: stats.total > 0 ? (stats.success / stats.total) * 100 : 0,
    }));
  }
}
