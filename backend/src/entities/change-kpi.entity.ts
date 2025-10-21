import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';

@Entity('change_kpis_monthly')
@Index(['month', 'service', 'site'])
export class ChangeKpi {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'date' })
  month: Date;

  @Column()
  service: string;

  @Column({ nullable: true })
  site: string;

  @Column({ name: 'total_changes', type: 'integer', default: 0 })
  totalChanges: number;

  @Column({ name: 'success_rate', type: 'decimal', nullable: true })
  successRate: number;

  @Column({ name: 'failed_pct', type: 'decimal', nullable: true })
  failedPct: number;

  @Column({ name: 'backout_pct', type: 'decimal', nullable: true })
  backoutPct: number;

  @Column({ name: 'emergency_pct', type: 'decimal', nullable: true })
  emergencyPct: number;

  @Column({ name: 'unplanned_downtime_min', type: 'integer', nullable: true })
  unplannedDowntimeMin: number;

  @Column({ name: 'changes_causing_incidents', type: 'integer', default: 0 })
  changesCausingIncidents: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
