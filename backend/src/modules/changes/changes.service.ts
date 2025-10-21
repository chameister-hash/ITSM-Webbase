import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, In, Like } from 'typeorm';
import * as moment from 'moment-timezone';
import { Change } from '../../entities/change.entity';
import { FreezeWindow } from '../../entities/freeze-window.entity';
import { Incident } from '../../entities/incident.entity';
import { SmartTaggingService } from './smart-tagging.service';

@Injectable()
export class ChangesService {
  constructor(
    @InjectRepository(Change)
    private changeRepository: Repository<Change>,
    @InjectRepository(FreezeWindow)
    private freezeRepository: Repository<FreezeWindow>,
    @InjectRepository(Incident)
    private incidentRepository: Repository<Incident>,
    private smartTaggingService: SmartTaggingService,
  ) {}

  async findAll(filters?: any, pagination?: any): Promise<{ data: Change[]; total: number }> {
    const where: any = {};

    if (filters?.service) {
      where.service = In(Array.isArray(filters.service) ? filters.service : [filters.service]);
    }

    if (filters?.sites) {
      where.sites = Like(`%${filters.sites}%`);
    }

    if (filters?.changeType) {
      where.changeType = In(Array.isArray(filters.changeType) ? filters.changeType : [filters.changeType]);
    }

    if (filters?.riskLevel) {
      where.riskLevel = In(Array.isArray(filters.riskLevel) ? filters.riskLevel : [filters.riskLevel]);
    }

    if (filters?.status) {
      where.status = In(Array.isArray(filters.status) ? filters.status : [filters.status]);
    }

    if (filters?.impactClass) {
      where.impactClass = filters.impactClass;
    }

    if (filters?.hasFreezeConflict !== undefined) {
      where.hasFreezeConflict = filters.hasFreezeConflict;
    }

    if (filters?.dateFrom && filters?.dateTo) {
      where.planStart = Between(new Date(filters.dateFrom), new Date(filters.dateTo));
    }

    const page = pagination?.page || 1;
    const limit = pagination?.limit || 20;
    const skip = (page - 1) * limit;

    const [data, total] = await this.changeRepository.findAndCount({
      where,
      take: limit,
      skip,
      order: { createdAt: 'DESC' },
    });

    return { data, total };
  }

  async findOne(id: string): Promise<Change> {
    return this.changeRepository.findOne({ where: { id } });
  }

  async findByCrqId(crqId: string): Promise<Change> {
    return this.changeRepository.findOne({ where: { crqId } });
  }

  async search(query: string): Promise<Change[]> {
    return this.changeRepository
      .createQueryBuilder('change')
      .where('change.crqId ILIKE :query', { query: `%${query}%` })
      .orWhere('change.titleEn ILIKE :query', { query: `%${query}%` })
      .orWhere('change.titleTh ILIKE :query', { query: `%${query}%` })
      .orWhere('change.owner ILIKE :query', { query: `%${query}%` })
      .limit(20)
      .getMany();
  }

  async create(createDto: Partial<Change>): Promise<Change> {
    // Auto-tagging
    const tags = this.smartTaggingService.extractTags(createDto.titleEn, createDto.objective);

    // Freeze conflict detection
    const hasFreezeConflict = await this.detectFreezeConflict(
      createDto.planStart,
      createDto.planEnd,
      createDto.service,
    );

    // Peak hour detection
    const isPeakHour = this.detectPeakHour(createDto.planStart, createDto.planEnd);

    // Impact score calculation
    const impactScore = this.calculateImpactScore(
      createDto.riskLevel,
      createDto.impactClass,
      isPeakHour,
    );

    const change = this.changeRepository.create({
      ...createDto,
      tags,
      hasFreezeConflict,
      isPeakHour,
      impactScore,
    });

    return this.changeRepository.save(change);
  }

  async update(id: string, updateDto: Partial<Change>): Promise<Change> {
    // Re-run smart logic if critical fields changed
    if (updateDto.planStart || updateDto.planEnd || updateDto.titleEn) {
      const existing = await this.findOne(id);

      if (updateDto.titleEn || updateDto.objective) {
        updateDto.tags = this.smartTaggingService.extractTags(
          updateDto.titleEn || existing.titleEn,
          updateDto.objective || existing.objective,
        );
      }

      if (updateDto.planStart || updateDto.planEnd) {
        updateDto.hasFreezeConflict = await this.detectFreezeConflict(
          updateDto.planStart || existing.planStart,
          updateDto.planEnd || existing.planEnd,
          updateDto.service || existing.service,
        );

        updateDto.isPeakHour = this.detectPeakHour(
          updateDto.planStart || existing.planStart,
          updateDto.planEnd || existing.planEnd,
        );
      }

      updateDto.impactScore = this.calculateImpactScore(
        updateDto.riskLevel || existing.riskLevel,
        updateDto.impactClass || existing.impactClass,
        updateDto.isPeakHour !== undefined ? updateDto.isPeakHour : existing.isPeakHour,
      );
    }

    await this.changeRepository.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.changeRepository.delete(id);
  }

  async getChangeOfTheDay(): Promise<Change> {
    const today = moment().tz('Asia/Bangkok').startOf('day').toDate();
    const tomorrow = moment().tz('Asia/Bangkok').endOf('day').toDate();

    const changes = await this.changeRepository.find({
      where: {
        planStart: Between(today, tomorrow),
        status: In(['Planned', 'Implementing']),
      },
      order: { impactScore: 'DESC' },
      take: 1,
    });

    return changes[0] || null;
  }

  async getLinkedIncidents(changeId: string): Promise<Incident[]> {
    const change = await this.findOne(changeId);
    if (!change) return [];

    return this.incidentRepository.find({
      where: { crqId: change.crqId },
    });
  }

  private async detectFreezeConflict(
    planStart: Date,
    planEnd: Date,
    service: string,
  ): Promise<boolean> {
    const freezeWindows = await this.freezeRepository.find({
      where: { active: true },
    });

    for (const freeze of freezeWindows) {
      const hasTimeOverlap =
        planStart <= freeze.end && planEnd >= freeze.start;

      const hasScopeMatch =
        !freeze.scopeTags ||
        freeze.scopeTags.length === 0 ||
        freeze.scopeTags.includes(service);

      if (hasTimeOverlap && hasScopeMatch) {
        return true;
      }
    }

    return false;
  }

  private detectPeakHour(planStart: Date, planEnd: Date): boolean {
    const peakHours = [
      { start: 9, end: 12 }, // 9 AM - 12 PM
      { start: 14, end: 17 }, // 2 PM - 5 PM
    ];

    const startHour = moment(planStart).tz('Asia/Bangkok').hour();
    const endHour = moment(planEnd).tz('Asia/Bangkok').hour();

    return peakHours.some(
      (peak) =>
        (startHour >= peak.start && startHour < peak.end) ||
        (endHour >= peak.start && endHour < peak.end),
    );
  }

  private calculateImpactScore(
    riskLevel: string,
    impactClass: string,
    isPeakHour: boolean,
  ): number {
    const riskScores = { 'Low': 1, 'Medium': 2, 'High': 3, 'Very High': 4 };
    const impactScores = { 'No impact': 1, 'Degraded': 2, 'Outage': 3 };

    const riskScore = riskScores[riskLevel] || 1;
    const impactScore = impactScores[impactClass] || 1;
    const peakMultiplier = isPeakHour ? 1.5 : 1;

    return riskScore * impactScore * peakMultiplier;
  }
}
