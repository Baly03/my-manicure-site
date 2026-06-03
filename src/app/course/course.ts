import { Component } from '@angular/core';

@Component({
  selector: 'app-course',
  templateUrl: './course.html',
  styleUrl: './course.scss',
  standalone: true,
  imports: []
})
export class Course {
  private courses: any[] = [
    {
      id: 1,
      title: 'Мастер маникюра с нуля',
      description: 'Полный курс для начинающих. Изучите все техники и получите профессию.',
      price: 15000,
      duration: 40,
      level: 'beginner',
      category: 'basic',
      rating: 4.8,
      students: 1250,
      isPopular: true,
      isNew: false,
      discount: 20,
      startDate: new Date('2024-05-01'),
      modules: 8,
      image: '🌿'
    },
    
    {
      id: 2,
      title: 'Аппаратный маникюр PRO',
      description: 'Углубленный курс по аппаратным техникам для опытных мастеров.',
      price: 25000,
      duration: 60,
      level: 'advanced',
      category: 'professional',
      rating: 4.9,
      students: 850,
      isPopular: true,
      isNew: false,
      discount: 15,
      startDate: new Date('2024-05-15'),
      modules: 12,
      image: '⚡'
    },
    {
      id: 3,
      title: 'Дизайны и нейл-арт',
      description: 'Научитесь создавать уникальные дизайны: френч, градиент, стемпинг.',
      price: 12000,
      duration: 30,
      level: 'intermediate',
      category: 'design',
      rating: 4.7,
      students: 2100,
      isPopular: false,
      isNew: true,
      discount: 10,
      startDate: new Date('2024-05-10'),
      modules: 6,
      image: '🎨'
    },
    {
      id: 4,
      title: 'Бизнес для мастеров',
      description: 'Как раскрутить свой бренд, привлекать клиентов и зарабатывать больше.',
      price: 18000,
      duration: 25,
      level: 'beginner',
      category: 'business',
      rating: 4.6,
      students: 620,
      isPopular: false,
      isNew: true,
      discount: 0,
      startDate: new Date('2024-06-01'),
      modules: 5,
      image: '💼'
    },
    {
      id: 5,
      title: 'Наращивание гелем',
      description: 'Мастер-класс по наращиванию ногтей гелем для профессионалов.',
      price: 22000,
      duration: 45,
      level: 'advanced',
      category: 'professional',
      rating: 4.9,
      students: 430,
      isPopular: false,
      isNew: false,
      discount: 0,
      startDate: new Date('2024-05-20'),
      modules: 10,
      image: '💅'
    },
    {
      id: 6,
      title: 'Экспресс-курс: Педикюр',
      description: 'Интенсив по медицинскому и аппаратному педикюру.',
      price: 10000,
      duration: 20,
      level: 'beginner',
      category: 'basic',
      rating: 4.5,
      students: 890,
      isPopular: true,
      isNew: false,
      discount: 25,
      startDate: new Date('2024-05-05'),
      modules: 4,
      image: '🦶'
    },
    {
      id: 7,
      title: 'SPA-уход за руками',
      description: 'Научитесь делать профессиональный SPA-уход, парафинотерапию и массаж.',
      price: 9000,
      duration: 15,
      level: 'beginner',
      category: 'basic',
      rating: 4.7,
      students: 540,
      isPopular: false,
      isNew: true,
      discount: 15,
      startDate: new Date('2024-06-10'),
      modules: 3,
      image: '💆'
    },
    {
      id: 8,
      title: 'Маникюр для мужчин',
      description: 'Специализированный курс по мужскому маникюру и уходу.',
      price: 13000,
      duration: 25,
      level: 'intermediate',
      category: 'special',
      rating: 4.8,
      students: 320,
      isPopular: false,
      isNew: false,
      discount: 10,
      startDate: new Date('2024-06-15'),
      modules: 5,
      image: '👔'
    },
    {
      id: 9,
      title: 'Свадебный маникюр',
      description: 'Создание нежных и элегантных дизайнов для невест.',
      price: 14000,
      duration: 20,
      level: 'intermediate',
      category: 'design',
      rating: 4.9,
      students: 680,
      isPopular: true,
      isNew: false,
      discount: 0,
      startDate: new Date('2024-05-25'),
      modules: 4,
      image: '💍'
    }
  ];

  getAllCourses(): any[] {
    return this.courses;
  }

  getUniqueCategories(): string[] {
    const categories = this.courses.map((c: any) => c.category);
    return ['all', ...new Set(categories)];
  }

  getUniqueLevels(): string[] {
    const levels = this.courses.map((c: any) => c.level);
    return ['all', ...new Set(levels)];
  }

  filterAndSortCourses(filters: {
    category: string;
    level: string;
    searchText: string;
    sortBy: string;
  }): any[] {
    let result = [...this.courses];

    if (filters.category !== 'all') {
      result = result.filter((c: any) => c.category === filters.category);
    }
    if (filters.level !== 'all') {
      result = result.filter((c: any) => c.level === filters.level);
    }
    if (filters.searchText) {
      result = result.filter((c: any) => 
        c.title.toLowerCase().includes(filters.searchText.toLowerCase())
      );
    }

    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a: any, b: any) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a: any, b: any) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a: any, b: any) => b.rating - a.rating);
        break;
      case 'students':
        result.sort((a: any, b: any) => b.students - a.students);
        break;
      default:
        result.sort((a: any, b: any) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
        break;
    }

    return result;
  }
}