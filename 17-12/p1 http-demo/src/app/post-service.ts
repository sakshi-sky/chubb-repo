import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Post {
  id?: number;
  userId?: number;
  title: string;
  body: string;
}

@Service()
export class PostService {

  private http = inject(HttpClient);

  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  getPosts() {
    return this.http.get<Post[]>(this.apiUrl);
  }

  getPost(id: number) {
    return this.http.get<Post>(`${this.apiUrl}/${id}`);
  }

  createPost(post: Post) {
    return this.http.post<Post>(this.apiUrl, post);
  }

  updatePost(id: number, post: Post) {
    return this.http.put<Post>(`${this.apiUrl}/${id}`, post);
  }

  deletePost(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}
