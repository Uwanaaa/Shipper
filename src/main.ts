import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import { Logger } from '@nestjs/common';
import session from 'express-session';


process.on('uncaughtException', (err) => {
  Logger.error(`Uncaught Exception: ${err.message}`, '', 'Process');
  process.exit(1);
});

process.on('unhandledRejection', (reason: any, promise) => {
  Logger.error(`Unhandled Rejection at: ${promise}, reason: ${reason}`, '', 'Process');
  process.exit(1);
});

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);

  app.use(cookieParser(process.env.SECRET_KEY));
  app.use(session({
    secret: process.env.SECRET_KEY ?? 'default_secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 3600000 } // 1 hour
  }));
}
bootstrap();
