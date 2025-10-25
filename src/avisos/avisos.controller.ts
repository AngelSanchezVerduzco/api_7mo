import{Body,Controller, Delete, Get, Post, Put, Param} from '@nestjs/common';
import{AvisosService} from './avisos.service';
import{CreateAvisos, SelectAvisos} from './dto';

@Controller('avisos')
export class AvisosController{
  constructor(private readonly avisosService: AvisosService) {}

  @Get()
  async getAvisos(){
    return this.avisosService.getAvisos();
  }

  @Post()
  async createAvisos(@Body() request: CreateAvisos){
    return this.avisosService.createAvisos(request);
  }

  @Delete(':id')
  async deleteAvisos(@Param('id')id_aviso: number){
    return this.avisosService.deleteAvisos(id_aviso);
  }

  @Put()
  async updateAvisos(@Body() request: SelectAvisos){
    return this.avisosService.updateAvisos(request.id_aviso, request);
  }

}
