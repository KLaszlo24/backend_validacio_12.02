import { PartialType } from '@nestjs/mapped-types';
import { CreateIcecreamDto } from './create-icecream.dto.js';

export class UpdateIcecreamDto extends PartialType(CreateIcecreamDto) {}
