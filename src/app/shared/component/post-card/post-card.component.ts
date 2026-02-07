import { Component, Input, OnInit } from '@angular/core';
import { IPost } from '../../models/post';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { filter, switchMap } from 'rxjs';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
@Input() postObj!: IPost
  constructor(private _matDialog : MatDialog,
    private _postServ : PostService
  ) { }

  ngOnInit(): void {
  }

onEdit(){
  this._postServ.setEditPOst(this.postObj)
}


onRemove(){
  let matConfig= new MatDialogConfig()
  matConfig.data = `Are you sure, you want to remove the post with id ${this.postObj.postId}`,
  matConfig.disableClose= true
  let matRef = this._matDialog.open(GetConfirmComponent, matConfig)
  matRef.afterClosed()
  .pipe(
    filter(res => res === true),
    switchMap(()=>{
      return this._postServ.removePost(this.postObj.postId)
    })
  )
  .subscribe({
    next: data=>{
    this._postServ.setRemovePost(this.postObj.postId)
      
    },
    error: err=>{
      console.log(err);
      
    }
  })
}
}
