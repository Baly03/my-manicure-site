import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Course } from './course/course';
import { About } from './about/about';
import { Chat } from './chat/chat';
import { Courses } from './courses/courses';
import { LifecycleDemo } from './lifecycle-demo/lifecycle-demo';
import { FormsDemo } from './forms-demo/forms-demo';
import { DirectivesDemo } from './directives-demo/directives-demo';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'course', component: Course },
    { path: 'about', component: About },
    { path: 'chat', component: Chat },
    { path: 'courses', component: Courses },
    { path: 'lifecycle', component: LifecycleDemo },
    { path: 'forms', component: FormsDemo },
    { path: 'directives', component: DirectivesDemo },
    { path: '**', redirectTo: '' }
];