import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from '../directives/highlight.directive';
import { FreeOnlyDirective } from '../directives/free-only.directive';
import { PaidOnlyDirective } from '../directives/paid-only.directive';
import { CourseService, Course } from '../services/course';

@Component({
  selector: 'app-directives-demo',
  templateUrl: './directives-demo.html',
  styleUrl: './directives-demo.scss',
  standalone: true,
  imports: [CommonModule, HighlightDirective, FreeOnlyDirective, PaidOnlyDirective]
})
export class DirectivesDemo {
  
  allCourses: Course[] = [];
  filterType: 'all' | 'free' | 'paid' = 'all';
  
  constructor(private courseService: CourseService) {
    this.allCourses = this.courseService.getAllCourses();
  }
  
  get freeCourses(): Course[] {
    return this.allCourses.filter(course => course.price === 0);
  }
  
  get paidCourses(): Course[] {
    return this.allCourses.filter(course => course.price > 0);
  }
  
  setFilter(type: 'all' | 'free' | 'paid'): void {
    this.filterType = type;
  }
}