import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ITodo } from '../models/todo';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  BASE_URL: string = environment.BASE_URL;
  TODO_URL:string =`${this.BASE_URL}/todos.json`

private newTodoSub$ : Subject<ITodo>= new Subject<ITodo>()
private removeTodoSub$ : Subject<string>= new Subject<string>()
private editTodoSub$ : Subject<ITodo>= new Subject<ITodo>()
private updateTodoSub$ : Subject<ITodo>= new Subject<ITodo>()
todoSubObs$ : Observable<ITodo> = this.newTodoSub$.asObservable()
todoRemoveSubObs$ : Observable<string> = this.removeTodoSub$.asObservable()
todoeditSubObs$ : Observable<ITodo> = this.editTodoSub$.asObservable()
todoUpdateSubObs$ : Observable<ITodo> = this.updateTodoSub$.asObservable()



  constructor(private _http: HttpClient) { }

setNewTodo(newTodo: ITodo){
  this.newTodoSub$.next(newTodo)
}

setREmoveTodo(id:string){
  this.removeTodoSub$.next(id)
}

setEditTodo(todo:ITodo){
  this.editTodoSub$.next(todo)
}

setUpdatedTodo(UpdatedTOdo: ITodo){
  this.updateTodoSub$.next(UpdatedTOdo)
}

  fetchTodo(): Observable<ITodo[]>{
    return this._http.get<any>(this.TODO_URL).pipe(
      map((obj)=>{
        let todoArr = []
        for (const key in obj) {
          todoArr.unshift({...obj[key], todoId: key})
        }
        return todoArr
      })
    )
  }
 

  creteTodo(todo: ITodo) : Observable<any>{
       return this._http.post(this.TODO_URL , todo)
  }

updateTodo(updatedTodo : ITodo): Observable<ITodo>{
 let UPDATED_URL: string = `${this.BASE_URL}/todos/${updatedTodo.todoId}.json` 
 return this._http.patch<ITodo>(UPDATED_URL, updatedTodo)
}
  removeTodo(id:string):Observable<any>{
     let REMOVE_URL : string = `${this.BASE_URL}/todos/${id}.json`
     return this._http.delete<any>(REMOVE_URL)
  }
}
