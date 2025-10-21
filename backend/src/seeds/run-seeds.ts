import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as moment from 'moment-timezone';
import dataSource from '../config/typeorm.config';
import { Role } from '../entities/role.entity';
import { User } from '../entities/user.entity';
import { Change } from '../entities/change.entity';
import { ChangeKpi } from '../entities/change-kpi.entity';
import { Incident } from '../entities/incident.entity';
import { FreezeWindow } from '../entities/freeze-window.entity';
import { CostAllocation } from '../entities/cost-allocation.entity';

async function runSeeds() {
  let connection: DataSource;

  try {
    connection = await dataSource.initialize();
    console.log('✅ Database connection established');

    await seedRoles(connection);
    await seedUsers(connection);
    await seedFreezeWindows(connection);
    await seedCostAllocations(connection);
    await seedChanges(connection);
    await seedIncidents(connection);
    await seedKpis(connection);

    console.log('✅ All seeds completed successfully!');
  } catch (error) {
    console.error('❌ Error running seeds:', error);
  } finally {
    if (connection?.isInitialized) {
      await connection.destroy();
    }
  }
}

async function seedRoles(connection: DataSource) {
  const roleRepository = connection.getRepository(Role);

  const roles = [
    {
      name: 'Admin',
      description: 'Full system access with administrative privileges',
      permissions: { all: true },
    },
    {
      name: 'Manager',
      description: 'Can manage changes, view analytics, and export data',
      permissions: { create: true, update: true, delete: true, export: true },
    },
    {
      name: 'Reporter',
      description: 'Can create and update changes',
      permissions: { create: true, update: true, export: true },
    },
    {
      name: 'Viewer',
      description: 'Read-only access to changes and analytics',
      permissions: { read: true },
    },
    {
      name: 'Auditor',
      description: 'Read-only full history access for compliance',
      permissions: { read: true, audit: true },
    },
  ];

  for (const roleData of roles) {
    const existing = await roleRepository.findOne({ where: { name: roleData.name } });
    if (!existing) {
      await roleRepository.save(roleRepository.create(roleData));
      console.log(`✓ Created role: ${roleData.name}`);
    }
  }
}

async function seedUsers(connection: DataSource) {
  const userRepository = connection.getRepository(User);
  const roleRepository = connection.getRepository(Role);

  const users = [
    { email: 'admin@changeverse.local', firstName: 'Admin', lastName: 'User', role: 'Admin', password: 'Admin123!' },
    { email: 'manager@changeverse.local', firstName: 'Manager', lastName: 'User', role: 'Manager', password: 'Manager123!' },
    { email: 'reporter@changeverse.local', firstName: 'Reporter', lastName: 'User', role: 'Reporter', password: 'Reporter123!' },
    { email: 'viewer@changeverse.local', firstName: 'Viewer', lastName: 'User', role: 'Viewer', password: 'Viewer123!' },
  ];

  for (const userData of users) {
    const existing = await userRepository.findOne({ where: { email: userData.email } });
    if (!existing) {
      const role = await roleRepository.findOne({ where: { name: userData.role } });
      const hashedPassword = await bcrypt.hash(userData.password, 10);

      await userRepository.save(userRepository.create({
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        password: hashedPassword,
        roleId: role.id,
        preferredLanguage: 'en',
      }));
      console.log(`✓ Created user: ${userData.email}`);
    }
  }
}

async function seedFreezeWindows(connection: DataSource) {
  const freezeRepository = connection.getRepository(FreezeWindow);

  const freezeWindows = [
    {
      name: 'Year-End Freeze 2024',
      start: moment.tz('2024-12-25', 'Asia/Bangkok').toDate(),
      end: moment.tz('2025-01-05', 'Asia/Bangkok').toDate(),
      scopeTags: [],
      description: 'Annual year-end change freeze',
      active: true,
    },
    {
      name: 'Payment System Freeze - Q1',
      start: moment.tz('2025-03-28', 'Asia/Bangkok').toDate(),
      end: moment.tz('2025-04-03', 'Asia/Bangkok').toDate(),
      scopeTags: ['PromptPay', 'ATM Switching', 'Local Switching'],
      description: 'Payment system quarterly maintenance freeze',
      active: true,
    },
  ];

  for (const freeze of freezeWindows) {
    await freezeRepository.save(freezeRepository.create(freeze));
  }
  console.log(`✓ Created ${freezeWindows.length} freeze windows`);
}

async function seedCostAllocations(connection: DataSource) {
  const costRepository = connection.getRepository(CostAllocation);

  const sites = ['CWT', 'BBT', 'SNT', 'RAMA3'];
  const services = ['PromptPay', 'ATM Switching', 'Network', 'Storage', 'ESXi'];
  const allocations = [25, 20, 20, 20, 15];

  for (const site of sites) {
    for (let i = 0; i < services.length; i++) {
      await costRepository.save(costRepository.create({
        site,
        service: services[i],
        percentInt: allocations[i],
      }));
    }
  }
  console.log(`✓ Created cost allocations for ${sites.length} sites`);
}

async function seedChanges(connection: DataSource) {
  const changeRepository = connection.getRepository(Change);

  const services = [
    'PromptPay (ISO8583)', 'PromptPay (ISO20022)', 'CFR', 'NSW', 'ICS',
    'Bulk Payment', 'APN', 'ATM Switching', 'Local Switching', 'PromptBiz',
    'Network', 'Firewall', 'F5/WAF', 'Storage', 'Exadata', 'ESXi', 'OpenShift',
  ];

  const sites = ['CWT', 'BBT', 'SNT', 'RAMA3'];
  const types = ['Standard', 'Normal', 'Emergency'];
  const risks = ['Low', 'Medium', 'High', 'Very High'];
  const statuses = ['Planned', 'Implementing', 'Completed', 'Failed', 'Rolled back', 'Cancelled'];
  const impacts = ['No impact', 'Degraded', 'Outage'];
  const owners = ['John Smith', 'Jane Doe', 'Bob Johnson', 'Alice Williams', 'Charlie Brown'];

  const changeTitles = [
    { en: 'PromptPay ISO20022 version upgrade', th: 'อัพเกรดเวอร์ชัน PromptPay ISO20022' },
    { en: 'Firewall rule update for ATM network', th: 'อัปเดตกฎ Firewall สำหรับเครือข่าย ATM' },
    { en: 'Exadata database patch deployment', th: 'ติดตั้ง Patch ฐานข้อมูล Exadata' },
    { en: 'F5 WAF security policy update', th: 'อัปเดต Security Policy F5 WAF' },
    { en: 'OPC 4.16 cluster upgrade', th: 'อัพเกรด OPC 4.16 cluster' },
    { en: 'Network switch firmware update', th: 'อัปเดต Firmware Network Switch' },
    { en: 'Storage capacity expansion', th: 'ขยาย Storage Capacity' },
    { en: 'ATM Switching system maintenance', th: 'บำรุงรักษาระบบ ATM Switching' },
    { en: 'PromptBiz API endpoint migration', th: 'ย้าย API endpoint PromptBiz' },
    { en: 'ESXi host patch installation', th: 'ติดตั้ง Patch ESXi Host' },
    { en: 'DR failover test', th: 'ทดสอบ DR Failover' },
    { en: 'Database rollback for CFR system', th: 'Rollback ฐานข้อมูลระบบ CFR' },
    { en: 'Security patch for Local Switching', th: 'Security Patch ระบบ Local Switching' },
    { en: 'Configuration change for ICS', th: 'เปลี่ยน Configuration ระบบ ICS' },
  ];

  const changes = [];
  const now = moment.tz('Asia/Bangkok');

  for (let i = 0; i < 200; i++) {
    const daysOffset = Math.floor(Math.random() * 180) - 90;
    const planStart = now.clone().add(daysOffset, 'days').hour(9).minute(0).second(0);
    const planEnd = planStart.clone().add(2, 'hours');

    const titleData = changeTitles[i % changeTitles.length];
    const service = services[Math.floor(Math.random() * services.length)];
    const status = daysOffset < -7 ? statuses[Math.floor(Math.random() * statuses.length)] : 'Planned';

    changes.push({
      crqId: `CRQ${String(1000 + i).padStart(6, '0')}`,
      titleEn: `${titleData.en} #${i + 1}`,
      titleTh: `${titleData.th} #${i + 1}`,
      objective: `Implementation of ${titleData.en} to improve system performance and reliability`,
      service,
      sites: [sites[Math.floor(Math.random() * sites.length)]],
      changeType: types[Math.floor(Math.random() * types.length)],
      riskLevel: risks[Math.floor(Math.random() * risks.length)],
      status,
      planStart: planStart.toDate(),
      planEnd: planEnd.toDate(),
      owner: owners[Math.floor(Math.random() * owners.length)],
      team: 'IT Operations',
      cabStatus: status === 'Planned' ? 'Pending' : 'Approved',
      impactClass: impacts[Math.floor(Math.random() * impacts.length)],
      rollbackPlan: 'Revert to previous version using automated rollback script',
      references: `REF-${1000 + i}`,
      source: i % 10 === 0 ? 'bmc-helix' : 'manual',
      successFlag: status === 'Completed' ? Math.random() > 0.1 : null,
      backoutFlag: status === 'Rolled back',
      downtimeMinutes: status === 'Completed' && Math.random() > 0.8 ? Math.floor(Math.random() * 60) : 0,
    });
  }

  for (const change of changes) {
    await changeRepository.save(changeRepository.create(change));
  }

  console.log(`✓ Created ${changes.length} changes`);
}

async function seedIncidents(connection: DataSource) {
  const incidentRepository = connection.getRepository(Incident);
  const changeRepository = connection.getRepository(Change);

  const changes = await changeRepository.find({ take: 10 });
  const severities = ['Critical', 'High', 'Medium', 'Low'];

  const incidents = [];
  for (let i = 0; i < 20; i++) {
    const linkedChange = Math.random() > 0.5 ? changes[i % changes.length] : null;

    incidents.push({
      incidentId: `INC${String(5000 + i).padStart(6, '0')}`,
      crqId: linkedChange?.crqId || null,
      severity: severities[Math.floor(Math.random() * severities.length)],
      durationMin: Math.floor(Math.random() * 240) + 10,
      causedByChange: !!linkedChange,
      summary: `Incident related to ${linkedChange?.service || 'general'} service`,
      occurredAt: moment.tz('Asia/Bangkok').subtract(Math.floor(Math.random() * 30), 'days').toDate(),
    });
  }

  for (const incident of incidents) {
    await incidentRepository.save(incidentRepository.create(incident));
  }

  console.log(`✓ Created ${incidents.length} incidents`);
}

async function seedKpis(connection: DataSource) {
  const kpiRepository = connection.getRepository(ChangeKpi);

  const services = ['PromptPay', 'ATM Switching', 'Network', 'Storage', 'Exadata'];
  const sites = ['CWT', 'BBT', 'SNT', 'RAMA3'];

  const kpis = [];
  const now = moment.tz('Asia/Bangkok');

  for (let monthOffset = 0; monthOffset < 12; monthOffset++) {
    const month = now.clone().subtract(monthOffset, 'months').startOf('month');

    for (const service of services) {
      for (const site of sites) {
        const totalChanges = Math.floor(Math.random() * 50) + 10;
        const successRate = 85 + Math.random() * 10;

        kpis.push({
          month: month.toDate(),
          service,
          site,
          totalChanges,
          successRate: parseFloat(successRate.toFixed(2)),
          failedPct: parseFloat((Math.random() * 5).toFixed(2)),
          backoutPct: parseFloat((Math.random() * 3).toFixed(2)),
          emergencyPct: parseFloat((Math.random() * 8).toFixed(2)),
          unplannedDowntimeMin: Math.floor(Math.random() * 120),
          changesCausingIncidents: Math.floor(Math.random() * 3),
        });
      }
    }
  }

  for (const kpi of kpis) {
    await kpiRepository.save(kpiRepository.create(kpi));
  }

  console.log(`✓ Created ${kpis.length} KPI records`);
}

runSeeds();
