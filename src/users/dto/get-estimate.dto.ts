import { Transform } from 'class-transformer';
import {
  IsLatitude,
  IsLongitude,
  IsNumber,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

const year = new Date().getFullYear();

export class GetEstimateDto {
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  make?: string;

  @IsString()
  model?: string;

  @Transform(({ value }: { value: string }) => parseInt(value))
  @Min(1930)
  @Max(year)
  @IsNumber()
  year?: number;

  @Transform(({ value }: { value: string }) => parseInt(value))
  @IsLongitude()
  lng?: number;

  @Transform(({ value }: { value: string }) => parseInt(value))
  @IsLatitude()
  lat?: number;

  @Transform(({ value }: { value: string }) => parseInt(value))
  @Min(0)
  @Max(10000000)
  @IsNumber()
  milage?: number;
}
