import { NgModule } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatDialogModule} from '@angular/material/dialog';
import {MatSnackBarModule} from '@angular/material/snack-bar';


const matArr=[MatButtonModule,MatIconModule,MatDialogModule,MatSnackBarModule]
@NgModule({
  declarations: [],
  imports: [...matArr],
  exports: [...matArr]
})
export class MaterialModule { }
