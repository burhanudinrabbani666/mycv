import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Report } from './reports.entity';
import { Repository } from 'typeorm';
import { CreateReportDto } from './dto/create-report.dto';
import { User } from 'src/users/users.entity';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Report) private repository: Repository<Report>,
  ) {}

  public create(createReportDto: CreateReportDto, user: User): Promise<Report> {
    const report = this.repository.create(createReportDto);
    report.user = user;
    return this.repository.save(report);
  }
}
