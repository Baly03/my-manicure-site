import { Injectable } from '@angular/core';

// ========== ИНТЕРФЕЙС, ОПИСЫВАЮЩИЙ СТРУКТУРУ КУРСА ==========
export interface Course {
  id: number;                    // Уникальный идентификатор
  title: string;                 // Название курса
  description: string;           // Описание курса
  price: number;                 // Цена в рублях
  duration: number;              // Длительность в часах
  level: 'beginner' | 'intermediate' | 'advanced';  // Уровень сложности
  category: string;              // Категория (basic, professional, design, business, special)
  rating: number;                // Рейтинг от 1 до 5
  students: number;              // Количество студентов
  isPopular: boolean;            // Флаг популярности
  isNew: boolean;                // Флаг новинки
  isFree: boolean;               // Флаг бесплатного курса (добавлен в ЛР10)
  discount: number;              // Скидка в процентах (0 если нет скидки)
  startDate: Date;               // Дата начала курса
  modules: number;               // Количество модулей
  image: string;                 // Эмодзи-иконка курса
}

@Injectable({
  providedIn: 'root'  // Сервис доступен во всем приложении (один экземпляр)
})
export class CourseService {
  
  // ========== ПРИВАТНЫЙ МАССИВ С ДАННЫМИ О КУРСАХ ==========
  private courses: Course[] = [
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
      isFree: false,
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
      isFree: false,
      discount: 15,
      startDate: new Date('2024-05-15'),
      modules: 12,
      image: '⚡'
    },
    {
      id: 3,
      title: 'Дизайны и нейл-арт (Бесплатный вводный урок)',
      description: 'Научитесь создавать уникальные дизайны: френч, градиент, стемпинг.',
      price: 0,
      duration: 5,
      level: 'beginner',
      category: 'design',
      rating: 4.7,
      students: 2100,
      isPopular: false,
      isNew: true,
      isFree: true,
      discount: 0,
      startDate: new Date('2024-05-10'),
      modules: 2,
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
      isFree: false,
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
      isFree: false,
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
      isFree: false,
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
      isFree: false,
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
      isFree: false,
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
      isFree: false,
      discount: 0,
      startDate: new Date('2024-05-25'),
      modules: 4,
      image: '💍'
    },
    {
      id: 10,
      title: 'Введение в маникюр (Бесплатный мини-курс)',
      description: 'Короткий бесплатный курс для знакомства с профессией.',
      price: 0,
      duration: 2,
      level: 'beginner',
      category: 'basic',
      rating: 4.5,
      students: 3500,
      isPopular: true,
      isNew: true,
      isFree: true,
      discount: 0,
      startDate: new Date('2024-06-20'),
      modules: 1,
      image: '✨'
    }
  ];

  // ========== МЕТОДЫ ДЛЯ ПОЛУЧЕНИЯ ДАННЫХ ==========

  /**
   * ВОЗВРАЩАЕТ ВСЕ КУРСЫ
   */
  getAllCourses(): Course[] {
    return this.courses;
  }

  /**
   * ВОЗВРАЩАЕТ КУРС ПО ID
   */
  getCourseById(id: number): Course | undefined {
    return this.courses.find(course => course.id === id);
  }

  /**
   * ВОЗВРАЩАЕТ ПОПУЛЯРНЫЕ КУРСЫ
   */
  getPopularCourses(): Course[] {
    return this.courses.filter(course => course.isPopular);
  }

  /**
   * ВОЗВРАЩАЕТ НОВЫЕ КУРСЫ
   */
  getNewCourses(): Course[] {
    return this.courses.filter(course => course.isNew);
  }

  /**
   * ВОЗВРАЩАЕТ КУРСЫ СО СКИДКОЙ
   */
  getDiscountedCourses(): Course[] {
    return this.courses.filter(course => course.discount > 0);
  }

  /**
   * ВОЗВРАЩАЕТ БЕСПЛАТНЫЕ КУРСЫ (ДЛЯ ЛР10)
   */
  getFreeCourses(): Course[] {
    return this.courses.filter(course => course.isFree);
  }

  /**
   * ВОЗВРАЩАЕТ ПЛАТНЫЕ КУРСЫ (ДЛЯ ЛР10)
   */
  getPaidCourses(): Course[] {
    return this.courses.filter(course => !course.isFree);
  }

  /**
   * ВОЗВРАЩАЕТ КУРСЫ ПО КАТЕГОРИИ
   */
  getCoursesByCategory(category: string): Course[] {
    if (category === 'all') {
      return this.courses;
    }
    return this.courses.filter(course => course.category === category);
  }

  /**
   * ВОЗВРАЩАЕТ КУРСЫ ПО УРОВНЮ
   */
  getCoursesByLevel(level: string): Course[] {
    if (level === 'all') {
      return this.courses;
    }
    return this.courses.filter(course => course.level === level);
  }

  /**
   * ПОИСК КУРСОВ ПО НАЗВАНИЮ
   */
  searchCourses(searchText: string): Course[] {
    if (!searchText) {
      return this.courses;
    }
    return this.courses.filter(course => 
      course.title.toLowerCase().includes(searchText.toLowerCase())
    );
  }

  /**
   * ВОЗВРАЩАЕТ УНИКАЛЬНЫЕ КАТЕГОРИИ ДЛЯ ФИЛЬТРА
   */
  getUniqueCategories(): string[] {
    const categories = this.courses.map(course => course.category);
    return ['all', ...new Set(categories)];
  }

  /**
   * ВОЗВРАЩАЕТ УНИКАЛЬНЫЕ УРОВНИ ДЛЯ ФИЛЬТРА
   */
  getUniqueLevels(): string[] {
    const levels = this.courses.map(course => course.level);
    return ['all', ...new Set(levels)];
  }

  /**
   * ВОЗВРАЩАЕТ ОБЩЕЕ КОЛИЧЕСТВО СТУДЕНТОВ
   */
  getTotalStudentsCount(): number {
    return this.courses.reduce((sum, course) => sum + course.students, 0);
  }

  /**
   * ВОЗВРАЩАЕТ СРЕДНЮЮ ЦЕНУ КУРСОВ
   */
  getAveragePrice(): number {
    const total = this.courses.reduce((sum, course) => sum + course.price, 0);
    return Math.round(total / this.courses.length);
  }

  /**
   * ВОЗВРАЩАЕТ САМЫЙ ПОПУЛЯРНЫЙ КУРС
   */
  getMostPopularCourse(): Course | undefined {
    return this.courses.reduce((prev, current) => 
      (prev.students > current.students) ? prev : current
    );
  }

  /**
   * КОМБИНИРОВАННАЯ ФИЛЬТРАЦИЯ И СОРТИРОВКА
   */
  filterAndSortCourses(filters: {
    category: string;
    level: string;
    searchText: string;
    sortBy: string;
  }): Course[] {
    let result = [...this.courses];

    // Фильтрация по категории
    if (filters.category !== 'all') {
      result = result.filter(course => course.category === filters.category);
    }

    // Фильтрация по уровню
    if (filters.level !== 'all') {
      result = result.filter(course => course.level === filters.level);
    }

    // Фильтрация по тексту поиска
    if (filters.searchText) {
      result = result.filter(course => 
        course.title.toLowerCase().includes(filters.searchText.toLowerCase())
      );
    }

    // Сортировка
    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'students':
        result.sort((a, b) => b.students - a.students);
        break;
      case 'duration':
        result.sort((a, b) => a.duration - b.duration);
        break;
      case 'popular':
      default:
        result.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
        break;
    }

    return result;
  }
}