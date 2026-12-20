
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, throwError } from 'rxjs';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private http = inject(HttpClient);

  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  // Retrieve all posts
  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.apiUrl);
  }

  // Retrieve post by ID
  getPostById(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.apiUrl}/${id}`).pipe(
      map(post => {
        if (!post || !post.id) {
          throw new Error('Post not found. Invalid Post ID!');
        }
        return post;
      })
    );
  }

  // Create a new post
  createPost(post: { title: string; body: string }): Observable<Post> {
    return this.http.post<Post>(this.apiUrl, {
      userId: 1,
      title: post.title,
      body: post.body
    });
  }

  // Update an existing post
  updatePost(id: number, post: { title: string; body: string }): Observable<Post> {
    return this.http.put<Post>(`${this.apiUrl}/${id}`, {
      id: id,
      userId: 1,
      title: post.title,
      body: post.body
    });
  }

  // Delete a post
  deletePost(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
