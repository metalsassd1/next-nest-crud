import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS – allow Next.js dev server
  app.enableCors({ origin: 'http://localhost:3000' });

  // Auto-validate DTOs
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Global prefix
  app.setGlobalPrefix('api');

  await app.listen(3001);
  console.log('🚀  NestJS API  →  http://localhost:3001/api/tasks');
}
bootstrap();
