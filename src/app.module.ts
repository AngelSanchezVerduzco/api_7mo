import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { AvisosModule } from './avisos/avisos.module';
import { EdificiosModule } from './edificios/edificios.module';
import { TareasModule } from './tareas/tareas.module';
import { EvidenciasModule } from './evidencias/evidencias.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    UsuariosModule,
    AvisosModule,
    EdificiosModule,
    TareasModule,
    EvidenciasModule,
  ],
})
export class AppModule {}
