import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FilterService {
  private apiUrl2 = 'http://localhost:3000/sort_or_filter';
  filter: any = { category: '', level: '', language: '', free: false };
  searchText: string = '';

  constructor(private http: HttpClient) {
    this.filter = { category: '', level: '', language: '', free: false };
    this.searchText = '';
   }
   
   
}
