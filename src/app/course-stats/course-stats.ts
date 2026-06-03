import { Component, ViewChild, ElementRef, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Course } from '../services/course';  // ← ДОБАВИТЬ ИМПОРТ

@Component({
  selector: 'app-course-stats',
  templateUrl: './course-stats.html',
  styleUrl: './course-stats.scss',
  standalone: true,
  imports: [CommonModule]
})
export class CourseStats implements AfterViewInit, OnChanges {
  @Input() courses: Course[] = [];  // ← теперь ошибка исчезнет
  
  @ViewChild('statsContainer') statsContainer!: ElementRef;
  @ViewChild('totalCourses') totalCoursesElement!: ElementRef;
  
  stats = {
    total: 0,
    averagePrice: 0,
    totalStudents: 0,
    mostPopular: ''
  };

  ngAfterViewInit() {
    this.calculateStats();
    
    if (this.statsContainer) {
      this.statsContainer.nativeElement.style.opacity = '0';
      this.statsContainer.nativeElement.style.transition = 'opacity 0.5s';
      
      setTimeout(() => {
        this.statsContainer.nativeElement.style.opacity = '1';
      }, 100);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['courses']) {
      this.calculateStats();
    }
  }

  calculateStats(): void {
    this.stats.total = this.courses.length;
    this.stats.totalStudents = this.courses.reduce((sum, c) => sum + (c.students || 0), 0);
    this.stats.averagePrice = Math.round(
      this.courses.reduce((sum, c) => sum + (c.price || 0), 0) / (this.courses.length || 1)
    );
    
    const popular = this.courses.find(c => c.isPopular);
    this.stats.mostPopular = popular ? popular.title : 'Нет популярных';
    
    if (this.totalCoursesElement) {
      this.totalCoursesElement.nativeElement.textContent = this.stats.total;
    }
  }
}