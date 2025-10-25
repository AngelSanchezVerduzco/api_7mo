import { Module } from '@nestjs/common';
import{EdificiosService} from './edificios.service';
import{EdificiosController} from './edificios.controller';
import{DatabaseModule} from 'src/database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [EdificiosController],
  providers: [EdificiosService],
})
export class EdificiosModule {}
