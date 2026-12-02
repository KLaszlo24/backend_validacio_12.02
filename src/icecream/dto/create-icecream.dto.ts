import { IsBoolean, IsEnum, IsInt, IsOptional, IsString, Min, MinLength } from "class-validator";
import { IceCreamType } from "../../generated/prisma/enums.js";

export class CreateIcecreamDto {
    @IsString()
    @MinLength(2)
    name: string

    @IsInt()
    @Min(1000)
    price: number

    @IsEnum(IceCreamType)
    fajta: IceCreamType

    @IsOptional()
    @IsBoolean()
    lactoseFree: boolean
}
