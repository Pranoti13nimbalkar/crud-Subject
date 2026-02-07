import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { ITodo } from '../../models/todo';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
 todoArr : ITodo[]=[]
  constructor(private _todoServ: TodoService,
    private _snackbar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.getTodo()
    this.createTodo()
    this.removeTodo()
    this.onUpdatedTodo()
  }


  getTodo(){
    this._todoServ.fetchTodo()
    .subscribe({
      next: data=>{
         this.todoArr = data
         this._snackbar.openSnackBar(`The todoItem fetch sucessfuly`)
      },
      error: err=>{
        console.log(err);
        
      }
    })
  }

  createTodo(){
    this._todoServ.todoSubObs$
    .subscribe(data=>{
      this.todoArr.unshift(data)
      this._snackbar.openSnackBar(`The TodoItem with Id ${data.todoId} is created successfuly`)
    })
  }

  onUpdatedTodo(){
    this._todoServ.todoUpdateSubObs$.subscribe(UpdateTodo=>{
      let getIndex = this.todoArr.findIndex(uTodo=> uTodo.todoId === UpdateTodo.todoId)
      this.todoArr[getIndex]=UpdateTodo
      this._snackbar.openSnackBar(`The todoItem with id ${UpdateTodo.todoId} is updated successfuly `)
    })
  }

  removeTodo(){
    this._todoServ.todoRemoveSubObs$.subscribe(id =>{
      let getIndex = this.todoArr.findIndex(t=>t.todoId === id)
      this.todoArr.splice(getIndex,1)
       this._snackbar.openSnackBar(`The todoItem with id ${id} remove  successfuly`)
    })
  }
}
