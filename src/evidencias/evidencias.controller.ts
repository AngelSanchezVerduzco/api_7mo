import{Body,Controller, Delete, Get, Post, Put, Param} from '@nestjs/common';
import{EvidenciasService} from './evidencias.service';
import{CreateEvidencias, SelectEvidencias} from './dto';

@Controller('evidencias')
export class EvidenciasController{
  constructor(private readonly evidenciasService: EvidenciasService) {}

  @Get()
  async getEvidencias(){
    return this.evidenciasService.getEvidencias();
  }

  @Post()
  async createEvidencias(@Body() request: CreateEvidencias){
    return this.evidenciasService.createEvidencias(request);
  }

  @Delete(':id')
  async deleteEvidencias(@Param('id')id_evidencia: number){
    return this.evidenciasService.deleteEvidencias(id_evidencia);
  }

  @Put()
  async updateEvidencias(@Body() request: SelectEvidencias){
    return this.evidenciasService.updateEvidencias(request.id_evidencia, request);
  }

}
