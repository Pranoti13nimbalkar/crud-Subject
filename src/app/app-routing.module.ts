import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TodoDashboardComponent } from "./shared/component/todo-dashboard/todo-dashboard.component";
import { StudentDashboardComponent } from "./shared/component/student-dashboard/student-dashboard.component";
import { PostDashboardComponent } from "./shared/component/post-dashboard/post-dashboard.component";



const routes : Routes=[
   {
    path: 'todo',
    component: TodoDashboardComponent
   },
   {
    path: 'student',
    component:StudentDashboardComponent
   },
   {
    path: 'post',
    component: PostDashboardComponent
   }
 ]

@NgModule({
  imports: [RouterModule.forRoot(routes)]
})


export class AppRoutingModule{

}