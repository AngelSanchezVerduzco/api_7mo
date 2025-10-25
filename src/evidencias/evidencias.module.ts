import { Module } from '@nestjs/common';
import{EvidenciasService} from './evidencias.service';
import{EvidenciasController} from './evidencias.controller';
import{DatabaseModule} from 'src/database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [EvidenciasController],
  providers: [EvidenciasService],
})
export class EvidenciasModule {}
