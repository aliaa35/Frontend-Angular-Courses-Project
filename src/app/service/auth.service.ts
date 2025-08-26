import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, tap, throwError } from 'rxjs';
import { User } from '../models/user';
import { jwtDecode } from 'jwt-decode';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly userKey = 'userData';
  private readonly tokenKey = 'token';

  private userBehaviorSubject = new BehaviorSubject<User | null>(
    this.getUserFromLocalStorage()
  );
  user$ = this.userBehaviorSubject.asObservable();

  constructor(private http: HttpClient) {
    // عند تشغيل الخدمة، لو فيه يوزر محفوظ نزلو تاني
    const savedUser = this.getUserFromLocalStorage();
    if (savedUser) {
      this.userBehaviorSubject.next(savedUser);
    }
  }

  // ✅ Get User safely from localStorage
 // ✅ Get User safely from localStorage
getUserFromLocalStorage(): User | null {
  const userDataStr = localStorage.getItem(this.userKey);

  // لو null أو "undefined" كسطر → رجّع null
  if (!userDataStr || userDataStr === 'undefined') {
    return null;
  }

  try {
    return JSON.parse(userDataStr);
  } catch (error) {
    console.error('❌ Error parsing user data from localStorage:', error);
    return null;
  }
}


  // ✅ Save user
  setUser(user: User) {
    localStorage.setItem(this.userKey, JSON.stringify(user));
    this.userBehaviorSubject.next(user);
  }

  // ✅ Get Token
  getTokenFromLocalStorage(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // ✅ Decode token
  decodeToken(): any {
    const token = this.getTokenFromLocalStorage();
    if (token) {
      try {
        const decoded = jwtDecode<any>(token);
        console.log('Decoded Token:', decoded);
        return decoded;
      } catch (error) {
        console.error('Invalid token:', error);
        return null;
      }
    }
    return null;
  }

  // ✅ Register
  register(user: User) {
    return this.http.post<User>('http://localhost:3000/user', {
      name: user.name,
      email: user.email,
      password: user.password,
      phonenumber: user.phonenumber,
      city: user.city,
      role: user.role,
    }).pipe(
      tap((response: any) => {
        console.log('✅ Register success:', response);
        this.userBehaviorSubject.next(response);
        localStorage.setItem(this.userKey, JSON.stringify(response));
      })
    );
  }

  // ✅ Login
  login(user: User) {
    return this.http.post<any>('http://localhost:3000/user/login', {
      email: user.email,
      password: user.password,
    }).pipe(
      tap((response: any) => {
        const userData = response.user;
        this.userBehaviorSubject.next(userData);
        localStorage.setItem(this.userKey, JSON.stringify(userData));
        localStorage.setItem(this.tokenKey, response.token);
        console.log('✅ Logged in user:', userData);
      }),
      catchError((err) => {
        console.error('❌ Error in login API:', err);
        return throwError(() => err);
      })
    );    
  }
  

  // ✅ Logout
  logout() {
    this.userBehaviorSubject.next(null);
    localStorage.removeItem(this.userKey);
    localStorage.removeItem(this.tokenKey);
  }
}
