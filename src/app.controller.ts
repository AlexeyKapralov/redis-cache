import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get(':key')
  async getKey(@Param('key') key: string) {
    const gettingKey = await this.appService.getKey(key);
    return gettingKey;
  }

  @Get('set-key/:key')
  async setKey(@Param('key') key: string) {
    const a = await this.appService.setKey(key);
    return a;
  }
}
