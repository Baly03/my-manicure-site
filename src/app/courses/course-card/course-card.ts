import { Component, Input, Output, EventEmitter, ContentChild, TemplateRef, AfterContentInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseBadge } from './course-badge/course-badge';

@Component({
  selector: 'app-course-card',
  templateUrl: './course-card.html',
  styleUrl: './course-card.scss',
  standalone: true,
  imports: [CommonModule, CourseBadge]
})
export class CourseCard implements AfterContentInit {
  @Input() course: any;
  @Input() isHighlighted: boolean = false;
  
  @Output() courseClick = new EventEmitter<any>();
  @Output() badgeClick = new EventEmitter<string>();
  
  @ContentChild('courseActions') actionsTemplate!: TemplateRef<any>;
  @ContentChild('courseFooter') footerTemplate!: TemplateRef<any>;

  ngAfterContentInit() {
    console.log('ContentChild loaded:', {
      actions: !!this.actionsTemplate,
      footer: !!this.footerTemplate
    });
  }

  onCardClick() {
    this.courseClick.emit(this.course);
  }

  onBadgeClick(type: string) {
    this.badgeClick.emit(type);
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
  }
}