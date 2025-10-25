import{Body,Controller, Delete, Get, Post, Put, Param} from '@nestjs/common';
import{UsuariosService} from './usuarios.service';
import{CreateUsuarios, SelectUsuarios} from './dto';

@Controller('usuarios')
export class UsuariosController{
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get()
  async getUsuarios(){
    return this.usuariosService.getUsuarios();
  }

  @Post()
  async createUsuarios(@Body() request: CreateUsuarios){
    return this.usuariosService.createUsuarios(request);
  }

  @Delete(':id')
  async deleteUsuarios(@Param('id')id_usu: number){
    return this.usuariosService.deleteUsuarios(id_usu);
  }

  @Put()
  async updateUsuarios(@Body() request: SelectUsuarios){
    return this.usuariosService.updateUsuarios(request.id_usu, request);
  }

}
