import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor(private config: ConfigService) {
    const adapter = new PrismaPg({ 
      connectionString: config.get<string>('database.url') 
    });
    super({ adapter } as any);
  }

  async onModuleInit() {
    await this.$connect();
  }
}