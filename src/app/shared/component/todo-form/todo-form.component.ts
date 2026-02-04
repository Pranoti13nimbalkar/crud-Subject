import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ITodo } from '../../models/todo';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  isinEditMode: boolean = false;
  editTodoId!: string
  todoForm ! : FormGroup
  constructor(private _todoServ : TodoService) { }

  ngOnInit(): void {
    this.createTodoForm()
    this.patchTOdo()
  }

  createTodoForm(){
    this.todoForm = new FormGroup({
      todoItem : new FormControl(null, [Validators.required])
    })
  }

get TodoItem(){
  return this.todoForm.get('todoItem') as FormControl
}

patchTOdo(){
  this._todoServ.todoeditSubObs$
  .subscribe(res=>{
    if(res){
      this.editTodoId = res.todoId;
      this.todoForm.patchValue(res)
      this.isinEditMode = true
    }
  })
}


onUpdate(){
  if(this.todoForm.valid){
    let UPDATED_OBJ: ITodo= {...this.todoForm.value , todoId:this.editTodoId}
    this._todoServ.updateTodo(UPDATED_OBJ)
    .subscribe({
      next : data =>{
        this.todoForm.reset()
        this.isinEditMode= false
        this._todoServ.setUpdatedTodo(data)
      },
      error: err=>{
        console.log(err);
        
      }
    })
  }
}
onTodoSubmit(){
  if(this.todoForm.valid){
    let todoObj : ITodo= this.todoForm.value;
    console.log(todoObj);
    
     this._todoServ.creteTodo(todoObj)
     .subscribe({
      next: data=>{
        console.log(data);
        
        this.todoForm.reset()
        this._todoServ.setNewTodo({...todoObj, todoId: data.name})
      },
      error: err=>{
        console.log(err);
        
      }
     })
  }
}
}
