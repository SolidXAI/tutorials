import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { ModuleRef  } from "@nestjs/core";
import { EntityManager } from 'typeorm';
import { CRUDService } from '@solidxai/core';
import { TodoItem } from '../entities/todo-item.entity';
import { TodoItemRepository } from '../repositories/todo-item.repository';

@Injectable()
export class TodoItemService extends CRUDService<TodoItem>{
  constructor(
    @InjectEntityManager("default")
    readonly entityManager: EntityManager,
    readonly repo: TodoItemRepository,
    readonly moduleRef: ModuleRef,
      
 ) {
   super(entityManager, repo, 'todoItem', 'todo-management', moduleRef);
 }
}