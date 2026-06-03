import {
  Component,
  OnInit,
  OnChanges,
  DoCheck,
  AfterViewInit,
  AfterViewChecked,
  AfterContentInit,
  AfterContentChecked,
  Input,
  SimpleChanges,
  ViewChild,
  ElementRef,
  ContentChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lifecycle-demo',
  templateUrl: './lifecycle-demo.html',
  styleUrl: './lifecycle-demo.scss',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class LifecycleDemo implements 
  OnInit, 
  OnChanges, 
  DoCheck, 
  AfterViewInit, 
  AfterViewChecked, 
  AfterContentInit, 
  AfterContentChecked {
  
  @Input() demoValue: string = 'Начальное значение';
  @Input() counter: number = 0;
  
  @ViewChild('demoParagraph') demoParagraph!: ElementRef;
  @ViewChild('viewChildElement') viewChildElement!: ElementRef;
  
  @ContentChild('contentChildElement') contentChildElement!: ElementRef;
  
  componentData: string = 'Данные компонента';
  updateCount: number = 0;
  changesLog: string[] = [];
  viewUpdated: boolean = false;
  contentUpdated: boolean = false;
  
  previousData: string = this.componentData;
  
  constructor() {
    console.log('%c🔧 КОНСТРУКТОР: Вызывается самым первым', 'color: #ff9fae; font-weight: bold');
    this.addToLog('Конструктор: компонент создается');
  }
  
  ngOnInit(): void {
    console.log('%c🌱 ngOnInit: Компонент инициализирован', 'color: #4CAF50; font-weight: bold');
    console.log('   - Входные данные: demoValue =', this.demoValue);
    console.log('   - Входные данные: counter =', this.counter);
    console.log('   - ViewChild еще НЕ доступен:', this.demoParagraph?.nativeElement);
    console.log('   - ContentChild еще НЕ доступен:', this.contentChildElement?.nativeElement);
    
    this.addToLog('ngOnInit: компонент инициализирован');
    this.addToLog(`  demoValue = "${this.demoValue}"`);
  }
  
  ngOnChanges(changes: SimpleChanges): void {
    console.log('%c🔄 ngOnChanges: Изменение входных параметров', 'color: #FF9800; font-weight: bold');
    
    for (const propName in changes) {
      const change = changes[propName];
      console.log(`   - ${propName}: ${change.previousValue} → ${change.currentValue}`);
      this.addToLog(`ngOnChanges: ${propName} = "${change.currentValue}" (было "${change.previousValue}")`);
    }
  }
  
  ngDoCheck(): void {
    console.log('%c🔍 ngDoCheck: Проверка изменений', 'color: #9C27B0; font-weight: bold');
    
    if (this.previousData !== this.componentData) {
      console.log('   - Обнаружено ручное изменение:', this.previousData, '→', this.componentData);
      this.addToLog(`ngDoCheck: обнаружено изменение "${this.previousData}" → "${this.componentData}"`);
      this.previousData = this.componentData;
    }
    
    this.updateCount++;
  }
  
  ngAfterContentInit(): void {
    console.log('%c📦 ngAfterContentInit: Контент инициализирован', 'color: #2196F3; font-weight: bold');
    
    if (this.contentChildElement) {
      console.log('   - ContentChild доступен:', this.contentChildElement.nativeElement);
      console.log('   - Текст ContentChild:', this.contentChildElement.nativeElement.textContent);
      this.addToLog('ngAfterContentInit: контент загружен');
    } else {
      console.log('   - ContentChild НЕ найден');
    }
    
    this.contentUpdated = true;
  }
  
  ngAfterContentChecked(): void {
    console.log('%c📋 ngAfterContentChecked: Проверка контента завершена', 'color: #00BCD4; font-weight: bold');
    
    if (this.contentUpdated) {
      console.log('   - Контент был обновлен');
      this.contentUpdated = false;
    }
  }
  
  ngAfterViewInit(): void {
    console.log('%c👁️ ngAfterViewInit: Представление инициализировано', 'color: #673AB7; font-weight: bold');
    
    if (this.demoParagraph) {
      console.log('   - ViewChild доступен:', this.demoParagraph.nativeElement);
      console.log('   - Текст ViewChild:', this.demoParagraph.nativeElement.textContent);
      
      this.demoParagraph.nativeElement.style.color = '#ff9fae';
      this.demoParagraph.nativeElement.style.fontWeight = 'bold';
      
      this.addToLog('ngAfterViewInit: представление загружено');
    }
    
    if (this.viewChildElement) {
      this.viewChildElement.nativeElement.style.backgroundColor = '#fff3f5';
      this.viewChildElement.nativeElement.style.padding = '5px';
      this.viewChildElement.nativeElement.style.borderRadius = '5px';
    }
    
    this.viewUpdated = true;
  }
  
  ngAfterViewChecked(): void {
    console.log('%c✅ ngAfterViewChecked: Проверка представления завершена', 'color: #3F51B5; font-weight: bold');
    
    if (this.viewUpdated) {
      console.log('   - Представление было обновлено');
      this.viewUpdated = false;
    }
  }

  updateData(): void {
    this.componentData = `Обновлено в ${new Date().toLocaleTimeString()}`;
    this.addToLog('Ручное обновление данных');
  }
  
  incrementCounter(): void {
    this.counter++;
    this.addToLog(`incrementCounter: counter = ${this.counter}`);
  }
  
  addToLog(message: string): void {
    this.changesLog.unshift(`${new Date().toLocaleTimeString()}: ${message}`);
    if (this.changesLog.length > 10) {
      this.changesLog.pop();
    }
  }
  
  clearLog(): void {
    this.changesLog = [];
    console.clear();
    console.log('%c🧹 Лог очищен', 'color: #f44336; font-weight: bold');
  }

  getMethodColor(method: string): string {
    const colors: {[key: string]: string} = {
      'Конструктор': '#ff9fae',
      'ngOnInit': '#4CAF50',
      'ngOnChanges': '#FF9800',
      'ngDoCheck': '#9C27B0',
      'ngAfterContentInit': '#2196F3',
      'ngAfterContentChecked': '#00BCD4',
      'ngAfterViewInit': '#673AB7',
      'ngAfterViewChecked': '#3F51B5'
    };
    return colors[method] || '#999';
  }

getMethodName(log: string): string {
  if (log.includes('Конструктор')) return 'Конструктор';
  if (log.includes('ngOnInit')) return 'ngOnInit';
  if (log.includes('ngOnChanges')) return 'ngOnChanges';
  if (log.includes('ngDoCheck')) return 'ngDoCheck';
  if (log.includes('ngAfterContentInit')) return 'ngAfterContentInit';
  if (log.includes('ngAfterContentChecked')) return 'ngAfterContentChecked';
  if (log.includes('ngAfterViewInit')) return 'ngAfterViewInit';
  if (log.includes('ngAfterViewChecked')) return 'ngAfterViewChecked';
  return 'Другое';
}
}