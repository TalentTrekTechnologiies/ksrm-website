import {
  Body,
  Controller,
  Delete,
  Get,
  Header,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Request,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import type { Response } from 'express';
import { memoryStorage } from 'multer';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RequirePermission } from '../auth/permission.decorator';
import { PermissionsGuard } from '../auth/permissions.guard';
import {
  CheckResultDto,
  LookupResultDto,
  PublishResultDto,
  UploadResultDto,
  WithdrawResultDto,
} from './dto/exam-results.dto';
import { ExamResultsService } from './exam-results.service';
import type { UploadedResultFile } from './exam-results.service';
import { MAX_FILE_BYTES } from './result-excel';

// Kept in memory, never written to the server's disk: the file has every
// student's marks and date of birth.
const excel = FileInterceptor('file', {
  storage: memoryStorage(),
  limits: { fileSize: MAX_FILE_BYTES, files: 1 },
});

// The whole campus reaches the site from one public address, so these limits are
// per address for thousands of students, not for one. Guessing a date of birth
// is stopped by the limit per hall ticket number in the service.
const RESULTS_DAY = { default: { ttl: 60_000, limit: 3000 } };

@ApiTags('exam-results')
@Controller('exam-results')
export class ExamResultsController {
  constructor(private readonly service: ExamResultsService) {}

  @Get()
  @Throttle(RESULTS_DAY)
  list() {
    return this.service.listPublished();
  }

  // POST, so the date of birth is in no address, history or server log.
  @Post(':id/lookup')
  @HttpCode(200)
  @Throttle(RESULTS_DAY)
  @Header('Cache-Control', 'no-store')
  lookup(@Param('id', ParseIntPipe) id: number, @Body() dto: LookupResultDto) {
    return this.service.lookup(id, dto);
  }

  @Get('admin')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermission('exam_results.view')
  listAdmin() {
    return this.service.listAdmin();
  }

  @Get('admin/template')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermission('exam_results.upload')
  async template(@Res() res: Response) {
    const file = await this.service.template();
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="results-template.xlsx"');
    res.send(file);
  }

  @Post('admin/check')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermission('exam_results.upload')
  @UseInterceptors(excel)
  check(@UploadedFile() file: UploadedResultFile, @Body() dto: CheckResultDto) {
    return this.service.check(file, dto.sgpaRounding);
  }

  @Post('admin')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermission('exam_results.upload')
  @UseInterceptors(excel)
  upload(@UploadedFile() file: UploadedResultFile, @Body() dto: UploadResultDto, @Request() req) {
    return this.service.upload(dto, file, req.user, req.requestId);
  }

  @Post('admin/:id/replace')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermission('exam_results.upload')
  @UseInterceptors(excel)
  replace(
    @Param('id', ParseIntPipe) id: number,
    @Query('version', ParseIntPipe) version: number,
    @UploadedFile() file: UploadedResultFile,
    @Body() dto: UploadResultDto,
    @Request() req,
  ) {
    return this.service.upload(dto, file, req.user, req.requestId, { id, version });
  }

  @Get('admin/:id/sample')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermission('exam_results.view')
  sample(@Param('id', ParseIntPipe) id: number) {
    return this.service.sample(id);
  }

  @Get('admin/:id/students/:htNo')
  @Header('Cache-Control', 'no-store')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermission('exam_results.view')
  student(@Param('id', ParseIntPipe) id: number, @Param('htNo') htNo: string, @Request() req) {
    return this.service.student(id, htNo, req.user, req.requestId);
  }

  @Post('admin/:id/publish')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermission('exam_results.publish')
  publish(@Param('id', ParseIntPipe) id: number, @Body() dto: PublishResultDto, @Request() req) {
    return this.service.publish(id, dto, req.user, req.requestId);
  }

  @Post('admin/:id/withdraw')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermission('exam_results.publish')
  withdraw(@Param('id', ParseIntPipe) id: number, @Body() dto: WithdrawResultDto, @Request() req) {
    return this.service.withdraw(id, dto, req.user, req.requestId);
  }

  @Delete('admin/:id')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermission('exam_results.upload')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Query('version', ParseIntPipe) version: number,
    @Request() req,
  ) {
    return this.service.removeDraft(id, version, req.user, req.requestId);
  }
}
