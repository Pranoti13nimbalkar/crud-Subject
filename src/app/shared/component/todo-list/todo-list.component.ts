import { Component, Input, OnInit } from '@angular/core';
import { ITodo } from '../../models/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input()todoInfo! : ITodo[]
  constructor(private _matDialog : MatDialog,
    private _todoServ: TodoService
  ) { }

  ngOnInit(): void {
  }


  onEditTodo(todo: ITodo){
    this._todoServ.setEditTodo(todo)
  }

OnRemove(id: string){
   let matConfig = new MatDialogConfig();
   matConfig.width ='400px',
   matConfig.disableClose=true,
   matConfig.data = `Are you sure, you want to remove todoItem with id ${id}`
   this._matDialog.open(GetConfirmComponent, matConfig).afterClosed()
   .subscribe(res=>{
   if(res){
     this._todoServ.removeTodo(id)
     .subscribe({
      next : res=>{
        this._todoServ.setREmoveTodo(id)
      },
      error : err=>{
        console.log(err);
        
      }
     })
   }
     
   })
  



}
trackById(index: number , todoId:ITodo){
  return todoId
}
}
