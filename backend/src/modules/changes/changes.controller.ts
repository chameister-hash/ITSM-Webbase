import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { ChangesService } from './changes.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Changes')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('changes')
export class ChangesController {
  constructor(private changesService: ChangesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all changes with filters and pagination' })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiQuery({ name: 'service', required: false })
  @ApiQuery({ name: 'status', required: false })
  findAll(@Query() query: any) {
    const { page, limit, ...filters } = query;
    return this.changesService.findAll(filters, { page, limit });
  }

  @Get('search')
  @ApiOperation({ summary: 'Search changes by CRQ ID, title, owner, or CI' })
  @ApiQuery({ name: 'q', required: true })
  search(@Query('q') query: string) {
    return this.changesService.search(query);
  }

  @Get('change-of-the-day')
  @ApiOperation({ summary: 'Get the most critical change of the day' })
  getChangeOfTheDay() {
    return this.changesService.getChangeOfTheDay();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get change by ID' })
  findOne(@Param('id') id: string) {
    return this.changesService.findOne(id);
  }

  @Get(':id/incidents')
  @ApiOperation({ summary: 'Get incidents linked to this change' })
  getLinkedIncidents(@Param('id') id: string) {
    return this.changesService.getLinkedIncidents(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new change' })
  create(@Body() createDto: any) {
    return this.changesService.create(createDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a change' })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.changesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a change' })
  remove(@Param('id') id: string) {
    return this.changesService.remove(id);
  }
}
