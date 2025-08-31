import { Inject, Injectable } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@Injectable()
export class AppService {
  constructor(@Inject(CACHE_MANAGER) private readonly cacheManager: Cache) {}

  async getKey(key: string) {
    return JSON.stringify(await this.cacheManager.get(key));
  }

  async setKey(key: string) {
    await this.cacheManager.set(key, { key: key });
    return `Key ${key} set successfully`;
  }
}
