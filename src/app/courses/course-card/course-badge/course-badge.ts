import { Component, Input, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-course-badge',
  templateUrl: './course-badge.html',
  styleUrl: './course-badge.scss',
  standalone: true
})
export class CourseBadge implements OnInit, AfterViewInit {
  @Input() type: 'new' | 'popular' | 'discount' = 'new';
  @Input() value?: number;
  
  @ViewChild('badgeElement') badgeElement!: ElementRef;
  
  badgeText: string = '';
  badgeClass: string = '';

  ngOnInit() {
    switch(this.type) {
      case 'new':
        this.badgeText = '🔥 Новинка';
        this.badgeClass = 'badge-new';
        break;
      case 'popular':
        this.badgeText = '⭐ Популярный';
        this.badgeClass = 'badge-popular';
        break;
      case 'discount':
        this.badgeText = `-${this.value}%`;
        this.badgeClass = 'badge-discount';
        break;
    }
  }

  ngAfterViewInit() {
    if (this.badgeElement) {
      this.badgeElement.nativeElement.style.transform = 'scale(1)';
      this.badgeElement.nativeElement.style.transition = 'transform 0.3s';
    }
  }

  onMouseEnter() {
    if (this.badgeElement) {
      this.badgeElement.nativeElement.style.transform = 'scale(1.1)';
    }
  }

  onMouseLeave() {
    if (this.badgeElement) {
      this.badgeElement.nativeElement.style.transform = 'scale(1)';
    }
  }
}