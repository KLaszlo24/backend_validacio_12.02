import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { CakesService } from './cakes.service.js';
import { CreateCakeDto } from './dto/create-cake.dto.js';
import { UpdateCakeDto } from './dto/update-cake.dto.js';

@Controller('cakes')
export class CakesController {
  constructor(private readonly cakesService: CakesService) {}

  @Post()
  create(@Body() createCakeDto: CreateCakeDto) {
    return this.cakesService.create(createCakeDto);
  }

  @Get()
  findAll() {
    return this.cakesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cakesService.findOne(+id);
  }

  @Patch(':id')
 async update(@Param('id') id: string, @Body() updateCakeDto: UpdateCakeDto) {
    try{
        return await this.cakesService.update(+id, updateCakeDto);
    }catch{
      throw new NotFoundException("Nincs ilyen id-val rendelkező torta");
    }
    }
    

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cakesService.remove(+id);
  }
}
