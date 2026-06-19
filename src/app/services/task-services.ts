import { computed, Service, signal } from '@angular/core';

export interface Task{
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date; 
}

@Service()
export class TaskServices {
    private signalTask = signal<Task[]>([
    {
      id: 1,
      title: 'Learn Angular Basics',
      description: 'Understand components, services, and routing',
      completed: true,
      createdAt: new Date('2026-01-01'),
    },
    {
      id: 2,
      title: 'Build a Project',
      description: 'Create a task manager application',
      completed: false,
      createdAt: new Date('2025-12-23'),
    },
    {
      id: 3,
      title: 'Build a Project',
      description: 'Create a user manager application',
      completed: false,
      createdAt: new Date('2025-12-23'),
    },

    ]

    );

    tasks = this.signalTask.asReadonly();
    completedTasks = computed(()=> this.signalTask().filter((task)=>task.completed)
    );

    activeTasks = computed(()=> this.signalTask().filter((task)=> !task.completed)
    );

    getTask(id:number){
        return this.tasks().find(task => task.id == id);
    }

    deleteTask(id:number){
      this.signalTask.update((tasks) => this.tasks().filter((task)=>task.id !== id))
;
    }

    addTask(title:string,description:string){
        const task:Task ={
            id : this.tasks.length +1,
            title ,
            description ,
            completed : false ,
            createdAt : new Date()
        };
        this.signalTask.update(tasks=> [...tasks ,task]);


    }
    

}
