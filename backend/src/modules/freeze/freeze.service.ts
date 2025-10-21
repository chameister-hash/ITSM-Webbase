import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FreezeWindow } from '../../entities/freeze-window.entity';

@Injectable()
export class FreezeService {
  constructor(
    @InjectRepository(FreezeWindow)
    private freezeRepository: Repository<FreezeWindow>,
  ) {}

  async findAll(): Promise<FreezeWindow[]> {
    return this.freezeRepository.find({ order: { start: 'ASC' } });
  }

  async findActive(): Promise<FreezeWindow[]> {
    return this.freezeRepository.find({ where: { active: true }, order: { start: 'ASC' } });
  }

  async create(createDto: Partial<FreezeWindow>): Promise<FreezeWindow> {
    const freeze = this.freezeRepository.create(createDto);
    return this.freezeRepository.save(freeze);
  }

  async update(id: string, updateDto: Partial<FreezeWindow>): Promise<FreezeWindow> {
    await this.freezeRepository.update(id, updateDto);
    return this.freezeRepository.findOne({ where: { id } });
  }

  async remove(id: string): Promise<void> {
    await this.freezeRepository.delete(id);
  }
}
