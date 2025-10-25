import { Inject, Injectable } from '@nestjs/common';
import {LibSQLDatabase} from 'drizzle-orm/libsql';
import{DATABASE_CONNECTION} from 'src/database/database.module';
import * as schema from './schema';
import {eq} from 'drizzle-orm';

@Injectable()
export class EvidenciasService{
  constructor(@Inject(DATABASE_CONNECTION) private readonly database: LibSQLDatabase<typeof schema>,){}

  async getEvidencias(){
    return this.database.select().from(schema.evidencias);
  }

  async createEvidencias(evidencia: typeof schema.evidencias.$inferInsert){
    await this.database.insert(schema.evidencias).values(evidencia);
    }

  async deleteEvidencias(id_evidencia: number){
    await this.database.delete(schema.evidencias).where(eq(schema.evidencias.id_evidencia, id_evidencia));
  }

  async updateEvidencias(id_evidencia:number, updates: Partial<typeof schema.evidencias.$inferSelect>){
    await this.database.update(schema.evidencias).set(updates).where(eq(schema.evidencias.id_evidencia, id_evidencia));
  }
}