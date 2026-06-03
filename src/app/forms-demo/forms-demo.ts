import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  FormGroup, 
  FormControl, 
  Validators, 
  AbstractControl, 
  ValidationErrors,
  ReactiveFormsModule 
} from '@angular/forms';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-forms-demo',
  templateUrl: './forms-demo.html',
  styleUrl: './forms-demo.scss',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule]
})
export class FormsDemo implements OnInit {
  
    loginForm: FormGroup = new FormGroup({
    email: new FormControl('', [
      Validators.required,           
      Validators.email  
    ]),
    password: new FormControl('', [
      Validators.required,  
      Validators.minLength(6), 
      Validators.maxLength(20) 
    ])
  });
  
  loginSubmitted: boolean = false;
  
  isLoggedIn: boolean = false;
  currentUser: string = '';
  
    
  registrationModel = {
    fullName: '', 
    email: '', 
    phone: '',   
    birthDate: '',  
    age: 18,          
    password: '',      
    confirmPassword: '' 
  };
  
  registrationSubmitted: boolean = false;
  
  registrationSuccess: boolean = false;
  
  
    validatePhone(phone: string): boolean {
    const phonePattern = /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,5}[-\s\.]?[0-9]{1,5}$/;
    return phonePattern.test(phone);
  }
  
  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    
    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }
    return null;
  }
  
  
  
  ngOnInit(): void {
    console.log('Компонент форм инициализирован');
  }
  
  get loginEmail() { return this.loginForm.get('email'); }
  get loginPassword() { return this.loginForm.get('password'); }
  
  onLoginSubmit(): void {
    this.loginSubmitted = true;
    
    if (this.loginForm.valid) {
      this.isLoggedIn = true;
      this.currentUser = this.loginForm.value.email;
      console.log('Успешный вход:', this.loginForm.value);
      
      setTimeout(() => {
        this.loginSubmitted = false;
      }, 3000);
    } else {
      console.log('Ошибка валидации формы входа');
    }
  }
  
  onLogout(): void {
    this.isLoggedIn = false;
    this.currentUser = '';
    this.loginForm.reset();
    this.loginSubmitted = false;
  }
  
  
    onRegistrationSubmit(registrationForm: any): void {
    this.registrationSubmitted = true;
    
    if (registrationForm.valid && this.validatePhone(this.registrationModel.phone)) {
      this.registrationSuccess = true;
      console.log('Успешная регистрация:', this.registrationModel);
      
      setTimeout(() => {
        this.registrationSuccess = false;
        this.registrationSubmitted = false;
        registrationForm.reset();
        this.registrationModel = {
          fullName: '',
          email: '',
          phone: '',
          birthDate: '',
          age: 18,
          password: '',
          confirmPassword: ''
        };
      }, 3000);
    } else {
      console.log('Ошибка валидации формы регистрации');
      if (!this.validatePhone(this.registrationModel.phone)) {
        console.log('Неверный формат телефона');
      }
    }
  }
  
  isPhoneValid(): boolean {
    return this.validatePhone(this.registrationModel.phone) || !this.registrationSubmitted;
  }
  
  getPhoneErrorMessage(): string {
    if (!this.registrationModel.phone && this.registrationSubmitted) {
      return 'Поле "Телефон" обязательно для заполнения';
    }
    if (this.registrationModel.phone && !this.validatePhone(this.registrationModel.phone)) {
      return 'Введите корректный номер телефона (например: +7 999 123-45-67)';
    }
    return '';
  }
}