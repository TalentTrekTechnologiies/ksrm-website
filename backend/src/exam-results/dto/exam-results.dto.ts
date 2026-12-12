import { Transform } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import type { Programme } from '../result-rules';
import { PROGRAMMES } from '../result-rules';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

/** Sent as multipart form fields next to the file, so every value is text. */
export class UploadResultDto {
  @Transform(trim) @IsString() @MinLength(5) @MaxLength(200)
  title: string;

  // One of the list, not free text: the checks of the file go by it.
  @IsIn(PROGRAMMES)
  programme: Programme;

  @Transform(trim) @IsString() @MinLength(1) @MaxLength(20)
  semester: string;

  @Transform(trim) @IsString() @MinLength(2) @MaxLength(20)
  regulation: string;

  @Transform(trim) @IsString() @MinLength(4) @MaxLength(40)
  examMonth: string;

  @IsIn(['true', 'false'])
  showMarks: 'true' | 'false';

  @IsIn(['HALF_UP', 'TRUNCATE', 'NONE'])
  sgpaRounding: 'HALF_UP' | 'TRUNCATE' | 'NONE';

  @IsOptional() @Transform(trim) @IsString() @MaxLength(500)
  note?: string;
}

export class TemplateDto {
  @IsIn(PROGRAMMES)
  programme: Programme;
}

export class CheckResultDto extends TemplateDto {
  @IsIn(['HALF_UP', 'TRUNCATE', 'NONE'])
  sgpaRounding: 'HALF_UP' | 'TRUNCATE' | 'NONE';
}

export class StudentsQuery {
  @Transform(({ value }) => Number(value)) @IsInt() @Min(1) @Max(10_000)
  page: number = 1;

  @IsOptional() @IsString() @MaxLength(100)
  branch?: string;

  /** Any part of a hall ticket number. */
  @IsOptional() @Transform(({ value }) => (typeof value === 'string' ? value.trim().toUpperCase() : value))
  @Matches(/^[0-9A-Z]{0,10}$/, { message: 'Search by the hall ticket number.' })
  search?: string;
}

export class PublishResultDto {
  @IsInt()
  version: number;
}

export class WithdrawResultDto {
  @IsInt()
  version: number;

  @Transform(trim) @IsString() @MinLength(5) @MaxLength(500)
  reason: string;
}

export class LookupResultDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toUpperCase() : value))
  @Matches(/^[0-9]{2}[A-Z0-9]{8}$/, { message: 'Enter the hall ticket number, 10 characters like 23XX1A0501.' })
  htNo: string;
}
