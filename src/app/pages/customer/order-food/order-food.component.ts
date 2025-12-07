import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';
import { CartService } from '../../../services/cart.service';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-order-food',
  templateUrl: './order-food.component.html',
  styleUrl: './order-food.component.scss',
})
export class OrderFoodComponent implements OnInit {
  menuItems: any[] = [];
  // cartItems: any[] = [];
  showPopup = false;
  constructor(
    private api: ApiService,
    private cart: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadAvailableMenus();
  }

  loadAvailableMenus() {
    this.api.getAvailableMenu().subscribe({
      next: (res: any) => {
        this.menuItems = res;
        console.log('Available Menu Items:', this.menuItems);
      },
      error: (err) => {
        console.error('Error fetching available menu items:', err);
      },
    });
  }

  addToBag(item: any) {
    this.cart.addToCart(item);

    this.showPopup = true; // Show the welcome popup

    setTimeout(() => {
      console.log('Added food to bag...');
      this.showPopup = false;
    }, 2000);
  }

  goToCart() {
    this.router.navigate(['/cart-page']);
  }
}
