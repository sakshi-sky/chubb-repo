import { Component, inject, signal } from '@angular/core';
import { PostService, Post } from '../post-service';

@Component({
  selector: 'app-posts',
  imports: [],
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts {

  postService = inject(PostService);

  posts = signal<Post[]>([]);
  selected = signal<Post | null>(null);
  editingId = signal<number | null>(null);
  message = signal('');
  error = signal('');
  loading = signal(false);

  private start() {
    this.loading.set(true);
    this.message.set('');
    this.error.set('');
  }

  private fail(text: string) {
    return (err: unknown) => {
      console.log('API Error:', err);
      this.error.set(text);
      this.loading.set(false);
    };
  }

  loadPosts() {
    this.start();
    this.postService.getPosts().subscribe({
      next: data => {
        this.posts.set(data);
        this.selected.set(null);
        this.message.set(`Loaded ${data.length} posts`);
        this.loading.set(false);
      },
      error: this.fail('Could not load posts')
    });
  }

  getById(idText: string) {
    const id = Number(idText);
    this.start();
    if (!idText.trim() || !Number.isInteger(id) || id <= 0) {
      this.error.set('Invalid post ID. Enter a positive number.');
      this.loading.set(false);
      return;
    }
    this.postService.getPost(id).subscribe({
      next: post => {
        this.selected.set(post);
        this.loading.set(false);
      },
      error: err => {
        this.selected.set(null);
        this.fail(err.status === 404
          ? `Post ${id} not found (invalid ID)`
          : 'Could not load the post')(err);
      }
    });
  }

  create(title: string, body: string) {
    if (!title.trim() || !body.trim()) {
      this.error.set('Title and body are required');
      return;
    }
    this.start();
    this.postService.createPost({ title, body, userId: 1 }).subscribe({
      next: post => {
        // the API only pretends to save, so add it to the local list
        this.posts.update(list => [post, ...list]);
        this.message.set(`Created post with id ${post.id}`);
        this.loading.set(false);
      },
      error: this.fail('Could not create the post')
    });
  }

  edit(post: Post) {
    this.editingId.set(post.id ?? null);
  }

  cancelEdit() {
    this.editingId.set(null);
  }

  update(post: Post, title: string, body: string) {
    if (!title.trim() || !body.trim()) {
      this.error.set('Title and body are required');
      return;
    }
    this.start();
    this.postService.updatePost(post.id!, { ...post, title, body }).subscribe({
      next: updated => {
        this.posts.update(list => list.map(p => p.id === post.id ? updated : p));
        this.editingId.set(null);
        this.message.set(`Updated post ${post.id}`);
        this.loading.set(false);
      },
      error: this.fail('Could not update the post')
    });
  }

  remove(id: number) {
    this.start();
    this.postService.deletePost(id).subscribe({
      next: () => {
        this.posts.update(list => list.filter(p => p.id !== id));
        this.message.set(`Deleted post ${id}`);
        this.loading.set(false);
      },
      error: this.fail('Could not delete the post')
    });
  }

}
