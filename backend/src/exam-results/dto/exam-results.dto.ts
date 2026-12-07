import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

/** Sent as multipart form fields next to the file, so every value is text. */
export class UploadResultDto {
  @Transform(trim) @IsString() @MinLength(5) @MaxLength(200)
  title: string;

  @Transform(trim) @IsString() @MinLength(2) @MaxLength(40)
  programme: string;

  @Transform(trim) @IsString() @MinLength(1) @MaxLength(20)
  semester: string;

  @Transform(trim) @IsString() @MinLength(2) @MaxLength(20)
  regulation: string;

  @Transform(trim) @IsString() @MinLength(4) @MaxLength(40)
  examMonth: string;

  @IsIn(['true', 'false'])
  showMarks: 'true' | 'false';

  @IsIn(['HALF_UP', 'TRUNCATE'])
  sgpaRounding: 'HALF_UP' | 'TRUNCATE';

  @IsOptional() @Transform(trim) @IsString() @MaxLength(500)
  note?: string;
}

export class CheckResultDto {
  @IsIn(['HALF_UP', 'TRUNCATE'])
  sgpaRounding: 'HALF_UP' | 'TRUNCATE';
}

export class PublishResultDto {
  @IsInt()
  version: number;

  /** Students the publisher compared with the signed register. */
  @IsArray() @ArrayMinSize(3) @ArrayMaxSize(50)
  @Matches(/^[0-9]{2}[A-Z0-9]{8}$/, { each: true })
  checkedHtNos: string[];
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

  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'Enter the date of birth.' })
  dob: string;
}
