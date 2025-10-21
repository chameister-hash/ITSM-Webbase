import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Admin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('admin')
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Get('roles')
  @ApiOperation({ summary: 'Get all roles' })
  getRoles() {
    return this.adminService.getRoles();
  }

  @Post('roles')
  @ApiOperation({ summary: 'Create a new role' })
  createRole(@Body() createDto: any) {
    return this.adminService.createRole(createDto);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get system statistics' })
  getSystemStats() {
    return this.adminService.getSystemStats();
  }
}
