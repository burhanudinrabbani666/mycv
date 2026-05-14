import { Expose, Transform } from 'class-transformer';
import { Report } from 'src/reports/reports.entity';
import { User } from 'src/users/users.entity';
export class ReportDto {
  @Expose()
  id?: number;

  @Expose()
  price?: number;

  @Expose()
  make?: string;

  @Expose()
  model?: string;

  @Expose()
  year?: number;

  @Expose()
  lng?: number;

  @Expose()
  lat?: number;

  @Expose()
  milage?: number;

  @Expose()
  approved?: boolean;

  @Transform(({ obj }: { obj: { user: User } }) => obj.user.id)
  @Expose()
  userId?: number;
}
