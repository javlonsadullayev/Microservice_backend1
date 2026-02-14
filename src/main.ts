
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConsoleLogger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("api")
  const PORT = process.env.PORT || 3000
  await app.listen(PORT, () => console.log(`Backend1 is running on ${PORT} - port`));
}
bootstrap();
