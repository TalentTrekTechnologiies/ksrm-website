import { Module } from '@nestjs/common';
import { AuditLogModule } from '../audit-log/audit-log.module';
import { ExamResultsController } from './exam-results.controller';
import { ExamResultsService } from './exam-results.service';
import { ResultsStaffController } from './results-staff.controller';
import { ResultsStaffService } from './results-staff.service';

@Module({
  imports: [AuditLogModule],
  controllers: [ResultsStaffController, ExamResultsController],
  providers: [ResultsStaffService, ExamResultsService],
})
export class ExamResultsModule {}
