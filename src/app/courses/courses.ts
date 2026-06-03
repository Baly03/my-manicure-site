import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseStats } from '../course-stats/course-stats';
import { CourseService } from '../services/course';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.html',
  styleUrl: './courses.scss',
  standalone: true,
  imports: [CommonModule, FormsModule, CourseStats]
})
export class Courses implements AfterViewInit {
  
  courses: any[] = [];
  filteredCourses: any[] = [];
  
  selectedCategory: string = 'all';
  selectedLevel: string = 'all';
  searchText: string = '';
  sortBy: string = 'popular';
  viewMode: 'grid' | 'list' = 'grid';
  
  selectedCourse: any = null;
  activeCardId: number | null = null;
  
  categories: string[] = ['all'];
  levels: string[] = ['all'];
  
  @ViewChild(CourseStats) courseStats!: CourseStats;

  constructor(private courseService: CourseService) {
    this.loadCourses();
  }

  private loadCourses(): void {
    this.courses = this.courseService.getAllCourses();
    this.categories = this.courseService.getUniqueCategories();
    this.levels = this.courseService.getUniqueLevels();
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredCourses = this.courseService.filterAndSortCourses({
      category: this.selectedCategory,
      level: this.selectedLevel,
      searchText: this.searchText,
      sortBy: this.sortBy
    });
  }

  onCategoryChange(): void {
    this.applyFilters();
  }

  onLevelChange(): void {
    this.applyFilters();
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onSortChange(): void {
    this.applyFilters();
  }

  resetFilters(): void {
    this.selectedCategory = 'all';
    this.selectedLevel = 'all';
    this.searchText = '';
    this.sortBy = 'popular';
    this.applyFilters();
  }

  setView(view: 'grid' | 'list'): void {
    this.viewMode = view;
  }

  selectCourse(course: any): void {
    this.selectedCourse = course;
    console.log('Выбран курс:', course.title);
  }

  clearSelected(): void {
    this.selectedCourse = null;
  }

  toggleHighlight(courseId: number): void {
    this.activeCardId = this.activeCardId === courseId ? null : courseId;
  }

  getPriceColor(price: number): string {
    if (price < 15000) return '#4CAF50';
    if (price < 20000) return '#FF9800';
    return '#F44336';
  }

  getRatingSize(rating: number): string {
    return 14 + (rating - 4) * 4 + 'px';
  }

  getEnrollmentProgress(students: number): number {
    const max = 2000;
    return Math.min((students / max) * 100, 100);
  }

  ngAfterViewInit() {
    console.log('Courses Component initialized');
    if (this.courseStats) {
      setTimeout(() => {
        this.courseStats.calculateStats();
      }, 1000);
    }
  }
}