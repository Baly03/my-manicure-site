import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-chat',
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class Chat {
  title: string = 'Комментарии к курсу по маникюру';
  currentDate: Date = new Date();

  commentPlaceholder: string = 'Введите ваш комментарий...';
  submitButtonDisabled: boolean = false;
  commentMaxLength: number = 200;

  newComment: string = '';
  userName: string = 'Гость';

  isImportant: boolean = false;
  isHighlighted: boolean = false;
  commentTheme: string = 'light-theme';
  customColor: string = '#ff9fae';
  fontSize: number = 16;

  comments: Array<{
    id: number;
    text: string;
    author: string;
    date: Date;
    likes: number;
    isPinned: boolean;
  }> = [];

  private commentIdCounter: number = 1;
  
  constructor() {

    this.addTestComments();
  }
  
  addComment(): void {
    if (this.newComment.trim()) {
      this.comments.push({
        id: this.commentIdCounter++,
        text: this.newComment,
        author: this.userName || 'Аноним',
        date: new Date(),
        likes: 0,
        isPinned: false
      });
      this.newComment = '';
      this.submitButtonDisabled = false;
    }
  }

  likeComment(commentId: number): void {
    const comment = this.comments.find(c => c.id === commentId);
    if (comment) {
      comment.likes++;
    }
  }

  deleteComment(commentId: number, event: MouseEvent): void {
    event.stopPropagation(); // Предотвращаем всплытие события
    this.comments = this.comments.filter(c => c.id !== commentId);
  }

  onMouseEnter(commentId: number): void {
    console.log(`Наведение на комментарий ${commentId}`);
  }
  
  onMouseLeave(commentId: number): void {
    console.log(`Убрали мышь с комментария ${commentId}`);
  }

  toggleTheme(): void {
    this.commentTheme = this.commentTheme === 'light-theme' ? 'dark-theme' : 'light-theme';
  }

  toggleHighlight(): void {
    this.isHighlighted = !this.isHighlighted;
  }

  toggleImportant(): void {
    this.isImportant = !this.isImportant;
  }

  increaseFontSize(): void {
    this.fontSize += 2;
  }
  
  decreaseFontSize(): void {
    if (this.fontSize > 10) {
      this.fontSize -= 2;
    }
  }

  get totalComments(): number {
    return this.comments.length;
  }

  get pinnedCommentsCount(): number {
    return this.comments.filter(c => c.isPinned).length;
  }

  togglePin(commentId: number): void {
    const comment = this.comments.find(c => c.id === commentId);
    if (comment) {
      comment.isPinned = !comment.isPinned;
    }
  }

  private addTestComments(): void {
    this.comments.push({
      id: this.commentIdCounter++,
      text: 'Отличный курс! Уже научилась делать френч 🥰',
      author: 'Анна',
      date: new Date(Date.now() - 3600000),
      likes: 5,
      isPinned: true
    });
    
    this.comments.push({
      id: this.commentIdCounter++,
      text: 'А есть скидка на следующий модуль?',
      author: 'Елена',
      date: new Date(Date.now() - 7200000),
      likes: 2,
      isPinned: false
    });
  }
}