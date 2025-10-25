import { Inject, Injectable } from '@nestjs/common';
import {LibSQLDatabase} from 'drizzle-orm/libsql';
import{DATABASE_CONNECTION} from 'src/database/database.module';
import * as schema from './schema';
import {eq} from 'drizzle-orm';

@Injectable()
export class UsuariosService{
  constructor(@Inject(DATABASE_CONNECTION) private readonly database: LibSQLDatabase<typeof schema>){}

  async getUsuarios(){
    return this.database.select().from(schema.usuarios);
  }

  async createUsuarios(usuario: typeof schema.usuarios.$inferInsert){
    await this.database.insert(schema.usuarios).values(usuario);
    }

  async deleteUsuarios(id_usu: number){
    await this.database.delete(schema.usuarios).where(eq(schema.usuarios.id_usu, id_usu));
  }

  async updateUsuarios(id_usu:number, updates: Partial<typeof schema.usuarios.$inferSelect>){
    await this.database.update(schema.usuarios).set(updates).where(eq(schema.usuarios.id_usu, id_usu));
  }
}
