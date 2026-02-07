import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { PostService } from '../../services/post.service';
import { IPost } from '../../models/post';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
  postForm!: FormGroup
  isinEditMode:boolean= false
  editId!: string
  userIdArr: Array<number>=[1,2,3,4,5,6,7,8,9,10]
  constructor(private _postServ: PostService) { }

  ngOnInit(): void {
    this.createForm()
    this.patchData()
  }

createForm(){
  this.postForm= new FormGroup({
    title: new FormControl(null, [Validators.required]),
    body:new FormControl(null, [Validators.required]),
    userId: new FormControl(null, [Validators.required])
  })
}

patchData(){
  this._postServ.editPostObs$
  .subscribe(data=>{
    this.editId = data.postId
    this.isinEditMode= true
    this.postForm.patchValue(data)
  })
}

onUpdate(){
  if(this.postForm.valid){
    let UPDATED_OBJ: IPost= {...this.postForm.value, postId:this.editId}
    this.postForm.reset()
    this.isinEditMode=false
   this._postServ.updatePost(UPDATED_OBJ).subscribe({
    next: data=> {
      this._postServ.setUpdatePost(data)
    },
    error: err=>{
      console.log(err);
    }
   })
  
  }
}
onPostSubmit(){
  if(this.postForm.valid){
    let post =this.postForm.value ;
    this._postServ.createPost(post)
 
    .subscribe({
      next : res => {
          console.log(res);
          this.postForm.reset()
             this._postServ.setNewPost({...post, postId : res.name})
      },
      error : err=>{
        console.log(err);
        
      }
    })
  }
}
}
