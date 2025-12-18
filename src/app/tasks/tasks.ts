import { Component, Input } from '@angular/core';
import { required } from '@angular/forms/signals';
import { Task } from './task/task';
import { NewTask } from './new-task/new-task';
import { NewTaskData } from './task/task.model';
import { TasksService } from './tasks.service';
@Component({
  selector: 'app-tasks',
  imports: [Task, NewTask],
  templateUrl: './tasks.html',
  styleUrls: ['./tasks.css'],
})
export class Tasks {
  @Input({ required: true }) name: string | undefined;
  @Input({ required: true }) userId: string | undefined;
  isAddingTask = false;
  // private tasksService = new TasksService();
  constructor(private tasksService: TasksService) {}
  get selectedUserTasks() {
    return this.tasksService.getUserTasks(this.userId!);
  }
  onCompleteTask(id: string) {
    //..
  }
  onStartAddTask() {
    this.isAddingTask = true;
  }
  onCloseAddTask() {
    this.isAddingTask = false;
  }
  onAddTask(taskData: NewTaskData) {
    this.isAddingTask = false;
  }
  trackByTask(_index: number, task: any) {
    return task?.id;
  }
}
