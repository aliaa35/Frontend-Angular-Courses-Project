import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
// import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  errorMessage: string = '';

 token="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30";
  emailPattern = /^\w+([\.-]?\w+)@\w+([\.-]?\w+)(\.\w{2,})+$/;
  roles = ['student', 'admin', 'instructor'];
    form: FormGroup;

    //   form = new FormGroup({
    // emailvar: new FormControl('',[Validators.email,
    //   Validators.required,
    //   Validators.pattern(this.emailPattern),
    //   this.noUppercaseValidator]),

  constructor(private fb: FormBuilder , private authService: AuthService, private router: Router) {
    // نقدر نستخدم this هنا بسهولة
    this.form = this.fb.group({
      emailvar: ['', [
        Validators.required,
        Validators.email,
        Validators.pattern(this.emailPattern),
        // noUppercaseValidator
      ]],
  passwordvar: ['', [
        Validators.required,
        Validators.minLength(8),
       Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/)

      ]]


    });
  }


get emailErrors(): string[] {
  const errors = this.form.get('emailvar')?.errors;
  if (!errors) return [];

  const errorMessages: string[] = [];

  if (errors['required']) errorMessages.push('Email is required.');
  if (errors['email']) errorMessages.push('Invalid email format.');
  if (errors['pattern']) errorMessages.push('Please enter a valid pattern.');
  if (errors['hasUppercase']) errorMessages.push('Email must be lowercase only.');

  return errorMessages;
}






  get email(){
    return this.form.get('emailvar')
  }
    get password() { return this.form.get('passwordvar'); }


   

    ngOnInit() {
      this.form.valueChanges.subscribe(() => {
        this.errorMessage = '';
      });
    }
    
    onSubmit() {
      console.log("✅ الفورم اتبعت");
    
      if (this.form.valid) {
        console.log("📌 الفورم Valid والبيانات:", this.form.value);
    
        // تجهيز البيانات للـ API
        const loginData: any = {
          email: this.form.value.emailvar,
          password: this.form.value.passwordvar
        };
    
        console.log("🚀 البيانات اللي هتروح للـ API:", loginData);
    
        // استدعاء API
        this.authService.login(loginData).subscribe({
          next: (res: any) => {
            console.log('✅ Login success (Mock Mode):', res);
    
            const decoded = this.authService.decodeToken();
            console.log('Decoded Payload: ', decoded);
    
            const role = decoded?.role;
            if (role === 'student') {
              this.router.navigate(['/dash']);
            } else if (role === 'instructor') {
              this.router.navigate(['/instructor']);
            } else if (role === 'admin') {
              this.router.navigate(['/admin-dashboard']);
            } else {
              // fallback لو مفيش role معروف
              this.router.navigate(['/home']);
            }
          },
          error: (err: any) => {
            console.error('❌ Login failed:', err);
    
            if (err.error?.message) {
              this.errorMessage = err.error.message;
            } else {
              this.errorMessage = "Login failed. Please try again.";
            }
          }
        });
      } else {
        console.warn("⚠ الفورم مش Valid. البيانات:", this.form.value);
        this.errorMessage = "يرجى تعبئة جميع الحقول بشكل صحيح.";
      }
    }
    
        }