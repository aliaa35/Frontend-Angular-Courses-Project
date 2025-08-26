import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private apiUrl = 'http://localhost:3000/payments'; 

  constructor(private http: HttpClient) {}

  createOrder(data: { userId: string, courseId: string, discountCode?: string }): Observable<{approvalUrl: string}> {
    return this.http.post<{approvalUrl: string}>(`${this.apiUrl}/create-order`, data);
  }

  captureOrder(orderID: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/capture-order`, { orderID });
  }
}
