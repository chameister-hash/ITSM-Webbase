import { Controller, Get, Post, Put, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CostService } from './cost.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Cost')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('cost')
export class CostController {
  constructor(private costService: CostService) {}

  @Get()
  @ApiOperation({ summary: 'Get all cost allocations' })
  findAll() {
    return this.costService.findAll();
  }

  @Get('site/:site')
  @ApiOperation({ summary: 'Get cost allocations by site' })
  findBySite(@Param('site') site: string) {
    return this.costService.findBySite(site);
  }

  @Get('summary/:site')
  @ApiOperation({ summary: 'Get site cost allocation summary with validation' })
  getSiteSummary(@Param('site') site: string) {
    return this.costService.getSiteSummary(site);
  }

  @Post()
  @ApiOperation({ summary: 'Create cost allocation' })
  create(@Body() createDto: any) {
    return this.costService.create(createDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update cost allocation' })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.costService.update(id, updateDto);
  }
}
