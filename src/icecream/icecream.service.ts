import { Injectable } from '@nestjs/common';
import { CreateIcecreamDto } from './dto/create-icecream.dto.js';
import { UpdateIcecreamDto } from './dto/update-icecream.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class IcecreamService {

  constructor(private readonly db: PrismaService){

  }
  create(createIcecreamDto: CreateIcecreamDto) {
    
    return this.db.iceCream.create({data: createIcecreamDto})
  }

  findAll() {
    return `This action returns all icecream`;
  }

  findOne(id: number) {
    return `This action returns a #${id} icecream`;
  }

  update(id: number, updateIcecreamDto: UpdateIcecreamDto) {
    return this.db.iceCream.update({
      data: updateIcecreamDto,
      where: {id}
    })
  }

  remove(id: number) {
    return `This action removes a #${id} icecream`;
  }
}
