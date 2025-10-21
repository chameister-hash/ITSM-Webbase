import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { FreezeService } from './freeze.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Freeze')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('freeze')
export class FreezeController {
  constructor(private freezeService: FreezeService) {}

  @Get()
  @ApiOperation({ summary: 'Get all freeze windows' })
  findAll() {
    return this.freezeService.findAll();
  }

  @Get('active')
  @ApiOperation({ summary: 'Get active freeze windows' })
  findActive() {
    return this.freezeService.findActive();
  }

  @Post()
  @ApiOperation({ summary: 'Create a freeze window' })
  create(@Body() createDto: any) {
    return this.freezeService.create(createDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a freeze window' })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.freezeService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a freeze window' })
  remove(@Param('id') id: string) {
    return this.freezeService.remove(id);
  }
}
