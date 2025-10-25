import { Inject, Injectable } from '@nestjs/common';
import {LibSQLDatabase} from 'drizzle-orm/libsql';
import{DATABASE_CONNECTION} from 'src/database/database.module';
import * as schema from './schema';
import {eq} from 'drizzle-orm';

@Injectable()
export class AvisosService{
  constructor(@Inject(DATABASE_CONNECTION) private readonly database: LibSQLDatabase<typeof schema>){}

  async getAvisos(){
    return this.database.select().from(schema.avisos);
  }

  async createAvisos(aviso: typeof schema.avisos.$inferInsert){
    await this.database.insert(schema.avisos).values(aviso);
    }

  async deleteAvisos(id_aviso: number){
    await this.database.delete(schema.avisos).where(eq(schema.avisos.id_aviso, id_aviso));
  }

  async updateAvisos(id_aviso:number, updates: Partial<typeof schema.avisos.$inferSelect>){
    await this.database.update(schema.avisos).set(updates).where(eq(schema.avisos.id_aviso, id_aviso));
  }
}
