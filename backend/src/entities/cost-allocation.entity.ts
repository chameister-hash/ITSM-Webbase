import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('cost_allocations')
export class CostAllocation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  site: string;

  @Column()
  service: string;

  @Column({ name: 'percent_int', type: 'integer' })
  percentInt: number; // Must sum to 100 across all services for a site

  @Column({ type: 'date', nullable: true })
  effectiveDate: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
