import { Inject, Injectable } from '@nestjs/common';
import {LibSQLDatabase} from 'drizzle-orm/libsql';
import{DATABASE_CONNECTION} from 'src/database/database.module';
import * as schema from './schema';
import {eq} from 'drizzle-orm';

@Injectable()
export class TareasService{
  constructor(@Inject(DATABASE_CONNECTION) private readonly database: LibSQLDatabase<typeof schema>){}

  async getTareas(){
    return this.database.select().from(schema.tareas);
  }

  async createTareas(tarea: typeof schema.tareas.$inferInsert){
    await this.database.insert(schema.tareas).values(tarea);
    }

  async deleteTareas(id_tarea: number){
    await this.database.delete(schema.tareas).where(eq(schema.tareas.id_tarea, id_tarea));
  }

  async updateTareas(id_tarea:number, updates: Partial<typeof schema.tareas.$inferSelect>){
    await this.database.update(schema.tareas).set(updates).where(eq(schema.tareas.id_tarea, id_tarea));
  }
}
