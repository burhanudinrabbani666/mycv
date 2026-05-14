import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CreateReportDto } from './dto/create-report.dto';
import { ReportsService } from './reports.service';
import { AuthGuard } from 'src/guard/auth.guard';
import { CurrentUser } from 'src/users/decorators/current-user.decorator';
import { User } from 'src/users/users.entity';
import { UseSerialize } from 'src/interception/serialize.interceptor';
import { ReportDto } from './dto/report.dto';
import { Report } from './reports.entity';
import { ApproveReportDto } from './dto/approved-report';
import { AdminGuard } from 'src/guard/admin.guard';
import { GetEstimateDto } from 'src/users/dto/get-estimate.dto';

@Controller('reports')
export class ReportsController {
  constructor(private reportsService: ReportsService) {}

  @Get()
  public getEstimate(@Query() getEstimateDto: GetEstimateDto) {
    return this.reportsService.createEstimate(getEstimateDto);
  }

  @Post()
  @UseGuards(AuthGuard)
  @UseSerialize(ReportDto)
  public async createReport(
    @Body() createReportDto: CreateReportDto,
    @CurrentUser() user: User,
  ): Promise<Report> {
    return this.reportsService.create(createReportDto, user);
  }

  @Patch('/:id')
  @UseGuards(AdminGuard)
  public approveReport(
    @Param('id') id: string,
    @Body() approveReportDto: ApproveReportDto,
  ) {
    return this.reportsService.changeApproval(
      Number(id),
      approveReportDto.approved || false,
    );
  }
}
