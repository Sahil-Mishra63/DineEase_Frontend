import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../../services/order.service';

@Component({
  selector: 'app-order-management',
  templateUrl: './order-management.component.html',
  styleUrl: './order-management.component.scss'
})
export class OrderManagementComponent implements OnInit {

  orders: any[] = [];
  filteredOrders: any[] = [];

  searchTerm = '';
  statusFilter = 'All';

  statusOptions = ['All', 'Pending', 'In Progress', 'Completed', 'Cancelled'];

  summaryStats = {
    totalOrders: 0,
    completedOrders: 0,
    pendingOrders: 0,
    totalRevenue: 0
  };

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.fetchOrders();
  }

  fetchOrders() {
    this.orderService.getOrders().subscribe({
      next: (res) => {
        
        this.orders = res.map((o: any) => ({
          id: o._id,  // backend sends _id
          customerName: o.customerName,
          
          // backend: items = [{name, qty}]
          // frontend expects ["Pizza x2", "Burger x1"]
          items: o.items.map((i: any) => `${i.name} x${i.quantity}`),

          totalAmount: o.totalAmount,

          orderTime: o.createdAt, // backend timestamp
          status: o.status || "Pending",
          paymentStatus: o.paymentStatus || "Pending"
        }));

        this.updateFilteredOrders();
        this.calculateSummaryStats();
      },
      error: (err) => console.error('Error fetching orders:', err)
    });
  }

  updateFilteredOrders(): void {
    this.filteredOrders = this.orders.filter(order => {
      const matchesSearch =
        order.customerName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        order.id.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesStatus =
        this.statusFilter === 'All' || order.status === this.statusFilter;

      return matchesSearch && matchesStatus;
    });
  }

  calculateSummaryStats(): void {
    const today = new Date().toDateString();

    const todayOrders = this.orders.filter(order =>
      new Date(order.orderTime).toDateString() === today
    );

    this.summaryStats = {
      totalOrders: todayOrders.length,
      completedOrders: todayOrders.filter(o => o.status === 'Completed').length,
      pendingOrders: todayOrders.filter(o => o.status === 'Pending').length,
      totalRevenue: todayOrders
        .filter(o => o.paymentStatus === 'Paid')
        .reduce((sum, o) => sum + o.totalAmount, 0)
    };
  }

  onSearchChange(): void {
    this.updateFilteredOrders();
  }

  onStatusFilterChange(): void {
    this.updateFilteredOrders();
  }

  markAsCompleted(orderId: string): void {
    this.orderService.updateOrder(orderId, { status: 'Completed' }).subscribe({
      next: () => this.fetchOrders()
    });
  }

  markAsPaid(orderId: string): void {
    this.orderService.updateOrder(orderId, { paymentStatus: 'Paid' }).subscribe({
      next: () => this.fetchOrders()
    });
  }

  cancelOrder(orderId: string): void {
    this.orderService.updateOrder(orderId, { status: 'Cancelled', paymentStatus: 'Refunded' }).subscribe({
      next: () => this.fetchOrders()
    });
  }

  getStatusClass(status: string, type: 'status' | 'payment' = 'status'): string {
    if (type === 'payment') {
      switch (status) {
        case 'Paid': return 'badge-success';
        case 'Pending': return 'badge-warning';
        case 'Refunded': return 'badge-secondary';
        default: return 'badge-secondary';
      }
    } else {
      switch (status) {
        case 'Completed': return 'badge-success';
        case 'In Progress': return 'badge-info';
        case 'Pending': return 'badge-warning';
        case 'Cancelled': return 'badge-danger';
        default: return 'badge-secondary';
      }
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }

  canComplete(order: any): boolean {
    return order.status !== 'Completed' && order.status !== 'Cancelled';
  }

  canMarkPaid(order: any): boolean {
    return order.paymentStatus !== 'Paid' && order.status !== 'Cancelled';
  }

  canCancel(order: any): boolean {
    return order.status !== 'Cancelled' && order.status !== 'Completed';
  }
}

