import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Report } from './reports.entity';
import { Repository } from 'typeorm';
import { CreateReportDto } from './dto/create-report.dto';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Report) private repository: Repository<Report>,
  ) {}

  public create(createReportDto: CreateReportDto): Promise<Report> {
    const { make, model, year, milage, price, lng, lat } = createReportDto;

    const report = this.repository.create({
      make,
      model,
      year,
      milage,
      price,
      lat,
      lng,
    });

    return this.repository.save(report);
  }
}
