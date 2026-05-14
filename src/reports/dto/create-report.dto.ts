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

export class CreateReportDto {
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  make?: string;

  @IsString()
  model?: string;

  @Min(1930)
  @Max(year)
  @IsNumber()
  year?: number;

  @IsLongitude()
  lng?: number;

  @IsLatitude()
  lat?: number;

  @Min(0)
  @Max(10000000)
  @IsNumber()
  milage?: number;

  @Min(0)
  @Max(10000000)
  @IsNumber()
  price?: number;
}
