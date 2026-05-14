import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { CreateReportDto } from './dto/create-report.dto';
import { ReportsService } from './reports.service';
import { AuthGuard } from 'src/guard/auth.guard';
import { Report } from './reports.entity';

@Controller('reports')
export class ReportsController {
  constructor(private reportsService: ReportsService) {}

  @Post()
  @UseGuards(AuthGuard)
  public async createReport(
    @Body() createReportDto: CreateReportDto,
  ): Promise<Report> {
    return this.reportsService.create(createReportDto);
  }
}
