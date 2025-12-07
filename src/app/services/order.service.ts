import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface OrderItem {
  _id?: string;
  name: string;
  price: number;
  quantity: number;
}

export interface OrderPayload {
  customerName: string;
  phoneNumber?: string;
  items: OrderItem[];
  totalAmount: number;
  orderType?: 'Dine In' | 'Take Away';
  paymentMethod?: 'UPI' | 'Cash';
  paymentStatus?: 'Paid' | 'Pending' | 'Refunded';
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private base = 'http://localhost:3000/orders';

  constructor(private http: HttpClient) {}

  createOrder(payload: OrderPayload): Observable<any> {
    return this.http.post(this.base, payload);
  }

  getOrders(): Observable<any> {
    return this.http.get(this.base);
  }

  updateOrder(id: string, data: Partial<OrderPayload & { status?: string, paymentStatus?: string }>) {
    return this.http.put(`${this.base}/${id}`, data);
  }

  deleteOrder(id: string) {
    return this.http.delete(`${this.base}/${id}`);
  }
}
