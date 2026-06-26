import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoItem } from './entities/todo-item.entity';
import { TodoItemService } from './services/todo-item.service';
import { TodoItemController } from './controllers/todo-item.controller';
import { TodoItemRepository } from './repositories/todo-item.repository';

@Module({
    imports: [TypeOrmModule.forFeature([TodoItem])],
    controllers: [TodoItemController],
    providers: [TodoItemService, TodoItemRepository],
})
export class TodoManagementModule {}
