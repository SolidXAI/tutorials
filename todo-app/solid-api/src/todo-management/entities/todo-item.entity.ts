import { CommonEntity } from '@solidxai/core';
import { Entity, Column } from 'typeorm'

@Entity('todo_management_todo_item')
export class TodoItem extends CommonEntity {
    @Column({ type: "varchar" })
    title: string;

    @Column({ type: "text", nullable: true })
    description: string;

    @Column({ type: "date", nullable: true })
    dueDate: Date;

    @Column({ type: "varchar", nullable: true, default: "medium" })
    priority: string = "medium";

    @Column({ type: "varchar", nullable: true, default: "pending" })
    status: string = "pending";
}
