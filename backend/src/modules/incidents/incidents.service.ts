import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Incident } from '../../entities/incident.entity';

@Injectable()
export class IncidentsService {
  constructor(
    @InjectRepository(Incident)
    private incidentRepository: Repository<Incident>,
  ) {}

  async findAll(): Promise<Incident[]> {
    return this.incidentRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Incident> {
    return this.incidentRepository.findOne({ where: { id } });
  }

  async create(createDto: Partial<Incident>): Promise<Incident> {
    const incident = this.incidentRepository.create(createDto);
    return this.incidentRepository.save(incident);
  }
}
