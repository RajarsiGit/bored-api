import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Bored API is running. Try GET /random or GET /chuck.';
  }
}
