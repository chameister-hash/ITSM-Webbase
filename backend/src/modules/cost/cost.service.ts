import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CostAllocation } from '../../entities/cost-allocation.entity';

@Injectable()
export class CostService {
  constructor(
    @InjectRepository(CostAllocation)
    private costRepository: Repository<CostAllocation>,
  ) {}

  async findAll(): Promise<CostAllocation[]> {
    return this.costRepository.find({ order: { site: 'ASC', service: 'ASC' } });
  }

  async findBySite(site: string): Promise<CostAllocation[]> {
    return this.costRepository.find({ where: { site }, order: { service: 'ASC' } });
  }

  async create(createDto: Partial<CostAllocation>): Promise<CostAllocation> {
    await this.validateAllocation(createDto.site, createDto.percentInt);

    const allocation = this.costRepository.create(createDto);
    return this.costRepository.save(allocation);
  }

  async update(id: string, updateDto: Partial<CostAllocation>): Promise<CostAllocation> {
    const existing = await this.costRepository.findOne({ where: { id } });
    if (!existing) {
      throw new BadRequestException('Cost allocation not found');
    }

    await this.validateAllocation(
      updateDto.site || existing.site,
      updateDto.percentInt || existing.percentInt,
      id,
    );

    await this.costRepository.update(id, updateDto);
    return this.costRepository.findOne({ where: { id } });
  }

  async validateAllocation(site: string, newPercent: number, excludeId?: string): Promise<void> {
    const allocations = await this.costRepository.find({ where: { site } });

    const total = allocations
      .filter(a => a.id !== excludeId)
      .reduce((sum, a) => sum + a.percentInt, 0) + newPercent;

    if (total > 100) {
      throw new BadRequestException(`Total allocation for ${site} exceeds 100% (current: ${total}%)`);
    }
  }

  async getSiteSummary(site: string): Promise<any> {
    const allocations = await this.findBySite(site);
    const total = allocations.reduce((sum, a) => sum + a.percentInt, 0);
    const gap = 100 - total;

    return {
      site,
      allocations,
      total,
      gap,
      isValid: total === 100,
    };
  }
}
