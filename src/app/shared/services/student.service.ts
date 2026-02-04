import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ITodo } from '../models/todo';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
BASE_URL: string = environment.BASE_URL;
  STUDENT_URL:string =`${this.BASE_URL}/students.json`
  constructor(private _http: HttpClient) { }




}
