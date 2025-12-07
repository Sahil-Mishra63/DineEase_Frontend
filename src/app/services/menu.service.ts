// src/app/services/menu.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MenuItem {
  _id?: string;
  id: string; // optional id field
  name: string;
  description: string;
  price: number;
  category: string;
  prepTime: string;
  available: boolean;
  availability?: boolean; 
  featured: boolean;
  image?: string;
  imageUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  private baseUrl = 'http://localhost:3000/menu'; // your backend URL

  constructor(private http: HttpClient) { }

  // GET all menu items
  getMenu(): Observable<MenuItem[]> {
    return this.http.get<MenuItem[]>(this.baseUrl);
  }

  // POST add a new menu item
  addMenuItem(formData: FormData): Observable<MenuItem> {
    return this.http.post<MenuItem>(this.baseUrl, formData);
  }

  // PUT update an item
  updateMenuItem(id: string, formData: FormData): Observable<MenuItem> {
    return this.http.put<MenuItem>(`${this.baseUrl}/${id}`, formData);
  }

  // DELETE an item
  deleteMenuItem(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
