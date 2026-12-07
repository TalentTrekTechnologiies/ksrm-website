import { Module } from '@nestjs/common';
import { AuditLogModule } from '../audit-log/audit-log.module';
import { ExamResultsController } from './exam-results.controller';
import { ExamResultsService } from './exam-results.service';

@Module({
  imports: [AuditLogModule],
  controllers: [ExamResultsController],
  providers: [ExamResultsService],
})
export class ExamResultsModule {}
