import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TutorsModule } from './api/tutors/tutors.module';
import { StudentsModule } from './api/students/students.module';
import { BookingsModule } from './api/bookings/bookings.module';
import { PrismaModule } from '@/shared/prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'], // Load .env files
    }),
    StudentsModule,
    TutorsModule,
    BookingsModule,
    PrismaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
