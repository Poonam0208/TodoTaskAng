import { Component, OnInit } from "@angular/core";
import { Idoto } from "../../models/todo";


@Component({
    selector : 'app-todo',
    templateUrl : `./Todo.component.html`,
    styleUrls : [`./Todo.component.scss`]
})

export class TodoComponent implements OnInit{
    todosArr :Array<Idoto> =[
        {
            todoItem : 'Angular',
            todoId : '123'
        },

         {
            todoItem : 'TypeScript',
            todoId : '124'
        },

         {
            todoItem : 'JavaScript',
            todoId : '125'
        }
    ]

    constructor(){}

    ngOnInit(): void {
    }

    onTodoAdd(ele : HTMLInputElement){
        let val = ele.value
        let newTodo : Idoto = {
            todoItem : val,
            todoId : Date.now().toString()
        }
        this.todosArr.push(newTodo)
        ele.value = '';
    }

}