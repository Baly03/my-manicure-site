import { Component, Input, ContentChildren, QueryList, AfterContentInit, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-list',
  templateUrl: './course-list.html',
  styleUrl: './course-list.scss',
  standalone: true,
  imports: [CommonModule] 
})
export class CourseList implements AfterContentInit {
  @Input() courses: any[] = [];
  @Input() title: string = 'Список курсов';
  
  @ContentChildren('courseItem') courseItems!: QueryList<TemplateRef<any>>;
  
  selectedView: 'grid' | 'list' = 'grid';
  
  ngAfterContentInit() {
    console.log('ContentChildren count:', this.courseItems.length);
  }
  
  setView(view: 'grid' | 'list') {
    this.selectedView = view;
  }
}