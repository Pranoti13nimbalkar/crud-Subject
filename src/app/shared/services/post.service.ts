import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IPost, IPostRes } from '../models/post';

@Injectable({
  providedIn: 'root'
})
export class PostService {
BASE_URL: string = environment.BASE_URL;
POST_URL:string = `${this.BASE_URL}/posts.json`


 private newPostSub$: Subject<IPost> = new Subject<IPost>()
 private removePostSub$: Subject<string>= new Subject<string>()
 private editPostSub$ : Subject<IPost> = new Subject<IPost>()
 private updatePostSub$ : Subject<IPost> = new Subject<IPost>()

 newPostObs$ : Observable<IPost> = this.newPostSub$.asObservable()
 removePostObs$: Observable<string>= this.removePostSub$.asObservable()
 editPostObs$: Observable<IPost> = this.editPostSub$.asObservable()
 updatePostObs$: Observable<IPost> = this.updatePostSub$.asObservable()
  constructor(private _http : HttpClient) { }


  setNewPost(postObj: IPost){
    this.newPostSub$.next(postObj)
  }

  setEditPOst(post:IPost){
    this.editPostSub$.next(post)
  }

  setUpdatePost(post: IPost){
    this.updatePostSub$.next(post)
  }
  setRemovePost(id: string){
    this.removePostSub$.next(id)
  }
  fetchPost(): Observable<IPost[]>{
    return this._http.get<any>(this.POST_URL).pipe(
      map(obj=>{
        let postArr:Array<IPost> = []
        for (const key in obj) {
         postArr.unshift({...obj[key], postId: key})
        }
        return postArr
      })
    )

  }

  createPost(post: IPost): Observable<IPostRes>{
        return this._http.post<any>(this.POST_URL, post)
  }

  updatePost(updatedPost: IPost) : Observable<IPost>{
     return this._http.patch<IPost>(`${this.BASE_URL}/posts/${updatedPost.postId}.json`, updatedPost)
  }

  removePost(id: string): Observable<any>{
     return this._http.delete(`${this.BASE_URL}/posts/${id}.json`)
  }
}
