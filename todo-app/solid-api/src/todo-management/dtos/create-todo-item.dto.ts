import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { IsNotEmpty, IsOptional, IsDate } from 'class-validator';

export class CreateTodoItemDto {
    @IsNotEmpty()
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
    priority: string = "medium";

    @IsOptional()
    @IsString()
    @ApiProperty()
    status: string = "pending";
}