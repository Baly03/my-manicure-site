import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',  // HTML-атрибут, который будет вызывать директиву
  standalone: true
})
export class HighlightDirective {
  
  // Входные параметры (можно передавать из шаблона)
  @Input() highlightColor: string = '#ff9fae';  // цвет подсветки (по умолчанию розовый)
  @Input() tooltipText: string = '';            // текст подсказки
  
  // Сохраняем исходный цвет фона
  private originalBackground: string = '';
  
  // Внедряем ElementRef (ссылку на DOM-элемент) и Renderer2 (для безопасной работы с DOM)
  constructor(private el: ElementRef, private renderer: Renderer2) {
    this.originalBackground = this.el.nativeElement.style.backgroundColor;
  }
  
  // Слушаем событие mouseenter (наведение мыши)
  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', this.highlightColor);
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'background-color 0.3s ease');
    this.renderer.setStyle(this.el.nativeElement, 'cursor', 'pointer');
    
    if (this.tooltipText) {
      this.renderer.setAttribute(this.el.nativeElement, 'title', this.tooltipText);
    }
  }
  
  // Слушаем событие mouseleave (уход мыши)
  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', this.originalBackground);
  }
}