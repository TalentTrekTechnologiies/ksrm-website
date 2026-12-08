import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsIn,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class AddStaffDto {
  @Transform(trim)
  @IsString()
  @MinLength(3, { message: 'Enter the full name' })
  @MaxLength(100)
  name: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsEmail({}, { message: 'Enter a correct e-mail' })
  @MaxLength(150)
  email: string;

  /** RESULTS uploads and publishes; ADMIN only manages these accounts. */
  @IsIn(['RESULTS', 'ADMIN'])
  work: 'RESULTS' | 'ADMIN';
}

export class ChangePasswordDto {
  @IsString()
  @MaxLength(200)
  current: string;

  // bcrypt reads only the first 72 bytes, so nothing longer is taken.
  @Matches(/^(?=.*[A-Za-z])(?=.*[0-9])[\x21-\x7e]{10,60}$/, {
    message:
      'Use 10 to 60 characters, no spaces, with at least one letter and one number.',
  })
  next: string;
}
