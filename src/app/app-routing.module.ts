import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TodoDashboardComponent } from "./shared/component/todo-dashboard/todo-dashboard.component";



const routes : Routes=[
   {
    path: 'todo',
    component: TodoDashboardComponent
   }
 ]

@NgModule({
  imports: [RouterModule.forRoot(routes)]
})


export class AppRoutingModule{

}