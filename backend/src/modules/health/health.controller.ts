import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'Health check endpoint' })
  check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }

  @Get('metrics')
  @ApiOperation({ summary: 'Prometheus-style metrics' })
  metrics() {
    const mem = process.memoryUsage();
    return {
      nodejs_heap_size_total_bytes: mem.heapTotal,
      nodejs_heap_size_used_bytes: mem.heapUsed,
      nodejs_external_memory_bytes: mem.external,
      process_uptime_seconds: process.uptime(),
    };
  }
}
