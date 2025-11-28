import { Controller, Post, Body, UseGuards, Get, SetMetadata, Req } from '@nestjs/common';
import { CreateRechargeUseCase } from '../../application/use-cases/recharge/create-recharge.usecase';
import { ListRechargesUseCase } from '../../application/use-cases/recharge/list-recharges.usecase';
import { CreateRechargeDto } from '../dto/create-recharge.dto';
import { Auth } from '../auth/decorators/auth.decorator';
import { Role } from 'src/domain/models/roles.enum';

@Controller('recharges')
export class RechargeController {
  constructor(
    private createRecharge: CreateRechargeUseCase,
    private listRecharges: ListRechargesUseCase,
  ) {}

  @Post()
  @Auth(Role.ADMIN)
  async create(
    @Body() createRechargeDto: CreateRechargeDto,
    @Req() req: any
  ) {
    const userId = req.user.id;
    return this.createRecharge.execute(createRechargeDto,userId);
  }

  @Get()
  @Auth(Role.ADMIN,Role.READ_ONLY)
  async findAll() {
    return this.listRecharges.execute();
  }
}
