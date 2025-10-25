import{Body,Controller, Delete, Get, Post, Put, Param} from '@nestjs/common';
import{EdificiosService} from './edificios.service';
import{CreateEdificios, SelectEdificios} from './dto';

@Controller('edificios')
export class EdificiosController{
  constructor(private readonly edificiosService: EdificiosService) {}

  @Get()
  async getEdificios(){
    return this.edificiosService.getEdificios();
  }

  @Post()
  async createEdificios(@Body() request: CreateEdificios){
    return this.edificiosService.createEdificios(request);
  }

  @Delete(':id')
  async deleteEdificios(@Param('id')id_edif: number){
    return this.edificiosService.deleteEdificios(id_edif);
  }

  @Put()
  async updateEdificios(@Body() request: SelectEdificios){
    return this.edificiosService.updateEdificios(request.id_edif, request);
  }

}
