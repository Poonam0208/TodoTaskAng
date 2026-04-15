import { Component, OnInit } from "@angular/core";
import { Itasks } from "../../models/Task";




@Component({
    selector : 'app-Task',
    templateUrl : `./Task.component.html`,
    styleUrls : [`./Task.component.scss`]
})


export class TaskComponent implements OnInit{
    tasks: Array<Itasks> = [
  { id: '1', name: "Learn Angular" },
  { id: '2', name: "Practice Coding" },
  { id: '3', name: "Build Project" }
];

constructor(){}

    ngOnInit(): void {
    }


    onTaskAdd(ele : HTMLInputElement){
        let val = ele.value
        let newTask : Itasks = {
             name : val,
             id : Date.now().toString()
        }
        this.tasks.push(newTask)
        ele.value = ''
    }
}