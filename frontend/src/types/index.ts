export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
  preferredLanguage: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Record<string, boolean>;
}

export interface Change {
  id: string;
  crqId: string;
  titleEn: string;
  titleTh?: string;
  objective?: string;
  service: string;
  sites?: string[];
  changeType: string;
  riskLevel: string;
  status: string;
  planStart: Date;
  planEnd: Date;
  owner?: string;
  team?: string;
  cabStatus?: string;
  impactClass?: string;
  rollbackPlan?: string;
  references?: string;
  tags?: string[];
  affectedCis?: string[];
  hasFreezeConflict: boolean;
  freezeException: boolean;
  isPeakHour: boolean;
  impactScore?: number;
  successFlag?: boolean;
  backoutFlag: boolean;
  downtimeMinutes?: number;
}

export interface KPI {
  successRate: number;
  failedPct: number;
  backoutPct: number;
  emergencyPct: number;
  changesCausingIncidents: number;
  unplannedDowntime: number;
  cabPending: number;
  freezeCompliance: number;
  totalChanges: number;
}

export interface Incident {
  id: string;
  incidentId: string;
  crqId?: string;
  severity: string;
  durationMin?: number;
  causedByChange: boolean;
  summary?: string;
  rcaLink?: string;
  occurredAt?: Date;
}

export interface FreezeWindow {
  id: string;
  name: string;
  start: Date;
  end: Date;
  scopeTags?: string[];
  description?: string;
  active: boolean;
}

export interface CostAllocation {
  id: string;
  site: string;
  service: string;
  percentInt: number;
  effectiveDate?: Date;
}
