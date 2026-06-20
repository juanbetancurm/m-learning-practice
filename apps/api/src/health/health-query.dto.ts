import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';

export class HealthQueryDto {
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => parseBoolean(value))
  @IsBoolean()
  details?: boolean;
}

function parseBoolean(value: unknown): unknown {
  if (value === 'true') {
    return true;
  }

  if (value === 'false') {
    return false;
  }

  return value;
}
