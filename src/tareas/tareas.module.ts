import { Module } from '@nestjs/common';
import{TareasService} from './tareas.service';
import{TareasController} from './tareas.controller';
import{DatabaseModule} from 'src/database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [TareasController],
  providers: [TareasService],
})
export class TareasModule {}
