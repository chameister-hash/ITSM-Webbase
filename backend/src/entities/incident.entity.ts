import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';

@Entity('incidents')
@Index(['crqId'])
export class Incident {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'incident_id', unique: true })
  incidentId: string;

  @Column({ name: 'crq_id', nullable: true })
  crqId: string;

  @Column()
  severity: string;

  @Column({ name: 'duration_min', type: 'integer', nullable: true })
  durationMin: number;

  @Column({ name: 'caused_by_change', default: false })
  causedByChange: boolean;

  @Column({ type: 'text', nullable: true })
  summary: string;

  @Column({ name: 'rca_link', nullable: true })
  rcaLink: string;

  @Column({ name: 'occurred_at', type: 'timestamp', nullable: true })
  occurredAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
