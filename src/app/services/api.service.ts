// src/app/services/api.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = 'http://localhost:3000';
  constructor(private http: HttpClient) {}

  createUser(user: any) {
    return this.http.post(`${this.base}/createusers`, user);
  }

  addMenuItem(formData: FormData){
    return this.http.post(`${this.base}/menu`, formData);
  }

  getAvailableMenu(){
    return this.http.get(`${this.base}/menu/available`);
  }

}