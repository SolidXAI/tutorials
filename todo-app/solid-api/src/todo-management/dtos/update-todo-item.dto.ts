import { IsInt,IsOptional, IsString, IsNotEmpty, IsDate } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTodoItemDto {
    @IsOptional()
    @IsInt()
    id: number;

    @IsNotEmpty()
    @IsOptional()
    @IsString()
    @ApiProperty()
    title: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    description: string;

    @IsOptional()
    @IsDate()
    @ApiProperty()
    dueDate: Date;

    @IsOptional()
    @IsString()
    @ApiProperty()
    priority: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    status: string;
}