import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appFreeOnly]',  // HTML-атрибут для вызова директивы
  standalone: true
})
export class FreeOnlyDirective {
  
  private courses: any[] = [];
  
  constructor(
    private templateRef: TemplateRef<any>,     // ссылка на шаблон
    private viewContainer: ViewContainerRef   // контейнер для вставки элементов
  ) {}
  
  // Входной параметр — массив курсов
  @Input() set appFreeOnly(courses: any[]) {
    this.courses = courses || [];
    this.updateView();
  }
  
  private updateView() {
    // Очищаем контейнер
    this.viewContainer.clear();
    
    // Фильтруем только бесплатные курсы (price === 0)
    const freeCourses = this.courses.filter(course => course.price === 0);
    
    // Для каждого бесплатного курса создаём элемент в DOM
    freeCourses.forEach(course => {
      this.viewContainer.createEmbeddedView(this.templateRef, { $implicit: course });
    });
  }
}