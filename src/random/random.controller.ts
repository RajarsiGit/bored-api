import { Controller, Get, Header } from '@nestjs/common';
import { RandomService } from './random.service';

@Controller('random')
export class RandomController {
  constructor(private readonly randomService: RandomService) {}

  @Get()
  @Header('Cache-Control', 'no-store')
  findAll() {
    return this.randomService.findAll();
  }
}
