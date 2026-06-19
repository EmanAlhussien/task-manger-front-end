import { Component, computed, inject, signal } from '@angular/core';
import { TaskServices } from '../../services/task-services';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-task-list',
  imports: [RouterLink],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {

 taskService = inject(TaskServices);
 filter = signal<'all'| 'completed' | 'active'>('all');
 filteredTask = computed(()=>{
  switch (this.filter()) {
    case 'all':
      return this.taskService.tasks();
    case 'completed':
      return this.taskService.completedTasks();  
    case 'active':
      return this.taskService.activeTasks();  
    default:
      return this.taskService.tasks();;
  }
 });

 setFilter(filter:'all'| 'completed' | 'active'){
  this.filter.set(filter);
 }
 deleteTask(id:number){
  this.taskService.deleteTask(id);
 }


}
