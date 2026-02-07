import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';
import { IPost } from '../../models/post';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
  postArr: Array<IPost> = []
  constructor(private _postServ:PostService,
    private _snackbar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.getPOst();
    this.createNewPost();
    this.updatePost();
     this.removePost();
  }


  getPOst(){
    this._postServ.fetchPost().subscribe({
      next: data=>{
        this.postArr= data
         this._snackbar.openSnackBar('All post Fetch successfuly!!!')

      },
      error: err=>{
        console.log(err);
      }
    })
  }

  updatePost(){
    this._postServ.updatePostObs$
    .subscribe(updatedData=>{
        let getIndex = this.postArr.findIndex(upost=> upost.postId === updatedData.postId)
        this.postArr[getIndex]= updatedData
        this._snackbar.openSnackBar(`The post with id ${updatedData.postId} Updated successfuly`)
    })
  }


  createNewPost(){
    this._postServ.newPostObs$
    .subscribe(data=> {
      console.log(data);
      
      this.postArr.unshift(data)
      this._snackbar.openSnackBar(`The post with id ${data.postId} Created successfuly`)
    })
  }
  


  removePost(){
    this._postServ.removePostObs$
    .subscribe(id=>{
      let getIndex = this.postArr.findIndex(p=> p.postId === id)
      this.postArr.splice(getIndex,1)
      this._snackbar.openSnackBar(`The post with id${id} Remove successfuly`)

    })
  }
}
