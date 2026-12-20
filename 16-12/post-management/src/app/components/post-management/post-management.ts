
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PostService, Post } from '../../services/post';

@Component({
  selector: 'app-post-management',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './post-management.html',
  styleUrl: './post-management.css'
})
export class PostManagement implements OnInit {

  private postService = inject(PostService);

  // Signals
  posts = signal<Post[]>([]);
  selectedPost = signal<Post | null>(null);

  message = signal('');
  error = signal('');

  postId = 0;
  title = '';
  body = '';

  isEdit = false;

  ngOnInit() {
    this.getAllPosts();
  }

  // 1. Retrieve all posts
  getAllPosts() {
    this.postService.getPosts().subscribe({
      next: (data) => {
        this.posts.set(data);
        this.error.set('');
      },
      error: (err) => {
        this.error.set('Unable to retrieve posts.');
      }
    });
  }

  // 2. Retrieve post by ID
  getPostById() {

    if (this.postId <= 0) {
      this.error.set('Please enter a valid Post ID.');
      return;
    }

    this.postService.getPostById(this.postId).subscribe({
      next: (data) => {
        this.selectedPost.set(data);

        this.title = data.title;
        this.body = data.body;

        this.error.set('');
        this.message.set('Post found successfully!');
      },
      error: (err) => {
        this.selectedPost.set(null);
        this.error.set('Invalid Post ID! Post not found.');
        this.message.set('');
      }
    });
  }

  // 3. Create a post
  createPost() {

    if (!this.title.trim() || !this.body.trim()) {
      this.error.set('Title and Body are required.');
      return;
    }

    this.postService.createPost({
      title: this.title,
      body: this.body
    }).subscribe({
      next: (data) => {
        this.posts.update(posts => [data, ...posts]);

        this.message.set('Post created successfully!');
        this.error.set('');

        this.clearForm();
      },
      error: () => {
        this.error.set('Unable to create post.');
      }
    });
  }

  // 4. Update a post
  updatePost() {

    if (!this.selectedPost()) {
      this.error.set('Select a post first.');
      return;
    }

    this.postService.updatePost(this.selectedPost()!.id, {
      title: this.title,
      body: this.body
    }).subscribe({
      next: (data) => {

        this.posts.update(posts =>
          posts.map(p => p.id === data.id ? data : p)
        );

        this.selectedPost.set(data);

        this.message.set('Post updated successfully!');
        this.error.set('');

        this.clearForm();
      },
      error: () => {
        this.error.set('Unable to update post.');
      }
    });
  }

  // 5. Delete a post
  deletePost(id: number) {

    this.postService.deletePost(id).subscribe({
      next: () => {

        this.posts.update(posts =>
          posts.filter(p => p.id !== id)
        );

        if (this.selectedPost()?.id === id) {
          this.selectedPost.set(null);
        }

        this.message.set('Post deleted successfully!');
        this.error.set('');
      },
      error: () => {
        this.error.set('Unable to delete post.');
      }
    });
  }

  // Select post for editing
  editPost(post: Post) {

    this.selectedPost.set(post);

    this.postId = post.id;
    this.title = post.title;
    this.body = post.body;

    this.isEdit = true;
    this.error.set('');
    this.message.set('Editing Post ID: ' + post.id);
  }

  // Clear form
  clearForm() {

    this.title = '';
    this.body = '';
    this.postId = 0;
    this.selectedPost.set(null);
    this.isEdit = false;
  }
}
