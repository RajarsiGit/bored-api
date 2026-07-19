import { Controller, Get, Header } from '@nestjs/common';
import { ChuckService } from './chuck.service';

@Controller('chuck')
export class ChuckController {
  constructor(private readonly chuckService: ChuckService) {}

  @Get()
  @Header('Cache-Control', 'no-store')
  findAll() {
    return this.chuckService.findAll();
  }
}
