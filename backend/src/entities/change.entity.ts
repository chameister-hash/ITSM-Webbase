import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';

@Entity('changes')
@Index(['service', 'site', 'status'])
@Index(['planStart', 'planEnd'])
@Index(['createdAt'])
export class Change {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'crq_id', unique: true })
  crqId: string;

  @Column({ name: 'title_en' })
  titleEn: string;

  @Column({ name: 'title_th', nullable: true })
  titleTh: string;

  @Column({ type: 'text', nullable: true })
  objective: string;

  @Column()
  service: string;

  @Column({ type: 'simple-array', nullable: true })
  sites: string[];

  @Column({ name: 'change_type' })
  changeType: string; // Standard, Normal, Emergency

  @Column({ name: 'risk_level' })
  riskLevel: string; // Low, Medium, High, Very High

  @Column()
  status: string; // Planned, Implementing, Completed, Failed, Rolled back, Cancelled

  @Column({ name: 'plan_start', type: 'timestamp' })
  planStart: Date;

  @Column({ name: 'plan_end', type: 'timestamp' })
  planEnd: Date;

  @Column({ nullable: true })
  owner: string;

  @Column({ nullable: true })
  team: string;

  @Column({ name: 'cab_status', nullable: true })
  cabStatus: string; // Approved, Rejected, Pending

  @Column({ name: 'impact_class', nullable: true })
  impactClass: string; // No impact, Degraded, Outage

  @Column({ name: 'rollback_plan', type: 'text', nullable: true })
  rollbackPlan: string;

  @Column({ type: 'text', nullable: true })
  references: string;

  @Column({ default: 'manual' })
  source: string; // manual, bmc-helix, csv-import

  @Column({ type: 'simple-array', nullable: true })
  tags: string[]; // Auto-tagged keywords

  @Column({ name: 'affected_cis', type: 'simple-array', nullable: true })
  affectedCis: string[];

  @Column({ name: 'has_freeze_conflict', default: false })
  hasFreezeConflict: boolean;

  @Column({ name: 'freeze_exception', default: false })
  freezeException: boolean;

  @Column({ name: 'is_peak_hour', default: false })
  isPeakHour: boolean;

  @Column({ name: 'impact_score', type: 'decimal', nullable: true })
  impactScore: number;

  @Column({ name: 'success_flag', nullable: true })
  successFlag: boolean;

  @Column({ name: 'backout_flag', default: false })
  backoutFlag: boolean;

  @Column({ name: 'downtime_minutes', type: 'integer', nullable: true })
  downtimeMinutes: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
