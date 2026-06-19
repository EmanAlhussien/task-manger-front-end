import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskServices } from '../../services/task-services';

@Component({
  selector: 'app-task-details',
  imports: [RouterLink],
  templateUrl: './task-details.html',
  styleUrl: './task-details.css',
})
export class TaskDetails {

  route = inject(ActivatedRoute);
   router = inject(Router);
  taskService = inject(TaskServices);
  taskId = signal<number | null>(null);
  task = computed(()=>{
    const id = this.taskId();
    if(!id) return undefined ;
    return this.taskService.getTask(id) ;
  });

  constructor(){
    const id = this.route.snapshot.paramMap.get('id');
    console.log("ID : ",id);
    if(id){
      this.taskId.set(Number(id))  ;
    }
  }

deleteTask(){
  const id = this.taskId();
  if(id)
  this.taskService.deleteTask(id);
this.router.navigate(["/"]);
 }
}
