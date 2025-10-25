import{Body,Controller, Delete, Get, Post, Put, Param} from '@nestjs/common';
import{TareasService} from './tareas.service';
import{CreateTareas, SelectTareas} from './dto';

@Controller('tareas')
export class TareasController{
  constructor(private readonly tareasService: TareasService) {}

  @Get()
  async getTareas(){
    return this.tareasService.getTareas();
  }

  @Post()
  async createTareas(@Body() request: CreateTareas){
    return this.tareasService.createTareas(request);
  }

  @Delete(':id')
  async deleteTareas(@Param('id')id_tarea: number){
    return this.tareasService.deleteTareas(id_tarea);
  }

  @Put()
  async updateTareas(@Body() request: SelectTareas){
    return this.tareasService.updateTareas(request.id_tarea, request);
  }

}
