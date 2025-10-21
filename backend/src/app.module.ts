import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { DatabaseModule } from './config/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ChangesModule } from './modules/changes/changes.module';
import { KpisModule } from './modules/kpis/kpis.module';
import { IncidentsModule } from './modules/incidents/incidents.module';
import { FreezeModule } from './modules/freeze/freeze.module';
import { CostModule } from './modules/cost/cost.module';
import { ExportModule } from './modules/export/export.module';
import { AdminModule } from './modules/admin/admin.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ScheduleModule.forRoot(),
    DatabaseModule,
    AuthModule,
    UsersModule,
    ChangesModule,
    KpisModule,
    IncidentsModule,
    FreezeModule,
    CostModule,
    ExportModule,
    AdminModule,
    HealthModule,
  ],
})
export class AppModule {}
