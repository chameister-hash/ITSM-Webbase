import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: true,
  });

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Swagger API Documentation
  const config = new DocumentBuilder()
    .setTitle('ChangeVerse API')
    .setDescription('Full-stack Change Management reporting API for IT Service & Operations')
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('Auth', 'Authentication and authorization')
    .addTag('Changes', 'Change Request operations')
    .addTag('KPIs', 'KPI analytics and reporting')
    .addTag('Incidents', 'Incident linkage and tracking')
    .addTag('Freeze', 'Freeze window management')
    .addTag('Cost', 'Cost allocation')
    .addTag('Users', 'User management')
    .addTag('Admin', 'Administrative operations')
    .addTag('Export', 'Export and reporting')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3001;
  await app.listen(port);

  console.log(`
  ╔═══════════════════════════════════════════════════════════╗
  ║                                                           ║
  ║   ChangeVerse Backend API                                 ║
  ║                                                           ║
  ║   Server:  http://localhost:${port}                          ║
  ║   API:     http://localhost:${port}/api                      ║
  ║   Docs:    http://localhost:${port}/api/docs                 ║
  ║   Health:  http://localhost:${port}/api/health               ║
  ║                                                           ║
  ╚═══════════════════════════════════════════════════════════╝
  `);
}

bootstrap();
