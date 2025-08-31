import { Injectable } from '@nestjs/common';
import { CacheService } from './modules/cache.service';

@Injectable()
export class AppService {
  constructor(private readonly cacheService: CacheService) {}

  async getKey(key: string) {
    const gettingKey = await this.cacheService.get(key);
    return JSON.stringify(gettingKey);
  }

  async setKey(key: string) {
    await this.cacheService.set(key, { key: key });
    return `Key ${key} set successfully`;
  }
}
