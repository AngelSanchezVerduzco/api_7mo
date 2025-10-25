import { Module } from '@nestjs/common';
import{AvisosService} from './avisos.service';
import{AvisosController} from './avisos.controller';
import{DatabaseModule} from 'src/database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [AvisosController],
  providers: [AvisosService],
})
export class AvisosModule {}
