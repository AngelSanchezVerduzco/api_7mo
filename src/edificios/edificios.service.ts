import { Inject, Injectable } from '@nestjs/common';
import {LibSQLDatabase} from 'drizzle-orm/libsql';
import{DATABASE_CONNECTION} from 'src/database/database.module';
import * as schema from './schema';
import {eq} from 'drizzle-orm';

@Injectable()
export class EdificiosService{
  constructor(@Inject(DATABASE_CONNECTION) private readonly database: LibSQLDatabase<typeof schema>){}

  async getEdificios(){
    return this.database.select().from(schema.edificios);
  }

  async createEdificios(edificio: typeof schema.edificios.$inferInsert){
    await this.database.insert(schema.edificios).values(edificio);
    }

  async deleteEdificios(id_edif: number){
    await this.database.delete(schema.edificios).where(eq(schema.edificios.id_edif, id_edif));
  }

  async updateEdificios(id_edif:number, updates: Partial<typeof schema.edificios.$inferSelect>){
    await this.database.update(schema.edificios).set(updates).where(eq(schema.edificios.id_edif, id_edif));
  }
}
