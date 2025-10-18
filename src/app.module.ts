import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';

//Controller imports
// import { AuthController } from './auth/auth.controller';
import { MetricsController } from '../metrics';

@Module({
  imports: [AuthModule],
  controllers: [AppController,MetricsController],
  providers: [AppService],
})
export class AppModule {}
