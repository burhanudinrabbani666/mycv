import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Report } from './reports.entity';
import { Repository } from 'typeorm';
import { CreateReportDto } from './dto/create-report.dto';
import { User } from 'src/users/users.entity';
import { GetEstimateDto } from 'src/users/dto/get-estimate.dto';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Report) private repository: Repository<Report>,
  ) {}

  public createEstimate(getEstimateDto: GetEstimateDto) {
    const { make, model, lng, lat, year, milage } = getEstimateDto;

    return this.repository
      .createQueryBuilder()
      .select('AVG(price)', 'price')
      .where('(LOWER(make) = LOWER(:make))', { make })
      .andWhere('(LOWER(model) = LOWER(:model))', { model })
      .andWhere('lng - :lng BETWEEN -5 AND 5', { lng })
      .andWhere('lat - :lat BETWEEN -5 AND 5', { lat })
      .andWhere('year - :year BETWEEN -3 AND 3', { year })
      .andWhere('approved IS TRUE')
      .orderBy('milage - :milage', 'DESC')
      .setParameters({ milage })
      .limit(3)
      .getRawOne();
  }

  public create(createReportDto: CreateReportDto, user: User): Promise<Report> {
    const report = this.repository.create(createReportDto);
    report.user = user;
    return this.repository.save(report);
  }

  public async changeApproval(id: number, approved: boolean): Promise<Report> {
    const report = await this.repository.findOne({ where: { id } });

    if (!report) throw new NotFoundException();

    report.approved = approved;
    return this.repository.save(report);
  }
}
