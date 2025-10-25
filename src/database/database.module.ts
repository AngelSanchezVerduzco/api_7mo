import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';

export const DATABASE_CONNECTION = 'database-connection';

@Module({
  providers: [
    {
      provide: DATABASE_CONNECTION,
      useFactory: (configService: ConfigService) => {
        const client = createClient({
          url: configService.getOrThrow('TURSO_DATABASE_URL'),
          authToken: configService.getOrThrow('TURSO_AUTH_TOKEN'),
        });
        return drizzle(client, {
          schema: {},
        });
      },
      inject: [ConfigService],
    },
  ],
  exports: [DATABASE_CONNECTION],
})
export class DatabaseModule {}
