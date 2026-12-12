import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RequirePermission } from '../auth/permission.decorator';
import { PermissionsGuard } from '../auth/permissions.guard';
import { AddStaffDto, ChangePasswordDto } from './dto/results-staff.dto';
import { ResultsStaffService } from './results-staff.service';

/** Who may work with results, and everyone's own password. */
@ApiTags('exam-results')
@Controller('exam-results/staff')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class ResultsStaffController {
  constructor(private readonly service: ResultsStaffService) {}

  @Get()
  @RequirePermission('exam_results.staff')
  list() {
    return this.service.list();
  }

  @Post()
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  @RequirePermission('exam_results.staff')
  add(@Body() dto: AddStaffDto, @Request() req) {
    return this.service.add(dto, req.user, req.requestId);
  }

  // Needs no permission: an account with a temporary password has none until it is changed.
  @Post('password')
  @HttpCode(200)
  @Throttle({ default: { ttl: 60_000, limit: 10 } })
  changeOwnPassword(@Body() dto: ChangePasswordDto, @Request() req) {
    return this.service.changeOwnPassword(dto, req.user, req.requestId);
  }

  @Post(':id/reset-password')
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  @RequirePermission('exam_results.staff')
  resetPassword(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.service.resetPassword(id, req.user, req.requestId);
  }

  @Post(':id/remove-access')
  @HttpCode(200)
  @RequirePermission('exam_results.staff')
  removeAccess(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.service.setAccess(id, false, req.user, req.requestId);
  }

  @Post(':id/give-access')
  @HttpCode(200)
  @RequirePermission('exam_results.staff')
  giveAccess(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.service.setAccess(id, true, req.user, req.requestId);
  }
}
