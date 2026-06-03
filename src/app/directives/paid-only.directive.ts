import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appPaidOnly]',  // HTML-атрибут для вызова директивы
  standalone: true
})
export class PaidOnlyDirective {
  
  private courses: any[] = [];
  
  constructor(
    private templateRef: TemplateRef<any>,     // ссылка на шаблон
    private viewContainer: ViewContainerRef   // контейнер для вставки элементов
  ) {}
  
  // Входной параметр — массив курсов
  @Input() set appPaidOnly(courses: any[]) {
    this.courses = courses || [];
    this.updateView();
  }
  
  private updateView() {
    // Очищаем контейнер
    this.viewContainer.clear();
    
    // Фильтруем только платные курсы (price > 0)
    const paidCourses = this.courses.filter(course => course.price > 0);
    
    // Для каждого платного курса создаём элемент в DOM
    paidCourses.forEach(course => {
      this.viewContainer.createEmbeddedView(this.templateRef, { $implicit: course });
    });
  }
}