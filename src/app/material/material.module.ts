import { NgModule } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatDialogModule} from '@angular/material/dialog';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatCardModule} from '@angular/material/card';
import {MatDividerModule} from '@angular/material/divider';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';




const matArr=[MatButtonModule,MatIconModule,MatDialogModule,MatSnackBarModule, MatCardModule,MatDividerModule,MatProgressSpinnerModule]
@NgModule({
  declarations: [],
  imports: [...matArr],
  exports: [...matArr]
})
export class MaterialModule { }
